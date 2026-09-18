import { handlers } from '../../../../../auth';

// Expose GET and POST handlers for all Auth.js routes:
//   /api/auth/signin, /api/auth/callback/google, /api/auth/signout, etc.
export const { GET, POST } = handlers;
