import { NextResponse } from 'next/server';
import { verifyCode } from '@/lib/sms';

export async function POST(request: Request) {
  try {
    const { phone, code, type } = await request.json();

    if (!phone || !code) {
      return NextResponse.json(
        { error: 'Phone number and code are required' },
        { status: 400 }
      );
    }

    // Verify the code
    const result = await verifyCode(
      phone,
      code,
      type || 'PHONE_VERIFICATION'
    );

    if (!result.valid) {
      return NextResponse.json(
        { error: result.error || 'Invalid verification code' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Phone number verified successfully',
    });
  } catch (error: any) {
    console.error('Error in verify-code API:', error);
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}
