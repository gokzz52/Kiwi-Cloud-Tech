import { NextRequest, NextResponse } from 'next/server';
import { auth } from '../../../../../auth';
import { authenticateOrRegisterGoogleMember } from '@/lib/memberStorage';
import { generateMemberSessionToken, KCT_MEMBER_COOKIE } from '@/lib/memberAuth';
import { dispatchGoogleWelcomeEmail, dispatchGoogleSignInEmail } from '@/lib/notifier';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  // Pass the request to auth() so it can read the Auth.js JWT cookie
  // from the incoming request headers (required in Route Handlers with v5)
  const session = await auth();

  // Debug: log what we got so we can trace failures in Vercel logs
  console.log('[google-callback] session:', JSON.stringify(session?.user ?? null));

  if (!session?.user?.email) {
    console.error('[google-callback] No session or email — redirecting to error');
    return NextResponse.redirect(new URL('/login?error=google_failed', req.url));
  }

  const result = await authenticateOrRegisterGoogleMember(
    session.user.email,
    session.user.name ?? undefined,
    session.user.image ?? undefined,
  );

  console.log('[google-callback] upsert result:', result.success, result.isNew, result.error);

  if (!result.success || !result.profile) {
    return NextResponse.redirect(new URL('/login?error=account_suspended', req.url));
  }

  const token = generateMemberSessionToken(result.profile.id);
  const destination = result.isNew ? '/member?welcome=1' : '/member';
  const response = NextResponse.redirect(new URL(destination, req.url));

  response.cookies.set({
    name: KCT_MEMBER_COOKIE,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 30 * 24 * 60 * 60,
  });

  if (result.isNew) {
    dispatchGoogleWelcomeEmail(result.profile).catch((err) =>
      console.error('[Google Welcome Email Error]', err)
    );
  } else {
    dispatchGoogleSignInEmail(result.profile).catch((err) =>
      console.error('[Google Sign-In Email Error]', err)
    );
  }

  return response;
}
