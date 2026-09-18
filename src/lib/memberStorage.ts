import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { MemberRecord, MemberProfile, RegisterMemberPayload } from '@/types/member';

const DATA_DIR = process.env.DATA_DIR || (process.env.VERCEL ? path.join('/tmp', 'kct-data') : path.join(process.cwd(), 'data'));
const MEMBERS_FILE = path.join(DATA_DIR, 'members.json');

async function ensureDirectoryExists() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // Directory already exists or read-only
  }
}

function toSafeProfile(record: MemberRecord): MemberProfile {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash, salt, ...safe } = record;
  return safe;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

export async function registerMember(
  payload: RegisterMemberPayload,
  ip?: string
): Promise<{ success: boolean; profile?: MemberProfile; error?: string }> {
  await ensureDirectoryExists();

  const normalizedEmail = payload.email.trim().toLowerCase();
  let existing: MemberRecord[] = [];

  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    existing = JSON.parse(content);
  } catch {
    existing = [];
  }

  // Check if member already registered
  const duplicate = existing.find((m) => m.email.toLowerCase() === normalizedEmail);
  if (duplicate) {
    return { success: false, error: 'An account with this email already exists. Please log in.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(payload.password, salt);

  const newRecord: MemberRecord = {
    id: `mem_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: payload.name.trim(),
    email: normalizedEmail,
    phone: payload.phone.trim(),
    passwordHash,
    salt,
    interestTrack: payload.interestTrack?.trim() || 'Cloud & DevOps Engineering',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
    ip,
  };

  existing.unshift(newRecord);

  try {
    await fs.writeFile(MEMBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Storage] Could not write to members file (read-only filesystem):', err);
  }

  return { success: true, profile: toSafeProfile(newRecord) };
}

export async function authenticateMember(
  email: string,
  password: string
): Promise<{ success: boolean; profile?: MemberProfile; error?: string }> {
  await ensureDirectoryExists();

  const normalizedEmail = email.trim().toLowerCase();
  let existing: MemberRecord[] = [];

  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    existing = JSON.parse(content);
  } catch {
    return { success: false, error: 'Invalid email or password.' };
  }

  const memberIndex = existing.findIndex((m) => m.email.toLowerCase() === normalizedEmail);
  if (memberIndex === -1) {
    return { success: false, error: 'Invalid email or password.' };
  }

  const member = existing[memberIndex];
  if (member.status === 'SUSPENDED') {
    return { success: false, error: 'This account has been temporarily suspended. Please contact team support.' };
  }

  const calculatedHash = hashPassword(password, member.salt);

  const hashBuffer = Buffer.from(member.passwordHash, 'hex');
  const calcBuffer = Buffer.from(calculatedHash, 'hex');

  if (hashBuffer.length !== calcBuffer.length || !crypto.timingSafeEqual(hashBuffer, calcBuffer)) {
    return { success: false, error: 'Invalid email or password.' };
  }

  // Update last login timestamp
  existing[memberIndex].lastLoginAt = new Date().toISOString();
  try {
    await fs.writeFile(MEMBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch {
    // Non-fatal if read-only
  }

  return { success: true, profile: toSafeProfile(existing[memberIndex]) };
}

export async function getMemberById(id: string): Promise<MemberProfile | null> {
  await ensureDirectoryExists();
  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    const existing: MemberRecord[] = JSON.parse(content);
    const member = existing.find((m) => m.id === id);
    return member ? toSafeProfile(member) : null;
  } catch {
    return null;
  }
}

export async function getAllMembers(): Promise<MemberProfile[]> {
  await ensureDirectoryExists();
  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    const existing: MemberRecord[] = JSON.parse(content);
    return existing.map(toSafeProfile);
  } catch {
    return [];
  }
}

export async function authenticateOrRegisterGoogleMember(
  email: string,
  name?: string,
  picture?: string,
): Promise<{ success: boolean; profile?: MemberProfile; isNew?: boolean; error?: string }> {
  await ensureDirectoryExists();
  const normalizedEmail = email.trim().toLowerCase();

  let existing: MemberRecord[] = [];
  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    existing = JSON.parse(content);
  } catch {
    existing = [];
  }

  const existingIndex = existing.findIndex((m) => m.email.toLowerCase() === normalizedEmail);

  if (existingIndex !== -1) {
    const member = existing[existingIndex];
    if (member.status === 'SUSPENDED') {
      return { success: false, error: 'This account has been suspended. Please contact support.' };
    }
    existing[existingIndex].lastLoginAt = new Date().toISOString();
    // Refresh picture on every Google login so it stays current
    if (picture) existing[existingIndex].picture = picture;
    try {
      await fs.writeFile(MEMBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
    } catch {
      // Non-fatal
    }
    return { success: true, profile: toSafeProfile(member), isNew: false };
  }

  // Create new member record through Google Auth
  const displayName = name?.trim() || normalizedEmail.split('@')[0];
  const salt = crypto.randomBytes(16).toString('hex');
  const randomPassword = crypto.randomBytes(24).toString('hex');
  const passwordHash = hashPassword(randomPassword, salt);

  const newRecord: MemberRecord = {
    id: `mem_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: displayName,
    email: normalizedEmail,
    phone: '',
    passwordHash,
    salt,
    interestTrack: 'Cloud & DevOps Engineering (AWS / Azure / Kubernetes)',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
    picture: picture ?? undefined,
    authProvider: 'google',
  };

  existing.unshift(newRecord);
  try {
    await fs.writeFile(MEMBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Storage] Could not write to members file:', err);
  }

  return { success: true, profile: toSafeProfile(newRecord), isNew: true };
}

// -----------------------------------------------------------------------------
// OTP Management & Password Reset
// -----------------------------------------------------------------------------

const OTPS_FILE = path.join(DATA_DIR, 'password_reset_otps.json');

interface OtpRecord {
  email: string;
  otp: string;
  expiresAt: number;
  attempts: number;
  createdAt: string;
  verified?: boolean;
  resetToken?: string;
  resetTokenExpiresAt?: number;
}

async function getStoredOtps(): Promise<OtpRecord[]> {
  await ensureDirectoryExists();
  try {
    const content = await fs.readFile(OTPS_FILE, 'utf-8');
    const records: OtpRecord[] = JSON.parse(content);
    return records.filter((r) => Date.now() < r.expiresAt || (r.resetTokenExpiresAt && Date.now() < r.resetTokenExpiresAt));
  } catch {
    return [];
  }
}

async function saveStoredOtps(records: OtpRecord[]): Promise<void> {
  await ensureDirectoryExists();
  try {
    await fs.writeFile(OTPS_FILE, JSON.stringify(records, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Storage] Could not write to OTP file:', err);
  }
}

export async function findMemberByEmail(email: string): Promise<MemberRecord | null> {
  await ensureDirectoryExists();
  const normalized = email.trim().toLowerCase();
  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    const existing: MemberRecord[] = JSON.parse(content);
    return existing.find((m) => m.email.toLowerCase() === normalized) || null;
  } catch {
    return null;
  }
}

export async function generateAndStorePasswordResetOtp(email: string): Promise<{
  success: boolean;
  otp?: string;
  memberName?: string;
  error?: string;
}> {
  const member = await findMemberByEmail(email);
  if (!member) {
    return { success: false, error: 'No account registered with this email address.' };
  }

  if (member.status === 'SUSPENDED') {
    return { success: false, error: 'This account has been suspended. Please contact support.' };
  }

  // Generate a secure 6-digit numeric OTP
  const otpNumber = crypto.randomInt(100000, 1000000);
  const otp = otpNumber.toString();
  const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
  const normalizedEmail = email.trim().toLowerCase();

  const record: OtpRecord = {
    email: normalizedEmail,
    otp,
    expiresAt,
    attempts: 0,
    createdAt: new Date().toISOString(),
  };

  const otps = await getStoredOtps();
  const filtered = otps.filter((item) => item.email.toLowerCase() !== normalizedEmail);
  filtered.unshift(record);
  await saveStoredOtps(filtered);

  return { success: true, otp, memberName: member.name };
}

export async function verifyOtpCodeOnly(
  email: string,
  otp: string
): Promise<{ success: boolean; resetToken?: string; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const otps = await getStoredOtps();
  const recordIndex = otps.findIndex((r) => r.email.toLowerCase() === normalizedEmail);

  if (recordIndex === -1) {
    return { success: false, error: 'No active verification code found for this email. Please request a new code.' };
  }

  const record = otps[recordIndex];

  if (Date.now() > record.expiresAt) {
    otps.splice(recordIndex, 1);
    await saveStoredOtps(otps);
    return { success: false, error: 'Verification code has expired (valid for 10 minutes). Please request a new OTP.' };
  }

  if (record.attempts >= 5) {
    otps.splice(recordIndex, 1);
    await saveStoredOtps(otps);
    return { success: false, error: 'Too many incorrect attempts. Please request a new verification code.' };
  }

  if (record.otp !== otp.trim()) {
    record.attempts += 1;
    otps[recordIndex] = record;
    await saveStoredOtps(otps);
    return { success: false, error: 'Invalid verification code. Please check your Gmail and try again.' };
  }

  // OTP is verified! Generate a secure resetToken valid for 15 minutes
  const resetToken = crypto.randomBytes(32).toString('hex');
  record.verified = true;
  record.resetToken = resetToken;
  record.resetTokenExpiresAt = Date.now() + 15 * 60 * 1000;
  otps[recordIndex] = record;
  await saveStoredOtps(otps);

  return { success: true, resetToken };
}

export async function resetPasswordWithToken(
  email: string,
  resetToken: string,
  newPassword: string
): Promise<{ success: boolean; memberName?: string; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!newPassword || newPassword.length < 6) {
    return { success: false, error: 'New password must be at least 6 characters long.' };
  }

  const otps = await getStoredOtps();
  const recordIndex = otps.findIndex((r) => r.email.toLowerCase() === normalizedEmail);

  if (recordIndex === -1) {
    return { success: false, error: 'Verification session expired. Please request a new OTP.' };
  }

  const record = otps[recordIndex];

  if (
    !record.verified ||
    !record.resetToken ||
    record.resetToken !== resetToken.trim() ||
    (record.resetTokenExpiresAt && Date.now() > record.resetTokenExpiresAt)
  ) {
    return { success: false, error: 'Invalid or expired session. Please verify OTP again.' };
  }

  // Update password in members.json
  await ensureDirectoryExists();
  let existing: MemberRecord[] = [];
  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    existing = JSON.parse(content);
  } catch {
    return { success: false, error: 'Member database unavailable.' };
  }

  const memberIndex = existing.findIndex((m) => m.email.toLowerCase() === normalizedEmail);
  if (memberIndex === -1) {
    return { success: false, error: 'Member account not found.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(newPassword, salt);

  existing[memberIndex].salt = salt;
  existing[memberIndex].passwordHash = passwordHash;

  try {
    await fs.writeFile(MEMBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Storage] Error saving updated password:', err);
    return { success: false, error: 'Failed to save new password. Please try again.' };
  }

  // Remove the OTP/token record
  otps.splice(recordIndex, 1);
  await saveStoredOtps(otps);

  return { success: true, memberName: existing[memberIndex].name };
}

export async function verifyAndResetMemberPassword(
  email: string,
  otp: string,
  newPassword: string
): Promise<{ success: boolean; memberName?: string; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!newPassword || newPassword.length < 6) {
    return { success: false, error: 'New password must be at least 6 characters long.' };
  }

  const otps = await getStoredOtps();
  const recordIndex = otps.findIndex((r) => r.email.toLowerCase() === normalizedEmail);

  if (recordIndex === -1) {
    return { success: false, error: 'No active verification code found for this email. Please request a new code.' };
  }

  const record = otps[recordIndex];

  if (Date.now() > record.expiresAt) {
    otps.splice(recordIndex, 1);
    await saveStoredOtps(otps);
    return { success: false, error: 'Verification code has expired (valid for 10 minutes). Please request a new OTP.' };
  }

  if (record.attempts >= 5) {
    otps.splice(recordIndex, 1);
    await saveStoredOtps(otps);
    return { success: false, error: 'Too many incorrect attempts. Please request a new verification code.' };
  }

  if (record.otp !== otp.trim()) {
    record.attempts += 1;
    otps[recordIndex] = record;
    await saveStoredOtps(otps);
    return { success: false, error: 'Invalid verification code. Please check your Gmail and try again.' };
  }

  // OTP verified! Update password in members.json
  await ensureDirectoryExists();
  let existing: MemberRecord[] = [];
  try {
    const content = await fs.readFile(MEMBERS_FILE, 'utf-8');
    existing = JSON.parse(content);
  } catch {
    return { success: false, error: 'Member database unavailable.' };
  }

  const memberIndex = existing.findIndex((m) => m.email.toLowerCase() === normalizedEmail);
  if (memberIndex === -1) {
    return { success: false, error: 'Member account not found.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(newPassword, salt);

  existing[memberIndex].salt = salt;
  existing[memberIndex].passwordHash = passwordHash;

  try {
    await fs.writeFile(MEMBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Storage] Error saving updated password:', err);
    return { success: false, error: 'Failed to save new password. Please try again.' };
  }

  // Invalidate the OTP
  otps.splice(recordIndex, 1);
  await saveStoredOtps(otps);

  return { success: true, memberName: existing[memberIndex].name };
}
