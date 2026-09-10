import { NextRequest, NextResponse } from 'next/server';
import { getInquiries, getSubscribers, updateInquiryStatus } from '@/lib/inquiryStorage';
import { getAllMembers } from '@/lib/memberStorage';
import { isAdminAuthenticated } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    if (!isAdminAuthenticated(req)) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Admin authentication required.' },
        { status: 401 }
      );
    }

    const [inquiries, subscribers, members] = await Promise.all([
      getInquiries(),
      getSubscribers(),
      getAllMembers(),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        inquiries,
        subscribers,
        members,
        counts: {
          totalInquiries: inquiries.length,
          totalSubscribers: subscribers.length,
          totalMembers: members.length,
          programs: inquiries.filter((i) => (i.type || i.subject || '').toLowerCase().includes('program') || (i.type || i.subject || '').toLowerCase().includes('course')).length,
          consulting: inquiries.filter((i) => (i.type || i.subject || '').toLowerCase().includes('consult')).length,
          hiring: inquiries.filter((i) => (i.type || i.subject || '').toLowerCase().includes('hire')).length,
          referrals: inquiries.filter((i) => (i.type || i.subject || '').toLowerCase().includes('referral')).length,
        },
      },
    });
  } catch (err: unknown) {
    console.error('[Admin API Leads Error]', err);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve leads data.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!isAdminAuthenticated(req)) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Admin authentication required.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { id, status, notes } = body;

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Lead ID and status are required.' },
        { status: 400 }
      );
    }

    const updated = await updateInquiryStatus(id, status, notes);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Lead not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (err: unknown) {
    console.error('[Admin API PATCH Error]', err);
    return NextResponse.json(
      { success: false, error: 'Failed to update lead status.' },
      { status: 500 }
    );
  }
}

