import { NextRequest, NextResponse } from 'next/server';
import { generateAndStorePasswordResetOtp } from '@/lib/memberStorage';
import { dispatchPasswordResetOtpEmail } from '@/lib/notifier';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 1. Generate OTP and save to storage
    const otpResult = await generateAndStorePasswordResetOtp(normalizedEmail);

    if (!otpResult.success || !otpResult.otp) {
      return NextResponse.json(
        { success: false, error: otpResult.error || 'Failed to generate verification code.' },
        { status: 400 }
      );
    }

    // 2. Dispatch email to the user's Gmail
    const mailResult = await dispatchPasswordResetOtpEmail({
      toEmail: normalizedEmail,
      name: otpResult.memberName || 'Member',
      otp: otpResult.otp,
    });

    // Console log for operational visibility and local dev convenience
    console.log(`\n======================================================`);
    console.log(`[PASSWORD RESET OTP] Target: ${normalizedEmail}`);
    console.log(`[PASSWORD RESET OTP] Code: ${otpResult.otp}`);
    console.log(`[PASSWORD RESET OTP] Email Dispatched: ${mailResult.emailSent ? 'YES' : 'NO'}`);
    if (!mailResult.emailSent) {
      console.log(`[PASSWORD RESET OTP] Note: ${mailResult.note}`);
      console.log(`[PASSWORD RESET OTP] Tip: To send live emails, set SMTP_PASS in .env.local with a Gmail App Password.`);
    }
    console.log(`======================================================\n`);

    const isDev = process.env.NODE_ENV !== 'production';

    return NextResponse.json({
      success: true,
      message: mailResult.emailSent
        ? `A 6-digit verification code has been sent to ${normalizedEmail}.`
        : `Verification code generated. Please check your Gmail.`,
      emailSent: mailResult.emailSent,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[Send OTP API Error]', msg);
    return NextResponse.json(
      { success: false, error: 'Internal server error while processing verification code.' },
      { status: 500 }
    );
  }
}
