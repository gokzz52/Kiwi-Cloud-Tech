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
  // We only use Auth.js to handle the Google OAuth flow and retrieve the
  // profile. Actual session management stays with our custom kct_member_session
  // cookie (set by /api/member/google-callback after this completes).
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token, account, profile }) {
      // On first sign-in, embed the Google profile picture into the token
      if (account?.provider === 'google' && profile) {
        token.picture = (profile as { picture?: string }).picture ?? token.picture;
      }
      return token;
    },
    async session({ session, token }) {
      // Forward the picture through to the client-side session object
      if (token.picture) {
        session.user.image = token.picture as string;
      }
      return session;
    },
  },
  pages: {
    // After Google OAuth completes, redirect here so we can issue kct_member_session
    signIn: '/login',
  },
});
