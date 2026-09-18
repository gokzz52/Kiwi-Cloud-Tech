import { InquiryPayload, InquiryRecord, SubscriberRecord } from '@/types/inquiry';
import { listGet, listSet } from '@/lib/kvStore';

const INQUIRIES_KEY = 'inquiries';
const SUBSCRIBERS_KEY = 'subscribers';

export async function saveInquiry(payload: InquiryPayload, ip?: string): Promise<InquiryRecord> {
  const record: InquiryRecord = {
    ...payload,
    id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    ip,
    status: 'NEW',
  };

  let existing = await listGet<InquiryRecord>(INQUIRIES_KEY);
  existing = [record, ...existing].slice(0, 500); // keep latest 500
  await listSet<InquiryRecord>(INQUIRIES_KEY, existing);
  return record;
}

export async function saveSubscriber(email: string): Promise<SubscriberRecord> {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await listGet<SubscriberRecord>(SUBSCRIBERS_KEY);

  const found = existing.find((s) => s.email.toLowerCase() === normalizedEmail);
  if (found) return found;

  const record: SubscriberRecord = {
    id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    email: normalizedEmail,
    subscribedAt: new Date().toISOString(),
  };

  await listSet<SubscriberRecord>(SUBSCRIBERS_KEY, [record, ...existing]);
  return record;
}

export async function getInquiries(): Promise<InquiryRecord[]> {
  return listGet<InquiryRecord>(INQUIRIES_KEY);
}

export async function getSubscribers(): Promise<SubscriberRecord[]> {
  return listGet<SubscriberRecord>(SUBSCRIBERS_KEY);
}

export async function updateInquiryStatus(
  id: string,
  status: 'NEW' | 'CONTACTED' | 'ENROLLED' | 'ARCHIVED',
  notes?: string
): Promise<InquiryRecord | null> {
  const existing = await listGet<InquiryRecord>(INQUIRIES_KEY);
  const index = existing.findIndex((i) => i.id === id);
  if (index === -1) return null;

  existing[index] = {
    ...existing[index],
    status,
    notes: notes !== undefined ? notes : existing[index].notes,
  };

  await listSet<InquiryRecord>(INQUIRIES_KEY, existing);
  return existing[index];
}
