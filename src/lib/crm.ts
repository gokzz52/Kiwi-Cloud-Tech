/**
 * CRM Integration Client for Kiwi Cloud Tech
 *
 * Dispatches leads directly to the company CRM server:
 * Endpoint: POST /api/v1/crm/public/lead-capture
 * Header: X-Lead-Secret-Key: <CRM_LEAD_SECRET_KEY>
 *
 * Credentials are kept strictly server-side.
 */

import { InquiryPayload } from '@/types/inquiry';

export interface CrmLeadPayload {
  full_name: string;
  email?: string | null;
  phone?: string | null;
  course_name?: string | null;
  program_name?: string | null;
  registration_type?: string;
  college_or_company?: string | null;
  city?: string | null;
  message?: string | null;
  business_segment?: 'EdTech' | 'IT Services' | 'Talent' | 'Higher Education' | string;
  source?: string;
  website_url_hp?: string;
}

export interface CrmLeadResponse {
  success: boolean;
  leadId?: string;
  referenceNumber?: string;
  message?: string;
  error?: string;
}

/**
 * Send a lead or applicant payload to the Kiwi Cloud Tech CRM server.
 */
export async function sendLeadToCrm(payload: CrmLeadPayload): Promise<CrmLeadResponse> {
  const baseUrl = (process.env.CRM_API_BASE_URL || 'https://kiwi-cloud-tech-crm.onrender.com').replace(/\/+$/, '');
  const endpointPath = process.env.CRM_LEAD_ENDPOINT || '/api/v1/crm/public/lead-capture';
  const crmUrl = `${baseUrl}${endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`}`;

  const secretKey = process.env.CRM_LEAD_SECRET_KEY || 'kiwi-careers-lead-secret-key-2026-secure';

  // Ensure honeypot is clean
  const crmBody: CrmLeadPayload = {
    full_name: payload.full_name?.trim() || 'Website Inquirer',
    email: payload.email?.trim() || null,
    phone: payload.phone?.trim() || null,
    course_name: payload.course_name?.trim() || null,
    program_name: payload.program_name?.trim() || payload.course_name?.trim() || null,
    registration_type: payload.registration_type?.trim() || 'Course Registration',
    college_or_company: payload.college_or_company?.trim() || null,
    city: payload.city?.trim() || null,
    message: payload.message?.trim() || null,
    business_segment: payload.business_segment || 'EdTech',
    source: payload.source || 'Careers Website',
    website_url_hp: '', // Always empty for legitimate form submissions
  };

  const controller = new AbortController();
  // 15 seconds timeout to allow for potential cloud host cold starts
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(crmUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Lead-Secret-Key': secretKey,
      },
      body: JSON.stringify(crmBody),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const errMsg = (data && (data.detail || data.message || data.error)) || `CRM returned HTTP ${res.status}`;
      console.error(`[CRM Lead API Error] Status: ${res.status} | Reason: ${errMsg}`);
      return {
        success: false,
        error: errMsg,
      };
    }

    console.log(`[CRM Lead Created] Lead ID: ${data?.lead_id} | Reference: ${data?.reference_number} | Candidate: ${crmBody.full_name}`);

    return {
      success: true,
      leadId: data?.lead_id,
      referenceNumber: data?.reference_number,
      message: data?.message || 'Lead submitted to CRM successfully',
    };
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[CRM Dispatch Network Error] ${msg}`);
    return {
      success: false,
      error: msg,
    };
  }
}

/**
 * Maps incoming generic inquiry payloads to the exact CRM specification.
 */
export function mapInquiryToCrmPayload(inquiry: InquiryPayload): CrmLeadPayload {
  const typeStr = (inquiry.type || '').toLowerCase();
  const pageStr = (inquiry.sourcePage || '').toLowerCase();
  const subjectStr = (inquiry.subject || '').toLowerCase();

  let businessSegment: 'EdTech' | 'IT Services' | 'Talent' | 'Higher Education' = 'EdTech';
  let registrationType = 'Course Registration';
  let source = 'Careers Website';

  // 1. Payment with UTR
  if (inquiry.type === 'Course UPI Payment' || subjectStr.includes('payment') || subjectStr.includes('utr')) {
    registrationType = 'Course Payment (UPI)';
    businessSegment = 'EdTech';
    source = 'Careers Website (Course Payment Modal)';
  }
  // 2. Consulting inquiries
  else if (typeStr.includes('consult') || pageStr.includes('consulting')) {
    registrationType = 'Consultation Request';
    businessSegment = 'IT Services';
    source = 'Careers Website (Consulting)';
  }
  // 3. Corporate Talent / Hiring
  else if (typeStr.includes('hire') || pageStr.includes('hire-talent')) {
    registrationType = 'Corporate Client';
    businessSegment = 'Talent';
    source = 'Careers Website (Hire Talent)';
  }
  // 4. Referrals
  else if (typeStr.includes('referral') || pageStr.includes('referral')) {
    registrationType = 'Candidate Referral';
    businessSegment = 'EdTech';
    source = 'Careers Website (Referrals)';
  }
  // 5. Contact page
  else if (pageStr.includes('contact')) {
    registrationType = 'Contact Inquiry';
    businessSegment = 'EdTech';
    source = 'Careers Website (Contact Page)';
  }
  // 6. Generic or Home page
  else {
    registrationType = inquiry.type || 'Course Registration';
    businessSegment = 'EdTech';
    source = inquiry.sourcePage ? `Careers Website (${inquiry.sourcePage})` : 'Careers Website';
  }

  // Compile detailed message note ensuring experience & subject aren't omitted
  const messageParts: string[] = [];
  if (inquiry.subject && inquiry.subject !== inquiry.program) {
    messageParts.push(`Subject: ${inquiry.subject}`);
  }
  if (inquiry.experience) {
    messageParts.push(`Experience / Level: ${inquiry.experience}`);
  }
  if (inquiry.message) {
    messageParts.push(inquiry.message);
  }

  const combinedMessage = messageParts.length > 0 ? messageParts.join('\n\n') : null;

  return {
    full_name: inquiry.name,
    email: inquiry.email || null,
    phone: inquiry.phone || null,
    course_name: inquiry.program || inquiry.subject || null,
    program_name: inquiry.program || null,
    registration_type: registrationType,
    business_segment: businessSegment,
    source,
    message: combinedMessage,
    website_url_hp: '',
  };
}
