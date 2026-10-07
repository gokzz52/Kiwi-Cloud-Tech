import nodemailer from 'nodemailer';
import { InquiryRecord, SubscriberRecord } from '@/types/inquiry';
import { MemberProfile } from '@/types/member';

interface NotificationResult {
  emailSent: boolean;
  webhookSent: boolean;
  notes: string[];
}

interface SendMailParams {
  to: string | string[];
  bcc?: string | string[];
  replyTo?: string;
  subject: string;
  html: string;
}

/**
 * Universal mail transport: Dispatches via SMTP if configured (Gmail, Google Workspace, Hostinger, AWS SES, etc.),
 * falls back to Resend API if RESEND_API_KEY is provided, or logs locally.
 */
async function sendMailDelivery(params: SendMailParams): Promise<{ sent: boolean; note: string }> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT) || 465;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS ? process.env.SMTP_PASS.replace(/\s+/g, '') : undefined;
  const resendApiKey = process.env.RESEND_API_KEY;

  const defaultFrom = process.env.EMAIL_FROM || (smtpUser ? `Kiwi Cloud Tech <${smtpUser}>` : 'Kiwi Cloud Tech <onboarding@resend.dev>');

  // 1. Send via SMTP (Option B)
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465, // true for 465, false for 587/25
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: defaultFrom,
        to: params.to,
        bcc: params.bcc,
        replyTo: params.replyTo,
        subject: params.subject,
        html: params.html,
      });

      const recipientStr = Array.isArray(params.to) ? params.to.join(', ') : params.to;
      console.log(`[SMTP Mail Delivered] To: ${recipientStr} | Subject: ${params.subject}`);
      return { sent: true, note: `Email dispatched successfully via SMTP (${smtpHost}) to ${recipientStr}` };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[SMTP Error]', msg);
      return { sent: false, note: `SMTP error: ${msg}` };
    }
  }

  // 2. Send via Resend API (Option A fallback)
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: defaultFrom,
          to: Array.isArray(params.to) ? params.to : [params.to],
          bcc: params.bcc ? (Array.isArray(params.bcc) ? params.bcc : [params.bcc]) : undefined,
          reply_to: params.replyTo,
          subject: params.subject,
          html: params.html,
        }),
      });

      if (response.ok) {
        return { sent: true, note: 'Email dispatched successfully via Resend' };
      } else {
        const errorText = await response.text();
        return { sent: false, note: `Resend error: ${errorText}` };
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      return { sent: false, note: `Resend exception: ${msg}` };
    }
  }

  console.warn('[Notifier] No SMTP credentials (SMTP_HOST, SMTP_USER, SMTP_PASS) or RESEND_API_KEY configured.');
  return { sent: false, note: 'No SMTP or RESEND_API_KEY configured in environment' };
}

export async function dispatchInquiryNotifications(record: InquiryRecord): Promise<NotificationResult> {
  const result: NotificationResult = {
    emailSent: false,
    webhookSent: false,
    notes: [],
  };

  const adminEmail = process.env.ADMIN_EMAIL || 'info@kiwicloudtech.co.in';
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  const inquiryTitle = record.type || record.subject || record.program || 'New Platform Inquiry';

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 12px; margin-bottom: 20px;">
        <h2 style="color: #0369a1; margin: 0;">Kiwi Cloud Tech — New Lead Notification</h2>
        <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Received at: ${new Date(record.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
      </div>

      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: bold; color: #334155; width: 35%;">Category / Purpose:</td>
          <td style="padding: 10px; color: #0284c7; font-weight: bold;">${inquiryTitle}</td>
        </tr>
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: bold; color: #334155;">Full Name:</td>
          <td style="padding: 10px; color: #0f172a;">${record.name}</td>
        </tr>
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: bold; color: #334155;">Email:</td>
          <td style="padding: 10px; color: #0f172a;"><a href="mailto:${record.email}" style="color: #0284c7;">${record.email}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: bold; color: #334155;">Phone / WhatsApp:</td>
          <td style="padding: 10px; color: #0f172a;"><a href="https://wa.me/${record.phone.replace(/[^0-9]/g, '')}" style="color: #10b981; font-weight: bold;">${record.phone}</a></td>
        </tr>
        ${record.experience ? `
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: bold; color: #334155;">Experience:</td>
          <td style="padding: 10px; color: #0f172a;">${record.experience}</td>
        </tr>` : ''}
        ${record.sourcePage ? `
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: bold; color: #334155;">Source Page:</td>
          <td style="padding: 10px; color: #64748b;">${record.sourcePage}</td>
        </tr>` : ''}
      </table>

      ${record.message ? `
        <div style="margin-top: 20px; padding: 14px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
          <strong style="color: #334155; font-size: 13px; display: block; margin-bottom: 6px;">Message / Questions:</strong>
          <p style="color: #1e293b; font-size: 13px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${record.message}</p>
        </div>
      ` : ''}

      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 12px;">
        Kiwi Cloud Tech Lead Dispatch System • Coimbatore & Pollachi, Tamil Nadu
      </div>
    </div>
  `;

  // Dispatch Email to Admin (Disabled by default: CRM is the primary lead destination)
  const sendAdminAlerts = process.env.SEND_ADMIN_EMAIL_ALERTS === 'true';
  if (sendAdminAlerts) {
    const mailRes = await sendMailDelivery({
      to: adminEmail,
      replyTo: record.email,
      subject: `🎯 New Lead [${inquiryTitle}]: ${record.name} (${record.phone})`,
      html: emailHtml,
    });
    result.emailSent = mailRes.sent;
    result.notes.push(mailRes.note);
  } else {
    result.emailSent = false;
    result.notes.push('Admin email alert skipped: leads are routed to CRM as primary destination');
  }

  // Dispatch Webhook if configured
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: record.createdAt,
          id: record.id,
          name: record.name,
          email: record.email,
          phone: record.phone,
          category: inquiryTitle,
          experience: record.experience || '',
          message: record.message || '',
          sourcePage: record.sourcePage || '',
        }),
      });

      if (response.ok) {
        result.webhookSent = true;
        result.notes.push('Webhook delivered successfully');
      } else {
        result.notes.push(`Webhook responded with status ${response.status}`);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      result.notes.push(`Webhook exception: ${msg}`);
    }
  }

  console.log(`[Lead Received] ID: ${record.id} | Name: ${record.name} | Phone: ${record.phone} | Email: ${record.email} | Type: ${inquiryTitle}`);
  return result;
}

export async function dispatchNewsletterNotification(record: SubscriberRecord): Promise<void> {
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'NEWSLETTER_SUBSCRIPTION',
          id: record.id,
          email: record.email,
          timestamp: record.subscribedAt,
        }),
      });
    } catch {
      // Non-blocking
    }
  }
  console.log(`[Newsletter Subscribed] Email: ${record.email}`);
}

export async function dispatchMemberWelcomeEmail(member: MemberProfile): Promise<NotificationResult> {
  const result: NotificationResult = {
    emailSent: false,
    webhookSent: false,
    notes: [],
  };

  const adminEmail = process.env.ADMIN_EMAIL || 'info@kiwicloudtech.co.in';
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in';

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 18px; margin-bottom: 24px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 22px; font-weight: 800; color: #0f172a;">Kiwi <span style="color: #0284c7;">Cloud Tech</span></span>
        </div>
        <p style="color: #64748b; font-size: 13px; margin: 6px 0 0 0;">Empowering High-Performance Cloud, DevOps & AI Careers</p>
      </div>

      <h2 style="color: #0f172a; margin: 0 0 12px 0; font-size: 20px;">🎉 Registration Successful! Welcome, ${member.name}!</h2>
      <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 20px 0;">
        Congratulations! You have successfully registered with Kiwi Cloud Tech. Your member account is now active, granting you access to our elite engineering learning tracks, industry project roadmaps, and career advisory network.
      </p>

      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 24px;">
        <h3 style="margin: 0 0 12px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #0369a1;">Member Account Overview</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #e2e8f0;">
            <td style="padding: 8px 0; color: #64748b; width: 40%;">Member ID:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${member.id}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e2e8f0;">
            <td style="padding: 8px 0; color: #64748b;">Registered Email:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${member.email}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e2e8f0;">
            <td style="padding: 8px 0; color: #64748b;">Phone / WhatsApp:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${member.phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b;">Learning Track:</td>
            <td style="padding: 8px 0; color: #0284c7; font-weight: 700;">${member.interestTrack}</td>
          </tr>
        </table>
      </div>

      <!-- Queries & Contact Section -->
      <div style="background-color: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <h3 style="margin: 0 0 8px 0; font-size: 16px; color: #065f46;">
          💬 Have Queries? Contact Our Team Anytime!
        </h3>
        <p style="color: #047857; font-size: 14px; line-height: 1.6; margin: 0 0 14px 0;">
          If you have any questions about syllabus roadmaps, cohort schedules, live class timings, or 1-on-1 technical mentoring, our expert advisors are ready to help you:
        </p>
        <ul style="margin: 0; padding-left: 20px; color: #065f46; font-size: 14px; line-height: 1.8;">
          <li><strong>Phone / WhatsApp:</strong> <a href="https://wa.me/918073556931" style="color: #059669; text-decoration: underline;">+91 80735 56931</a></li>
          <li><strong>Email:</strong> <a href="mailto:info@kiwicloudtech.co.in" style="color: #059669; text-decoration: underline;">info@kiwicloudtech.co.in</a></li>
          <li><strong>Admissions Office:</strong> Coimbatore & Pollachi, Tamil Nadu</li>
        </ul>
      </div>

      <div style="text-align: center; margin: 28px 0;">
        <a href="${siteUrl}/login" style="display: inline-block; background: linear-gradient(135deg, #0284c7, #0369a1); color: #ffffff; text-decoration: none; padding: 13px 28px; font-weight: 700; border-radius: 10px; font-size: 15px; box-shadow: 0 4px 12px rgba(2, 132, 199, 0.25);">
          Access Member Portal →
        </a>
      </div>

      <div style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 12px;">
        Kiwi Cloud Tech Private Limited • Transforming Careers with Hands-On Cloud & DevOps<br />
        © ${new Date().getFullYear()} Kiwi Cloud Tech. All rights reserved.
      </div>
    </div>
  `;

  // Dispatch Welcome Email directly to Member (BCC admin removed to avoid cluttering info inbox)
  const mailRes = await sendMailDelivery({
    to: member.email,
    subject: `🎉 Registration Successful! Welcome to Kiwi Cloud Tech, ${member.name}`,
    html: emailHtml,
  });

  result.emailSent = mailRes.sent;
  result.notes.push(mailRes.note);

  // Dispatch to Webhook if configured
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'MEMBER_REGISTRATION',
          id: member.id,
          name: member.name,
          email: member.email,
          phone: member.phone,
          interestTrack: member.interestTrack,
          timestamp: member.createdAt,
        }),
      });
      result.webhookSent = true;
    } catch {
      // Non-blocking
    }
  }

  console.log(`[Member Registered] ID: ${member.id} | Name: ${member.name} | Email: ${member.email} | Track: ${member.interestTrack}`);
  return result;
}

export async function dispatchPasswordResetOtpEmail(params: {
  toEmail: string;
  name: string;
  otp: string;
}): Promise<{ emailSent: boolean; note: string }> {
  const { toEmail, name, otp } = params;

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 580px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
      <!-- Header -->
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 22px; font-weight: 800; color: #0f172a;">Kiwi <span style="color: #0284c7;">Cloud Tech</span></span>
        <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Member Security & Password Recovery</p>
      </div>

      <h2 style="color: #0f172a; margin: 0 0 12px 0; font-size: 20px;">Password Reset Verification Code</h2>
      <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 20px 0;">
        Hello <strong>${name || 'Member'}</strong>,<br/>
        We received a request to reset the password for your Kiwi Cloud Tech member account registered with this email address (<strong>${toEmail}</strong>).
      </p>

      <p style="color: #334155; font-size: 14px; margin: 0 0 12px 0;">
        Use the 6-digit verification code below to verify your identity and set a new password:
      </p>

      <!-- OTP Box -->
      <div style="text-align: center; margin: 28px 0;">
        <div style="display: inline-block; background-color: #f0f9ff; border: 2px dashed #0284c7; border-radius: 12px; padding: 18px 36px;">
          <span style="font-size: 36px; font-weight: 800; letter-spacing: 10px; color: #0284c7; font-family: 'Courier New', Courier, monospace; display: block; margin-left: 10px;">
            ${otp}
          </span>
        </div>
        <p style="color: #64748b; font-size: 13px; margin: 10px 0 0 0;">
          ⏱️ This code is valid for <strong>10 minutes</strong>. Do not share this code with anyone.
        </p>
      </div>

      <!-- Security Advisory -->
      <div style="background-color: #fffbeb; border: 1px solid #fef3c7; border-radius: 10px; padding: 14px 16px; margin-bottom: 24px;">
        <p style="color: #92400e; font-size: 13px; line-height: 1.5; margin: 0;">
          <strong>Security Notice:</strong> If you did not request a password reset, you can safely disregard this message. Your password will remain unchanged.
        </p>
      </div>

      <!-- Need Help -->
      <div style="border-top: 1px solid #e2e8f0; padding-top: 16px; font-size: 13px; color: #64748b; line-height: 1.6;">
        Questions or need technical assistance?<br/>
        WhatsApp Support: <a href="https://wa.me/918073556931" style="color: #0284c7; text-decoration: underline;">+91 80735 56931</a> | Email: <a href="mailto:info@kiwicloudtech.co.in" style="color: #0284c7; text-decoration: underline;">info@kiwicloudtech.co.in</a>
      </div>

      <div style="margin-top: 24px; text-align: center; color: #94a3b8; font-size: 12px;">
        Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi, Tamil Nadu<br/>
        © ${new Date().getFullYear()} Kiwi Cloud Tech. All rights reserved.
      </div>
    </div>
  `;

  const mailRes = await sendMailDelivery({
    to: toEmail,
    subject: `🔐 Kiwi Cloud Tech - Your Password Reset Verification Code is ${otp}`,
    html: emailHtml,
  });

  console.log(`[OTP Mail] Dispatched to: ${toEmail} | Code: ${otp} | Sent: ${mailRes.sent}`);
  return { emailSent: mailRes.sent, note: mailRes.note };
}

export async function dispatchPasswordResetSuccessEmail(params: {
  toEmail: string;
  name: string;
}): Promise<{ emailSent: boolean; note: string }> {
  const { toEmail, name } = params;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in';

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 580px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 22px; font-weight: 800; color: #0f172a;">Kiwi <span style="color: #0284c7;">Cloud Tech</span></span>
        <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Account Security Update</p>
      </div>

      <h2 style="color: #0f172a; margin: 0 0 12px 0; font-size: 20px;">✅ Password Changed Successfully</h2>
      <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 20px 0;">
        Hello <strong>${name || 'Member'}</strong>,<br/>
        Your Kiwi Cloud Tech member password was successfully changed on <strong>${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</strong>.
      </p>

      <div style="text-align: center; margin: 28px 0;">
        <a href="${siteUrl}/login" style="display: inline-block; background: linear-gradient(135deg, #0284c7, #0369a1); color: #ffffff; text-decoration: none; padding: 12px 28px; font-weight: 700; border-radius: 10px; font-size: 15px;">
          Log In with New Password →
        </a>
      </div>

      <div style="background-color: #fef2f2; border: 1px solid #fee2e2; border-radius: 10px; padding: 14px 16px; margin-bottom: 24px;">
        <p style="color: #991b1b; font-size: 13px; line-height: 1.5; margin: 0;">
          <strong>Did not make this change?</strong> If you did not perform this action, please reach out to our team immediately at <a href="mailto:info@kiwicloudtech.co.in" style="color: #dc2626; text-decoration: underline;">info@kiwicloudtech.co.in</a> or WhatsApp <a href="https://wa.me/918073556931" style="color: #dc2626; text-decoration: underline;">+91 80735 56931</a>.
        </p>
      </div>

      <div style="margin-top: 24px; text-align: center; color: #94a3b8; font-size: 12px;">
        Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi, Tamil Nadu<br/>
        © ${new Date().getFullYear()} Kiwi Cloud Tech. All rights reserved.
      </div>
    </div>
  `;

  const mailRes = await sendMailDelivery({
    to: toEmail,
    subject: `✅ Kiwi Cloud Tech - Password Changed Successfully`,
    html: emailHtml,
  });

  return { emailSent: mailRes.sent, note: mailRes.note };
}


// -----------------------------------------------------------------------------
// Google OAuth — Welcome email (first-time sign-up via Google)
// -----------------------------------------------------------------------------
export async function dispatchGoogleWelcomeEmail(member: MemberProfile): Promise<{ emailSent: boolean; note: string }> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in';
  const adminEmail = process.env.ADMIN_EMAIL || 'info@kiwicloudtech.co.in';

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 18px; margin-bottom: 24px;">
        <span style="font-size: 22px; font-weight: 800; color: #0f172a;">Kiwi <span style="color: #0284c7;">Cloud Tech</span></span>
        <p style="color: #64748b; font-size: 13px; margin: 6px 0 0 0;">Empowering High-Performance Cloud, DevOps & AI Careers</p>
      </div>

      <h2 style="color: #0f172a; margin: 0 0 12px 0; font-size: 20px;">🎉 Welcome to Kiwi Cloud Tech, ${member.name}!</h2>
      <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 20px 0;">
        You've successfully joined Kiwi Cloud Tech using your Google account. Your member profile is now active and ready to go!
      </p>

      <div style="background-color: #f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 18px; margin-bottom: 24px;">
        <h3 style="margin: 0 0 12px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #0369a1;">Your Account Details</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #e0f2fe;">
            <td style="padding: 8px 0; color: #64748b; width: 40%;">Member ID:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600; font-family: monospace;">${member.id}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0f2fe;">
            <td style="padding: 8px 0; color: #64748b;">Google Email:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${member.email}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0f2fe;">
            <td style="padding: 8px 0; color: #64748b;">Signed In Via:</td>
            <td style="padding: 8px 0; color: #0284c7; font-weight: 700;">Google OAuth</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b;">Learning Track:</td>
            <td style="padding: 8px 0; color: #0284c7; font-weight: 700;">${member.interestTrack}</td>
          </tr>
        </table>
      </div>

      <div style="background-color: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <h3 style="margin: 0 0 8px 0; font-size: 15px; color: #065f46;">💬 Have Questions? We're Here!</h3>
        <p style="color: #047857; font-size: 14px; line-height: 1.6; margin: 0 0 10px 0;">
          Reach out for cohort schedules, syllabus roadmaps, or 1-on-1 mentoring:
        </p>
        <ul style="margin: 0; padding-left: 20px; color: #065f46; font-size: 14px; line-height: 1.8;">
          <li><strong>WhatsApp:</strong> <a href="https://wa.me/918073556931" style="color: #059669;">+91 80735 56931</a></li>
          <li><strong>Email:</strong> <a href="mailto:info@kiwicloudtech.co.in" style="color: #059669;">info@kiwicloudtech.co.in</a></li>
          <li><strong>Office:</strong> Coimbatore & Pollachi, Tamil Nadu</li>
        </ul>
      </div>

      <div style="text-align: center; margin: 28px 0;">
        <a href="${siteUrl}/member" style="display: inline-block; background: linear-gradient(135deg, #0284c7, #0369a1); color: #ffffff; text-decoration: none; padding: 13px 28px; font-weight: 700; border-radius: 10px; font-size: 15px; box-shadow: 0 4px 12px rgba(2,132,199,0.25);">
          Go to Member Portal →
        </a>
      </div>

      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 12px;">
        Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi, Tamil Nadu<br/>
        © ${new Date().getFullYear()} Kiwi Cloud Tech. All rights reserved.
      </div>
    </div>
  `;

  const mailRes = await sendMailDelivery({
    to: member.email,
    subject: `🎉 Welcome to Kiwi Cloud Tech, ${member.name}! (Google Sign-In)`,
    html: emailHtml,
  });

  return { emailSent: mailRes.sent, note: mailRes.note };
}

// -----------------------------------------------------------------------------
// Google OAuth — Sign-in notification email (returning members)
// -----------------------------------------------------------------------------
export async function dispatchGoogleSignInEmail(member: MemberProfile): Promise<{ emailSent: boolean; note: string }> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in';
  const loginTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 580px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 22px; font-weight: 800; color: #0f172a;">Kiwi <span style="color: #0284c7;">Cloud Tech</span></span>
        <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Account Sign-In Notification</p>
      </div>

      <h2 style="color: #0f172a; margin: 0 0 12px 0; font-size: 20px;">🔐 New Sign-In to Your Account</h2>
      <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 20px 0;">
        Hello <strong>${member.name}</strong>, a new sign-in to your Kiwi Cloud Tech account was detected via <strong>Google</strong>.
      </p>

      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 8px 0; color: #64748b; width: 40%;">Account Email:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${member.email}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 8px 0; color: #64748b;">Sign-In Method:</td>
            <td style="padding: 8px 0; color: #0284c7; font-weight: 700;">Google OAuth</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b;">Time (IST):</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${loginTime}</td>
          </tr>
        </table>
      </div>

      <div style="background-color: #fef2f2; border: 1px solid #fee2e2; border-radius: 10px; padding: 14px 16px; margin-bottom: 24px;">
        <p style="color: #991b1b; font-size: 13px; line-height: 1.5; margin: 0;">
          <strong>Wasn't you?</strong> If you did not sign in, contact us immediately at
          <a href="mailto:info@kiwicloudtech.co.in" style="color: #dc2626;">info@kiwicloudtech.co.in</a>
          or WhatsApp <a href="https://wa.me/918073556931" style="color: #dc2626;">+91 80735 56931</a>.
        </p>
      </div>

      <div style="text-align: center; margin: 24px 0;">
        <a href="${siteUrl}/member" style="display: inline-block; background: linear-gradient(135deg, #0284c7, #0369a1); color: #ffffff; text-decoration: none; padding: 12px 28px; font-weight: 700; border-radius: 10px; font-size: 15px;">
          Go to Member Portal →
        </a>
      </div>

      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 12px;">
        Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi, Tamil Nadu<br/>
        © ${new Date().getFullYear()} Kiwi Cloud Tech. All rights reserved.
      </div>
    </div>
  `;

  const mailRes = await sendMailDelivery({
    to: member.email,
    subject: `🔐 New Sign-In Detected — Kiwi Cloud Tech`,
    html: emailHtml,
  });

  return { emailSent: mailRes.sent, note: mailRes.note };
}
