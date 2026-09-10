import { NextRequest, NextResponse } from 'next/server';
import { authenticateMember } from '@/lib/memberStorage';
import { generateMemberSessionToken, KCT_MEMBER_COOKIE } from '@/lib/memberAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Both email and password are required.' },
        { status: 400 }
      );
    }

    const result = await authenticateMember(email, password);

    if (!result.success || !result.profile) {
      return NextResponse.json(
        { success: false, error: result.error || 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = generateMemberSessionToken(result.profile.id);
    const response = NextResponse.json({
      success: true,
      profile: result.profile,
      message: 'Logged in successfully.',
    });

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
  } catch (err: unknown) {
    console.error('[Member Login API Error]', err);
    return NextResponse.json(
      { success: false, error: 'Internal server error during login.' },
      { status: 500 }
    );
  }
}
