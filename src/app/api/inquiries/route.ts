import { NextRequest, NextResponse } from 'next/server';
import { InquiryPayload } from '@/types/inquiry';
import { saveInquiry } from '@/lib/inquiryStorage';
import { dispatchInquiryNotifications } from '@/lib/notifier';
import { mapInquiryToCrmPayload, sendLeadToCrm } from '@/lib/crm';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<InquiryPayload>;

    // Anti-spam honeypot check
    if (body.honeypot && body.honeypot.trim() !== '') {
      return NextResponse.json({ success: true, message: 'Received' });
    }

    const { name, email, phone, type, program, experience, subject, message, sourcePage } = body;

    // Required fields validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your full name (minimum 2 characters).' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string' || !isValidPhone(phone)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid phone or WhatsApp number.' },
        { status: 400 }
      );
    }

    const payload: InquiryPayload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      type: type ? String(type).trim() : undefined,
      program: program ? String(program).trim() : undefined,
      experience: experience ? String(experience).trim() : undefined,
      subject: subject ? String(subject).trim() : undefined,
      message: message ? String(message).trim() : undefined,
      sourcePage: sourcePage ? String(sourcePage).trim() : undefined,
    };

    // Client IP for auditing
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

    // 1. Dispatch to CRM as the primary lead destination
    const crmPayload = mapInquiryToCrmPayload(payload);
    const crmResult = await sendLeadToCrm(crmPayload);

    // 2. Save to local storage / Redis as persistent backup
    const savedRecord = await saveInquiry(
      {
        ...payload,
        // Store CRM tracking references in inquiry record if available
        ...(crmResult.referenceNumber ? { notes: `CRM Ref: ${crmResult.referenceNumber} (${crmResult.leadId})` } : {}),
      },
      ip
    );

    // 3. Dispatch notifications (optional webhook; admin email is disabled)
    const notificationStatus = await dispatchInquiryNotifications(savedRecord);

    return NextResponse.json({
      success: true,
      id: savedRecord.id,
      crmLeadId: crmResult.leadId,
      crmReferenceNumber: crmResult.referenceNumber,
      message: 'Inquiry received successfully. Our team will contact you shortly.',
      notifications: notificationStatus,
    });
  } catch (err: unknown) {
    console.error('[API /api/inquiries Error]', err);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred while saving your inquiry. Please try again.' },
      { status: 500 }
    );
  }
}

