import { NextRequest, NextResponse } from 'next/server';
import { verifyAndResetMemberPassword } from '@/lib/memberStorage';
import { dispatchPasswordResetSuccessEmail } from '@/lib/notifier';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, otp, newPassword } = body;

    if (!email || !otp || !newPassword) {
      return NextResponse.json(
        { success: false, error: 'Email, verification code, and new password are required.' },
        { status: 400 }
      );
    }

    if (typeof newPassword !== 'string' || newPassword.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const cleanOtp = otp.toString().trim();

    // Verify OTP and reset password
    const result = await verifyAndResetMemberPassword(normalizedEmail, cleanOtp, newPassword);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to verify code and reset password.' },
        { status: 400 }
      );
    }

    // Send confirmation email asynchronously (non-blocking)
    dispatchPasswordResetSuccessEmail({
      toEmail: normalizedEmail,
      name: result.memberName || 'Member',
    }).catch((err) => {
      console.warn('[Notifier] Failed to send password reset confirmation email:', err);
    });

    console.log(`[PASSWORD RESET SUCCESS] Password successfully reset for: ${normalizedEmail}`);

    return NextResponse.json({
      success: true,
      message: 'Your password has been successfully updated. You can now sign in with your new password.',
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[Verify OTP API Error]', msg);
    return NextResponse.json(
      { success: false, error: 'Internal server error while verifying code.' },
      { status: 500 }
    );
  }
}
