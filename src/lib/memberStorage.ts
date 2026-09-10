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
