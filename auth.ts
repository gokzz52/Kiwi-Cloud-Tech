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
        token.picture = (profile as { picture?: string }).picture ?? token.picture;
        token.googleEmail = (profile as { email?: string }).email ?? token.email;
        token.googleName = (profile as { name?: string }).name ?? token.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.picture) session.user.image = token.picture as string;
      return session;
    },
    // After Google OAuth completes, redirect to our callback route
    async redirect({ url, baseUrl }) {
      if (url.startsWith(baseUrl)) return url;
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      return baseUrl;
    },
  },
  pages: {
    signIn: '/login',
  },
});
