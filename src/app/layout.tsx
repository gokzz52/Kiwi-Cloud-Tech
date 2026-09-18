import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingAdvisor from '@/components/shared/FloatingAdvisor';
import MobileBottomNav from '@/components/shared/MobileBottomNav';
import ScrollProgressBar from '@/components/shared/ScrollProgressBar';
import TouchRipple from '@/components/shared/TouchRipple';
import ScrollRevealManager from '@/components/shared/ScrollRevealManager';
import SessionProvider from '@/components/providers/SessionProvider';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://careers.kiwicloudtech.co.in'),
  alternates: {
    canonical: '/',
  },
  title: 'Kiwi Cloud Tech | AI-Powered Tech Bootcamps, Cloud Consulting & Referral Marketplace',
  description: 'Master Cloud DevOps, Full Stack Engineering, and Generative AI through mentor-led live cohorts, real enterprise capstones, and direct employee referrals to top tech companies.',
  keywords: [
    'Kiwi Cloud Tech',
    'Cloud DevOps Training',
    'Next.js Full Stack Engineering',
    'Generative AI Bootcamp',
    'Tech Employee Referrals',
    'Referral Marketplace',
    'Cloud Consulting',
    'Hire Vetted Tech Talent'
  ],
  authors: [{ name: 'Kiwi Cloud Tech Pvt Ltd' }],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/logo-icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/logo-icon.png' },
    ],
  },
  openGraph: {
    title: 'Kiwi Cloud Tech | Learn • Innovate • Succeed',
    description: 'Practical technology training, enterprise consulting, and employee referral marketplace under one connected ecosystem.',
    url: 'https://careers.kiwicloudtech.co.in',
    siteName: 'Kiwi Cloud Tech',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.variable} font-sans scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-sky-500/20 selection:text-sky-900 antialiased">
        <ScrollProgressBar />
        <TouchRipple />
        <ScrollRevealManager />
        <SessionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingAdvisor />
          <MobileBottomNav />
        </SessionProvider>
      </body>
    </html>
  );
}
