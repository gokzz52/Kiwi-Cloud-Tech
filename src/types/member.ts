export interface MemberRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  salt: string;
  interestTrack: string;
  status: 'ACTIVE' | 'SUSPENDED';
  createdAt: string;
  lastLoginAt?: string;
  ip?: string;
  picture?: string;       // Google profile picture URL (OAuth members)
  authProvider?: 'email' | 'google'; // how the account was created
}

export type MemberProfile = Omit<MemberRecord, 'passwordHash' | 'salt'>;

export interface RegisterMemberPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  interestTrack?: string;
}

export interface LoginMemberPayload {
  email: string;
  password: string;
}
