export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  type?: string;
  program?: string;
  experience?: string;
  subject?: string;
  message?: string;
  sourcePage?: string;
  honeypot?: string; // Anti-spam hidden field
}

export interface InquiryRecord extends InquiryPayload {
  id: string;
  createdAt: string;
  ip?: string;
  status?: 'NEW' | 'CONTACTED' | 'ENROLLED' | 'ARCHIVED';
  notes?: string;
}

export interface NewsletterPayload {
  email: string;
  source?: string;
}

export interface SubscriberRecord {
  id: string;
  email: string;
  subscribedAt: string;
}
