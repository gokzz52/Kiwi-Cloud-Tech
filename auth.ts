import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],
  secret: process.env.AUTH_SECRET,
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account?.provider === 'google' && profile) {
        const p = profile as { picture?: string };
        token.picture = p.picture ?? token.picture;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.picture) session.user.image = token.picture as string;
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Trust any URL on the same origin
      if (url.startsWith(baseUrl)) return url;
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      return `${baseUrl}/api/member/google-callback`;
    },
  },
  // No custom signIn page — use Auth.js default so the OAuth flow
  // isn't intercepted and sent back to /login prematurely
});
