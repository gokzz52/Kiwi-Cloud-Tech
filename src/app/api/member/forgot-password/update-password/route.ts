import { NextRequest, NextResponse } from 'next/server';
import { resetPasswordWithToken } from '@/lib/memberStorage';
import { dispatchPasswordResetSuccessEmail } from '@/lib/notifier';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, resetToken, newPassword } = body;

    if (!email || !resetToken || !newPassword) {
      return NextResponse.json(
        { success: false, error: 'Email, verification session token, and new password are required.' },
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

    const result = await resetPasswordWithToken(normalizedEmail, resetToken, newPassword);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update password.' },
        { status: 400 }
      );
    }

    // Dispatch confirmation email
    dispatchPasswordResetSuccessEmail({
      toEmail: normalizedEmail,
      name: result.memberName || 'Member',
    }).catch((err) => {
      console.warn('[Notifier] Failed to send password reset confirmation email:', err);
    });

    console.log(`[PASSWORD UPDATED] Password updated successfully for: ${normalizedEmail}`);

    return NextResponse.json({
      success: true,
      message: 'Your password has been successfully updated. You can now sign in with your new password.',
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[Update Password API Error]', msg);
    return NextResponse.json(
      { success: false, error: 'Internal server error while updating password.' },
      { status: 500 }
    );
  }
}
