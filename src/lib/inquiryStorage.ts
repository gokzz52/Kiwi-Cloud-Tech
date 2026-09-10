import fs from 'fs/promises';
import path from 'path';
import { InquiryPayload, InquiryRecord, SubscriberRecord } from '@/types/inquiry';

const DATA_DIR = process.env.DATA_DIR || (process.env.VERCEL ? path.join('/tmp', 'kct-data') : path.join(process.cwd(), 'data'));
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');

async function ensureDirectoryExists() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // Directory already exists or read-only
  }
}

export async function saveInquiry(payload: InquiryPayload, ip?: string): Promise<InquiryRecord> {
  await ensureDirectoryExists();

  const record: InquiryRecord = {
    ...payload,
    id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    ip,
    status: 'NEW',
  };

  let existing: InquiryRecord[] = [];
  try {
    const content = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    existing = JSON.parse(content);
  } catch {
    existing = [];
  }

  existing.unshift(record);

  // Keep most recent 500 inquiries
  if (existing.length > 500) {
    existing = existing.slice(0, 500);
  }

  try {
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Storage] Could not write to inquiries file (read-only filesystem):', err);
  }

  return record;
}

export async function saveSubscriber(email: string): Promise<SubscriberRecord> {
  await ensureDirectoryExists();

  const normalizedEmail = email.trim().toLowerCase();
  let existing: SubscriberRecord[] = [];

  try {
    const content = await fs.readFile(SUBSCRIBERS_FILE, 'utf-8');
    existing = JSON.parse(content);
  } catch {
    existing = [];
  }

  const found = existing.find((s) => s.email.toLowerCase() === normalizedEmail);
  if (found) {
    return found;
  }

  const record: SubscriberRecord = {
    id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    email: normalizedEmail,
    subscribedAt: new Date().toISOString(),
  };

  existing.unshift(record);
  try {
    await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Storage] Could not write to subscribers file (read-only filesystem):', err);
  }
  return record;
}

export async function getInquiries(): Promise<InquiryRecord[]> {
  await ensureDirectoryExists();
  try {
    const content = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    return JSON.parse(content);
  } catch {
    return [];
  }
}

export async function getSubscribers(): Promise<SubscriberRecord[]> {
  await ensureDirectoryExists();
  try {
    const content = await fs.readFile(SUBSCRIBERS_FILE, 'utf-8');
    return JSON.parse(content);
  } catch {
    return [];
  }
}

export async function updateInquiryStatus(
  id: string,
  status: 'NEW' | 'CONTACTED' | 'ENROLLED' | 'ARCHIVED',
  notes?: string
): Promise<InquiryRecord | null> {
  await ensureDirectoryExists();
  try {
    const content = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const existing: InquiryRecord[] = JSON.parse(content);
    const index = existing.findIndex((i) => i.id === id);
    if (index === -1) return null;

    existing[index] = {
      ...existing[index],
      status,
      notes: notes !== undefined ? notes : existing[index].notes,
    };

    try {
      await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[Storage] Could not write updated inquiry (read-only filesystem):', err);
    }
    return existing[index];
  } catch {
    return null;
  }
}


