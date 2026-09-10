import { NextRequest, NextResponse } from 'next/server';
import { dispatchMemberWelcomeEmail } from '@/lib/notifier';
import { getAllMembers } from '@/lib/memberStorage';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
    }

    const members = await getAllMembers();
    const member = members.find((m) => m.email.toLowerCase() === email.trim().toLowerCase());

    if (!member) {
      return NextResponse.json({ success: false, error: `No registered member found with email: ${email}` }, { status: 404 });
    }

    const result = await dispatchMemberWelcomeEmail(member);

    return NextResponse.json({
      success: true,
      result,
      message: result.emailSent
        ? `Welcome email dispatched successfully to ${member.email}!`
        : `Email delivery attempted: ${result.notes.join('; ')}`,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
