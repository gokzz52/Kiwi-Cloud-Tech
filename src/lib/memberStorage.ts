import crypto from 'crypto';
import { MemberRecord, MemberProfile, RegisterMemberPayload } from '@/types/member';
import { listGet, listSet } from '@/lib/kvStore';

const MEMBERS_KEY = 'members';
const OTPS_KEY = 'password_reset_otps';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function toSafeProfile(record: MemberRecord): MemberProfile {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash, salt, ...safe } = record;
  return safe;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

async function getMembers(): Promise<MemberRecord[]> {
  return listGet<MemberRecord>(MEMBERS_KEY);
}

async function saveMembers(records: MemberRecord[]): Promise<void> {
  await listSet<MemberRecord>(MEMBERS_KEY, records);
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function registerMember(
  payload: RegisterMemberPayload,
  ip?: string
): Promise<{ success: boolean; profile?: MemberProfile; error?: string }> {
  const normalizedEmail = payload.email.trim().toLowerCase();
  const existing = await getMembers();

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
    authProvider: 'email',
  };

  await saveMembers([newRecord, ...existing]);
  return { success: true, profile: toSafeProfile(newRecord) };
}

export async function authenticateMember(
  email: string,
  password: string
): Promise<{ success: boolean; profile?: MemberProfile; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await getMembers();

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

  existing[memberIndex].lastLoginAt = new Date().toISOString();
  await saveMembers(existing);

  return { success: true, profile: toSafeProfile(existing[memberIndex]) };
}

export async function getMemberById(id: string): Promise<MemberProfile | null> {
  const existing = await getMembers();
  const member = existing.find((m) => m.id === id);
  return member ? toSafeProfile(member) : null;
}

export async function getAllMembers(): Promise<MemberProfile[]> {
  const existing = await getMembers();
  return existing.map(toSafeProfile);
}

export async function authenticateOrRegisterGoogleMember(
  email: string,
  name?: string,
  picture?: string,
): Promise<{ success: boolean; profile?: MemberProfile; isNew?: boolean; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await getMembers();

  const existingIndex = existing.findIndex((m) => m.email.toLowerCase() === normalizedEmail);

  if (existingIndex !== -1) {
    const member = existing[existingIndex];
    if (member.status === 'SUSPENDED') {
      return { success: false, error: 'This account has been suspended. Please contact support.' };
    }
    existing[existingIndex].lastLoginAt = new Date().toISOString();
    if (picture) existing[existingIndex].picture = picture;
    await saveMembers(existing);
    return { success: true, profile: toSafeProfile(existing[existingIndex]), isNew: false };
  }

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

  await saveMembers([newRecord, ...existing]);
  return { success: true, profile: toSafeProfile(newRecord), isNew: true };
}

export async function findMemberByEmail(email: string): Promise<MemberRecord | null> {
  const normalized = email.trim().toLowerCase();
  const existing = await getMembers();
  return existing.find((m) => m.email.toLowerCase() === normalized) || null;
}

// ─── OTP / Password Reset ─────────────────────────────────────────────────────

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
  const records = await listGet<OtpRecord>(OTPS_KEY);
  return records.filter(
    (r) => Date.now() < r.expiresAt || (r.resetTokenExpiresAt && Date.now() < r.resetTokenExpiresAt)
  );
}

async function saveStoredOtps(records: OtpRecord[]): Promise<void> {
  await listSet<OtpRecord>(OTPS_KEY, records);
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

  const otpNumber = crypto.randomInt(100000, 1000000);
  const otp = otpNumber.toString();
  const expiresAt = Date.now() + 10 * 60 * 1000;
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
  await saveStoredOtps([record, ...filtered]);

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

  const existing = await getMembers();
  const memberIndex = existing.findIndex((m) => m.email.toLowerCase() === normalizedEmail);
  if (memberIndex === -1) {
    return { success: false, error: 'Member account not found.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(newPassword, salt);
  existing[memberIndex].salt = salt;
  existing[memberIndex].passwordHash = passwordHash;
  await saveMembers(existing);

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

  const existing = await getMembers();
  const memberIndex = existing.findIndex((m) => m.email.toLowerCase() === normalizedEmail);
  if (memberIndex === -1) {
    return { success: false, error: 'Member account not found.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(newPassword, salt);
  existing[memberIndex].salt = salt;
  existing[memberIndex].passwordHash = passwordHash;
  await saveMembers(existing);

  otps.splice(recordIndex, 1);
  await saveStoredOtps(otps);

  return { success: true, memberName: existing[memberIndex].name };
}
