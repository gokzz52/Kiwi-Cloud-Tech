import crypto from 'crypto';
import { NextRequest } from 'next/server';

export const KCT_MEMBER_COOKIE = 'kct_member_session';

const SESSION_SECRET = process.env.SESSION_SECRET || 'kiwi-cloud-tech-ops-secure-salt-2026';

/**
 * Creates a signed session token for a member valid for 30 days
 */
export function generateMemberSessionToken(memberId: string): string {
  const timestamp = Date.now().toString();
  const payload = `kct-member:${memberId}:${timestamp}`;
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('hex');
  return `${memberId}.${timestamp}.${signature}`;
}

/**
 * Verifies if member session token is valid and unexpired
 */
export function verifyMemberSessionToken(token?: string | null): { valid: boolean; memberId?: string } {
  if (!token) return { valid: false };

  const parts = token.split('.');
  if (parts.length !== 3) return { valid: false };

  const [memberId, timestampStr, signature] = parts;
  const timestamp = parseInt(timestampStr, 10);

  if (!memberId || isNaN(timestamp)) return { valid: false };

  // Expire after 30 days
  const maxAgeMs = 30 * 24 * 60 * 60 * 1000;
  if (Date.now() - timestamp > maxAgeMs) {
    return { valid: false };
  }

  const payload = `kct-member:${memberId}:${timestampStr}`;
  const expectedSignature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('hex');

  const sigBuffer = Buffer.from(signature, 'hex');
  const expectedBuffer = Buffer.from(expectedSignature, 'hex');

  if (sigBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(sigBuffer, expectedBuffer)) {
    return { valid: false };
  }

  return { valid: true, memberId };
}

/**
 * Checks if incoming NextRequest has a valid member session cookie and returns memberId
 */
export function getAuthenticatedMemberId(req: NextRequest): string | null {
  const cookieToken = req.cookies.get(KCT_MEMBER_COOKIE)?.value;
  const { valid, memberId } = verifyMemberSessionToken(cookieToken);
  return valid && memberId ? memberId : null;
}
