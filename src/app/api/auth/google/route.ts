import { NextResponse } from 'next/server';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

/**
 * GET /api/auth/google
 * Redirects the user to Google's OAuth consent screen.
 */
export async function GET() {
  const clientId = process.env.AUTH_GOOGLE_ID!;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in';
  const redirectUri = `${siteUrl}/api/auth/google-callback`;

  // CSRF protection state token
  const state = crypto.randomBytes(16).toString('hex');

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    access_type: 'offline',
    prompt: 'select_account',
  });

  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;

  const response = NextResponse.redirect(googleAuthUrl);

  // Store state in a short-lived cookie for CSRF validation
  response.cookies.set('google_oauth_state', state, {
    httpOnly: true,
    secure: true,
    sameSite: 'none', // must be 'none' to survive the cross-origin redirect from Google
    maxAge: 600,
    path: '/',
  });

  return response;
}
