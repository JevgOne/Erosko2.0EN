import { NextResponse } from 'next/server';
import { sendVerificationCode } from '@/lib/sms';

export async function POST(request: Request) {
  try {
    const { phone, type } = await request.json();

    if (!phone) {
      return NextResponse.json(
        { error: 'Phone number is required' },
        { status: 400 }
      );
    }

    // Send verification code
    const result = await sendVerificationCode(
      phone,
      type || 'PHONE_VERIFICATION'
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Error sending SMS' },
        { status: 500 }
      );
    }

    // In development mode, return the code for testing
    if (result.code && process.env.NODE_ENV === 'development') {
      return NextResponse.json({
        success: true,
        message: 'Verification code sent',
        code: result.code, // Only in dev mode
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Verification code sent to your phone',
    });
  } catch (error: any) {
    console.error('Error in send-code API:', error);
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}
