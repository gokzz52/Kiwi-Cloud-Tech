import { NextRequest, NextResponse } from 'next/server';
import { 
  validateAdminCredentials, 
  generateAdminSessionToken, 
  KCT_ADMIN_COOKIE 
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, password } = body;

    if (!validateAdminCredentials(username, password)) {
      return NextResponse.json(
        { success: false, error: 'Invalid username or password.' },
        { status: 401 }
      );
    }

    const token = generateAdminSessionToken();
    const response = NextResponse.json({ success: true, message: 'Logged in successfully.' });

    // Set secure HTTP-only cookie
    response.cookies.set({
      name: KCT_ADMIN_COOKIE,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (err: unknown) {
    console.error('[Admin Login Error]', err);
    return NextResponse.json(
      { success: false, error: 'Internal login error.' },
      { status: 500 }
    );
  }
}
