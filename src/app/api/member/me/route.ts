import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedMemberId } from '@/lib/memberAuth';
import { getMemberById } from '@/lib/memberStorage';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const memberId = getAuthenticatedMemberId(req);
    if (!memberId) {
      return NextResponse.json(
        { success: false, authenticated: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const member = await getMemberById(memberId);
    if (!member) {
      return NextResponse.json(
        { success: false, authenticated: false, error: 'Member not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      authenticated: true,
      member,
    });
  } catch (err: unknown) {
    console.error('[Member Me API Error]', err);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve member session' },
      { status: 500 }
    );
  }
}
