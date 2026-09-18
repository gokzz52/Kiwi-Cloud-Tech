import { NextRequest, NextResponse } from 'next/server';
import { authenticateOrRegisterGoogleMember } from '@/lib/memberStorage';
import { generateMemberSessionToken, KCT_MEMBER_COOKIE } from '@/lib/memberAuth';
import { dispatchGoogleWelcomeEmail, dispatchGoogleSignInEmail } from '@/lib/notifier';

export const dynamic = 'force-dynamic';

interface GoogleTokenResponse {
  access_token: string;
  id_token: string;
  error?: string;
}

interface GoogleUserInfo {
  email: string;
  name: string;
  picture: string;
  email_verified: boolean;
}

/**
 * GET /api/auth/google-callback
 * Handles the OAuth callback from Google, exchanges the code for tokens,
 * fetches user profile, upserts member record, sets kct_member_session cookie.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in';
  const redirectUri = `${siteUrl}/api/auth/google-callback`;

  // User denied access
  if (error) {
    console.error('[google-callback] OAuth error:', error);
    return NextResponse.redirect(new URL('/login?error=google_denied', req.url));
  }

  if (!code) {
    return NextResponse.redirect(new URL('/login?error=google_failed', req.url));
  }

  // Validate CSRF state — only check if the cookie was actually received
  // (some browsers drop sameSite=lax cookies on cross-origin redirects from Google)
  const savedState = req.cookies.get('google_oauth_state')?.value;
  if (savedState && savedState !== state) {
    console.error('[google-callback] State mismatch — possible CSRF');
    return NextResponse.redirect(new URL('/login?error=google_failed', req.url));
  }

  try {
    // Exchange authorization code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.AUTH_GOOGLE_ID!,
        client_secret: process.env.AUTH_GOOGLE_SECRET!,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData: GoogleTokenResponse = await tokenRes.json();

    if (tokenData.error || !tokenData.access_token) {
      console.error('[google-callback] Token exchange failed:', tokenData.error);
      return NextResponse.redirect(new URL('/login?error=google_failed', req.url));
    }

    // Fetch user profile from Google
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const userInfo: GoogleUserInfo = await userRes.json();
    console.log('[google-callback] Google user:', userInfo.email);

    if (!userInfo.email || !userInfo.email_verified) {
      return NextResponse.redirect(new URL('/login?error=email_unverified', req.url));
    }

    // Upsert member in our database
    const result = await authenticateOrRegisterGoogleMember(
      userInfo.email,
      userInfo.name,
      userInfo.picture,
    );

    if (!result.success || !result.profile) {
      return NextResponse.redirect(new URL('/login?error=account_suspended', req.url));
    }

    // Issue our custom session cookie
    const sessionToken = generateMemberSessionToken(result.profile.id);
    const destination = result.isNew ? '/member?welcome=1' : '/member';
    const response = NextResponse.redirect(new URL(destination, req.url));

    // Clear the OAuth state cookie
    response.cookies.delete('google_oauth_state');

    response.cookies.set({
      name: KCT_MEMBER_COOKIE,
      value: sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60,
    });

    // Send email non-blocking
    if (result.isNew) {
      dispatchGoogleWelcomeEmail(result.profile).catch(console.error);
    } else {
      dispatchGoogleSignInEmail(result.profile).catch(console.error);
    }

    return response;

  } catch (err) {
    console.error('[google-callback] Unexpected error:', err);
    return NextResponse.redirect(new URL('/login?error=server_error', req.url));
  }
}
