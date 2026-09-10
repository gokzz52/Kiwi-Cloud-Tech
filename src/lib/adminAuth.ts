import crypto from 'crypto';
import { NextRequest } from 'next/server';

export const KCT_ADMIN_COOKIE = 'kct_admin_session';

const SESSION_SECRET = process.env.SESSION_SECRET || 'kiwi-cloud-tech-ops-secure-salt-2026';
const ADMIN_USERNAME = (process.env.ADMIN_USERNAME || 'vinothravi2819@gmail.com').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'kiwicloud2026';

/**
 * Validate admin username and password against configured environment credentials
 */
export function validateAdminCredentials(username?: string, password?: string): boolean {
  if (!username || !password) return false;
  return username.trim().toLowerCase() === ADMIN_USERNAME && password.trim() === ADMIN_PASSWORD;
}

/**
 * Creates a signed, tamper-proof session token valid for 7 days
 */
export function generateAdminSessionToken(): string {
  const timestamp = Date.now().toString();
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`kct-admin:${timestamp}`)
    .digest('hex');
  return `${timestamp}.${signature}`;
}

/**
 * Verifies if the session token is structurally valid, untampered, and unexpired
 */
export function verifyAdminSessionToken(token?: string | null): boolean {
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [timestampStr, signature] = parts;
  const timestamp = parseInt(timestampStr, 10);

  if (isNaN(timestamp)) return false;

  // Expire after 7 days
  const maxAgeMs = 7 * 24 * 60 * 60 * 1000;
  if (Date.now() - timestamp > maxAgeMs) {
    return false;
  }

  const expectedSignature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`kct-admin:${timestampStr}`)
    .digest('hex');

  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
}

/**
 * Checks if incoming NextRequest has a valid admin session cookie
 */
export function isAdminAuthenticated(req: NextRequest): boolean {
  const cookieToken = req.cookies.get(KCT_ADMIN_COOKIE)?.value;
  return verifyAdminSessionToken(cookieToken);
}
