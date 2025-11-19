import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyCode, normalizePhoneNumber } from '@/lib/sms';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const { phone, verificationCode, newPassword } = await request.json();

    if (!phone || !verificationCode || !newPassword) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    // Normalize phone number
    const normalizedPhone = normalizePhoneNumber(phone);

    // Verify the code one more time
    const codeVerification = await verifyCode(
      normalizedPhone,
      verificationCode,
      'PASSWORD_RESET'
    );

    if (!codeVerification.valid) {
      return NextResponse.json(
        { error: 'Invalid or expired verification code' },
        { status: 400 }
      );
    }

    // Find user by phone
    const user = await prisma.user.findUnique({
      where: { phone: normalizedPhone },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User with this phone number not found' },
        { status: 404 }
      );
    }

    // Hash new password
    const passwordHash = await bcrypt.hash(newPassword, 10);

    // Update user password
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        phoneVerified: true, // Mark phone as verified
      },
    });

    // Delete all verification codes for this phone (cleanup)
    await prisma.verificationCode.deleteMany({
      where: { phone: normalizedPhone },
    });

    return NextResponse.json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error: any) {
    console.error('Error resetting password:', error);
    return NextResponse.json(
      { error: 'Server error while changing password' },
      { status: 500 }
    );
  }
}
