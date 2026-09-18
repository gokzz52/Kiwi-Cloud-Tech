import { NextRequest, NextResponse } from 'next/server';
import { verifyOtpCodeOnly } from '@/lib/memberStorage';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, otp } = body;

    if (!email || !otp) {
      return NextResponse.json(
        { success: false, error: 'Both email and verification code are required.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const cleanOtp = otp.toString().trim();

    const result = await verifyOtpCodeOnly(normalizedEmail, cleanOtp);

    if (!result.success || !result.resetToken) {
      return NextResponse.json(
        { success: false, error: result.error || 'Invalid verification code.' },
        { status: 400 }
      );
    }

    console.log(`[OTP VERIFIED] Code successfully verified for: ${normalizedEmail}`);

    return NextResponse.json({
      success: true,
      resetToken: result.resetToken,
      message: 'Code verified successfully.',
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[Verify Code API Error]', msg);
    return NextResponse.json(
      { success: false, error: 'Internal server error while verifying code.' },
      { status: 500 }
    );
  }
}
