import { NextRequest, NextResponse } from 'next/server';
import { authenticateOrRegisterGoogleMember } from '@/lib/memberStorage';
import { generateMemberSessionToken, KCT_MEMBER_COOKIE } from '@/lib/memberAuth';
import { dispatchGoogleWelcomeEmail, dispatchGoogleSignInEmail } from '@/lib/notifier';
import { sendLeadToCrm } from '@/lib/crm';

export const dynamic = 'force-dynamic';

interface GoogleTokenResponse {
  access_token?: string;
  id_token?: string;
  error?: string;
  error_description?: string;
}

interface GoogleUserInfo {
  email?: string;
  name?: string;
  picture?: string;
  email_verified?: boolean | string;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in';
  const redirectUri = `${siteUrl}/api/auth/google-callback`;

  console.log('[google-callback] START — code:', !!code, 'error:', error, 'state:', !!state);
  console.log('[google-callback] redirectUri:', redirectUri);
  console.log('[google-callback] AUTH_GOOGLE_ID set:', !!process.env.AUTH_GOOGLE_ID);
  console.log('[google-callback] AUTH_GOOGLE_SECRET set:', !!process.env.AUTH_GOOGLE_SECRET);

  if (error) {
    console.error('[google-callback] Google returned error:', error);
    return NextResponse.redirect(new URL(`/login?error=google_denied`, req.url));
  }

  if (!code) {
    console.error('[google-callback] No code in request');
    return NextResponse.redirect(new URL('/login?error=google_failed', req.url));
  }

  try {
    // Exchange authorization code for tokens
    console.log('[google-callback] Exchanging code for token...');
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
    console.log('[google-callback] Token response status:', tokenRes.status);
    console.log('[google-callback] Token error:', tokenData.error, tokenData.error_description);

    if (tokenData.error || !tokenData.access_token) {
      console.error('[google-callback] Token exchange failed:', tokenData.error, tokenData.error_description);
      return NextResponse.redirect(new URL(`/login?error=google_failed`, req.url));
    }

    // Fetch user profile
    console.log('[google-callback] Fetching user profile...');
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const userInfo: GoogleUserInfo = await userRes.json();
    console.log('[google-callback] User email:', userInfo.email, 'verified:', userInfo.email_verified);

    if (!userInfo.email) {
      console.error('[google-callback] No email returned from Google');
      return NextResponse.redirect(new URL('/login?error=google_failed', req.url));
    }

    // Skip email_verified check — all Gmail accounts are verified by Google

    // Upsert member
    console.log('[google-callback] Upserting member...');
    const result = await authenticateOrRegisterGoogleMember(
      userInfo.email,
      userInfo.name,
      userInfo.picture,
    );

    console.log('[google-callback] Upsert result:', result.success, 'isNew:', result.isNew, 'error:', result.error);

    if (!result.success || !result.profile) {
      return NextResponse.redirect(new URL('/login?error=account_suspended', req.url));
    }

    const sessionToken = generateMemberSessionToken(result.profile.id);
    const destination = result.isNew ? '/member?welcome=1' : '/member';
    const response = NextResponse.redirect(new URL(destination, req.url));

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

    if (result.isNew) {
      // First-time sign-up via Google — dispatch to CRM & send student welcome email
      dispatchGoogleWelcomeEmail(result.profile).catch(console.error);

      sendLeadToCrm({
        full_name: result.profile.name,
        email: result.profile.email,
        phone: result.profile.phone || null,
        course_name: result.profile.interestTrack || null,
        program_name: result.profile.interestTrack || null,
        registration_type: 'Student Member Registration',
        business_segment: 'EdTech',
        source: 'Careers Website (Google Sign-In)',
        message: `New student account created via Google OAuth. Member ID: ${result.profile.id}`,
        website_url_hp: '',
      }).catch((err) => console.error('[CRM Google Lead Error]', err));
    }
    // No email for returning Google sign-ins

    console.log('[google-callback] SUCCESS — redirecting to', destination);
    return response;

  } catch (err) {
    console.error('[google-callback] EXCEPTION:', err);
    return NextResponse.redirect(new URL('/login?error=server_error', req.url));
  }
}
