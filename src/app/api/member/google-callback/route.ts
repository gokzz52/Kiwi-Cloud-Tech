import { NextRequest, NextResponse } from 'next/server';
import { auth } from '../../../../../auth';
import { authenticateOrRegisterGoogleMember } from '@/lib/memberStorage';
import { generateMemberSessionToken, KCT_MEMBER_COOKIE } from '@/lib/memberAuth';

export const dynamic = 'force-dynamic';

/**
 * GET /api/member/google-callback
 *
 * Called client-side after a successful Google sign-in via Auth.js.
 * Reads the Auth.js JWT session to get the verified Google email + picture,
 * upserts the member record, then issues our own kct_member_session cookie
 * so the rest of the app (member portal, profile picture, etc.) works as normal.
 */
export async function GET(req: NextRequest) {
  // Auth.js v5: auth() reads the JWT cookie set by the [...nextauth] handler
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.redirect(new URL('/login?error=google_failed', req.url));
  }

  const result = await authenticateOrRegisterGoogleMember(
    session.user.email,
    session.user.name ?? undefined,
    session.user.image ?? undefined,
  );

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

  return response;
}
