import { NextRequest, NextResponse } from 'next/server';
import { registerMember } from '@/lib/memberStorage';
import { generateMemberSessionToken, KCT_MEMBER_COOKIE } from '@/lib/memberAuth';
import { dispatchMemberWelcomeEmail } from '@/lib/notifier';
import { RegisterMemberPayload } from '@/types/member';
import { sendLeadToCrm } from '@/lib/crm';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body: RegisterMemberPayload = await req.json();
    const { name, email, phone, password, interestTrack } = body;

    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Full name is required (at least 2 characters).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    const cleanedPhone = (phone || '').replace(/[^0-9+]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 8) {
      return NextResponse.json(
        { success: false, error: 'A valid phone or WhatsApp number is required.' },
        { status: 400 }
      );
    }

    if (!password || password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

    const result = await registerMember(
      {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: cleanedPhone,
        password,
        interestTrack: interestTrack?.trim() || 'Cloud & DevOps Engineering',
      },
      ip
    );

    if (!result.success || !result.profile) {
      return NextResponse.json(
        { success: false, error: result.error || 'Registration failed.' },
        { status: 400 }
      );
    }

    // Dispatch student registration to CRM as primary lead store
    try {
      await sendLeadToCrm({
        full_name: result.profile.name,
        email: result.profile.email,
        phone: result.profile.phone,
        course_name: result.profile.interestTrack,
        program_name: result.profile.interestTrack,
        registration_type: 'Student Member Registration',
        business_segment: 'EdTech',
        source: 'Careers Website (Student Member Portal)',
        message: `New student account created. Learning track: ${result.profile.interestTrack}. Member ID: ${result.profile.id}`,
        website_url_hp: '',
      });
    } catch (crmErr) {
      console.error('[CRM Student Registration Error]', crmErr);
    }

    // Trigger transactional welcome email to the student
    try {
      await dispatchMemberWelcomeEmail(result.profile);
    } catch (err) {
      console.error('[Welcome Email Dispatch Error]', err);
    }

    const token = generateMemberSessionToken(result.profile.id);
    const response = NextResponse.json({
      success: true,
      profile: result.profile,
      message: 'Registration successful! A welcome confirmation email has been dispatched.',
    });

    // Set 30-day session cookie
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
    console.error('[Member Register API Error]', err);
    return NextResponse.json(
      { success: false, error: 'An unexpected server error occurred during registration.' },
      { status: 500 }
    );
  }
}
