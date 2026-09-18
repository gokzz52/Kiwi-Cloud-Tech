'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Award, 
  LogOut, 
  ExternalLink, 
  Sparkles, 
  MessageSquare, 
  PhoneCall, 
  FileText, 
  BookOpen, 
  ArrowRight, 
  Share2, 
  HelpCircle,
  Clock,
  Compass,
  CheckCircle2
} from 'lucide-react';
import { MemberProfile } from '@/types/member';

export default function MemberPortalPage() {
  const router = useRouter();
  const [member, setMember] = useState<MemberProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    async function loadMemberSession() {
      try {
        const res = await fetch('/api/member/me');
        if (!res.ok) {
          router.push('/login');
          return;
        }
        const data = await res.json();
        if (data.authenticated && data.member) {
          setMember(data.member);
        } else {
          router.push('/login');
        }
      } catch {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    }

    loadMemberSession();
  }, [router]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      // Clear our custom kct_member_session cookie
      await fetch('/api/member/logout', { method: 'POST' });
      // Also clear the Auth.js Google session cookie so the Google
      // session doesn't auto-redirect back on the login page
      await fetch('/api/auth/signout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          csrfToken: await fetch('/api/auth/csrf')
            .then((r) => r.json())
            .then((d) => d.csrfToken ?? ''),
          callbackUrl: '/login',
          json: 'true',
        }),
      });
    } catch {
      // Non-fatal — still redirect
    }
    window.location.href = '/login?signedout=1';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-slate-400">Loading your Member Portal...</p>
      </div>
    );
  }

  if (!member) return null;

  const joinDate = member.createdAt
    ? new Date(member.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Recent';

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex h-8 w-auto items-center justify-center transition-transform group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Kiwi Cloud Tech"
                width={40}
                height={28}
                className="h-7 w-auto object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="text-base font-extrabold text-white">Kiwi </span>
              <span className="text-base font-medium text-sky-400">Cloud Tech</span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
            >
              <span>Main Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 hover:text-white transition-all cursor-pointer disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{loggingOut ? 'Signing out...' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Welcome Hero Card */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-sky-950/30 to-slate-900 p-6 sm:p-10 shadow-2xl">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* Google profile picture */}
              {member.picture ? (
                <Image
                  src={member.picture}
                  alt={member.name}
                  width={64}
                  height={64}
                  className="rounded-full ring-4 ring-sky-500/30 shrink-0 shadow-xl"
                />
              ) : (
                <div className="w-16 h-16 rounded-full ring-4 ring-sky-500/30 shrink-0 shadow-xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center text-white text-2xl font-extrabold select-none">
                  {member.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Verified Member Account</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Welcome back, {member.name}!
                </h1>
                <p className="text-sm text-slate-400 max-w-2xl">
                  Your portal for curriculum tracks, project roadmaps, mentorship booking, and 24/7 student advisory support.
                </p>
              </div>
            </div>

            <div className="shrink-0 flex flex-wrap gap-2">
              <Link
                href="/#programs"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:from-sky-600 hover:to-sky-800 transition-all hover:scale-[1.02]"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Live Cohorts</span>
              </Link>
            </div>
          </div>

          {/* Member Meta Grid */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-slate-500 uppercase tracking-wider font-semibold text-[10px]">Member ID</span>
              <p className="font-mono text-slate-200 font-bold truncate">{member.id}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 uppercase tracking-wider font-semibold text-[10px]">Email Address</span>
              <p className="text-slate-200 font-semibold truncate">{member.email}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 uppercase tracking-wider font-semibold text-[10px]">Phone / WhatsApp</span>
              <p className="text-slate-200 font-semibold truncate">{member.phone}</p>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 uppercase tracking-wider font-semibold text-[10px]">Joined Date</span>
              <p className="text-slate-200 font-semibold">{joinDate}</p>
            </div>
          </div>
        </div>

        {/* Highlight Banner: Have Queries? Contact Team */}
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-emerald-950/20 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 text-emerald-300 px-3 py-1 text-xs font-bold">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Need Assistance or Have Queries?</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Our Student Advisory & Technical Team Is Here For You
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you have questions about upcoming cohort schedules, syllabus roadmaps, fees, job placement support, or wish to schedule a 1-on-1 counseling session, reach out directly:
              </p>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
              <a
                href="https://wa.me/918073556931?text=Hi%20Kiwi%20Cloud%20Tech%2C%20I%20am%20a%20registered%20member%20and%20have%20queries%20regarding%20the%20training%20program."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="tel:+918073556931"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-300 hover:bg-emerald-500/20 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call +91 80735 56931</span>
              </a>

              <a
                href="mailto:info@kiwicloudtech.co.in?subject=Member%20Query%20-%20Kiwi%20Cloud%20Tech"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-xs sm:text-sm font-bold text-slate-200 hover:bg-slate-700 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dashboard Grid: Track Status & Resources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Registered Track */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">Your Chosen Track</span>
              <h3 className="text-lg font-bold text-white mt-1">{member.interestTrack}</h3>
              <p className="text-xs text-slate-400 mt-1">
                Full-stack hands-on projects, enterprise deployment scenarios, and architecture labs.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>Weekend & Weekday Cohorts</span>
              </span>
              <Link href="/#programs" className="text-sky-400 hover:underline font-semibold">
                View Syllabus →
              </Link>
            </div>
          </div>

          {/* Card 2: Curriculum & Study Material */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">Platform Documentation</span>
              <h3 className="text-lg font-bold text-white mt-1">Executive Curriculum PDF</h3>
              <p className="text-xs text-slate-400 mt-1">
                Download the official 4-page Kiwi Cloud Tech curriculum, tools breakdown, and career paths.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80">
              <a
                href="/KiwiCloudTech_Project_Documentation.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:underline"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Download Executive PDF (Free)</span>
              </a>
            </div>
          </div>

          {/* Card 3: Referral Bonus */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Refer & Earn</span>
              <h3 className="text-lg font-bold text-white mt-1">Earn ₹5,000 per Referral</h3>
              <p className="text-xs text-slate-400 mt-1">
                Refer your friends or colleagues to any of our bootcamps and receive a guaranteed reward upon enrollment.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80">
              <Link
                href="/#referrals"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:underline"
              >
                <span>Open Referral Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Next Steps Card */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>Recommended Next Steps for New Members</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
              <div className="font-bold text-sky-300">1. Confirm Cohort Schedule</div>
              <p className="text-slate-400">
                Connect with our team on WhatsApp to pick between upcoming weekday evening or weekend morning batches.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
              <div className="font-bold text-cyan-300">2. Pre-Requisite Setup</div>
              <p className="text-slate-400">
                Ensure you have Docker, Git, and VS Code ready on your local workstation before the first hands-on lab.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
              <div className="font-bold text-emerald-300">3. 1-on-1 Career Roadmap</div>
              <p className="text-slate-400">
                Schedule a 20-minute tailored alignment call with a senior cloud architect to review your resume goals.
              </p>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi, Tamil Nadu •{' '}
        <a href="mailto:info@kiwicloudtech.co.in" className="text-sky-400 hover:underline">
          info@kiwicloudtech.co.in
        </a>
      </footer>
    </div>
  );
}
