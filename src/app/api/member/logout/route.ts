import { NextResponse } from 'next/server';
import { KCT_MEMBER_COOKIE } from '@/lib/memberAuth';

export const dynamic = 'force-dynamic';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully.' });
  response.cookies.delete(KCT_MEMBER_COOKIE);
  return response;
}
