'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Target, 
  ShieldCheck, 
  Users, 
  ArrowRight,
  Mail,
  Phone
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import { ACADEMIC_PARTNERS } from '@/data/mockData';

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          pill="About Kiwi Cloud Tech"
          title="Bridging High-Demand Tech Capability with"
          highlight="Direct Career Pathways"
          description="Kiwi Cloud Tech Pvt Ltd was founded by software architects and engineering leaders frustrated by the gap between traditional college education and modern production requirements."
        />

        {/* Brand Mission Visual */}
        <div 
          data-reveal="up"
          data-reveal-delay="50"
          className="mt-14 rounded-3xl bg-slate-950 p-8 sm:p-14 text-white shadow-xl relative overflow-hidden"
        >
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">Our Core Thesis</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              &ldquo;Learning tech is only half the battle. Getting your skills in front of the right engineering manager is the other half.&rdquo;
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every month, thousands of qualified engineers are filtered out by automated ATS scanners. Meanwhile, tech companies struggle to find engineers who understand actual containerization, CI/CD, and scalable web frameworks. Kiwi Cloud Tech solves both sides: we train you on real systems and connect you directly to verified employee referrers.
            </p>
          </div>
        </div>

        {/* 3 Core Values */}
        <div 
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          data-reveal-group
          data-reveal-stagger="80"
        >
          
          <div data-reveal="up" className="p-8 rounded-3xl border border-slate-200 bg-white shadow-xs h-full">
            <div className="h-12 w-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100 mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-950">Production Grounded</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
              We do not teach syntax in isolation. Every learner builds containerized applications, manages infrastructure state via code, and tests under real latency loads.
            </p>
          </div>

          <div data-reveal="up" className="p-8 rounded-3xl border border-slate-200 bg-white shadow-xs h-full">
            <div className="h-12 w-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100 mb-5">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-950">The Referral Bridge</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
              We leverage an extensive network of verified internal alumni and senior engineers across tech companies to submit direct employee referrals on our graduates&apos; behalf.
            </p>
          </div>

          <div data-reveal="up" className="p-8 rounded-3xl border border-slate-200 bg-white shadow-xs h-full">
            <div className="h-12 w-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100 mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-950">Zero False Promises</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
              We believe in measurable progress. Our assessments are honest, our mock interviews mirror top tech rounds, and our credentials are cryptographically verifiable.
            </p>
          </div>

        </div>

        {/* Academic & University Collaborations */}
        <div 
          data-reveal="up"
          data-reveal-delay="60"
          className="mt-20 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm"
        >
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Institutional Ties</span>
            <h3 className="text-2xl font-bold text-slate-950 mt-1">Academic & University Collaborations</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              We partner with prominent engineering institutions across Tamil Nadu, Karnataka, and Telangana to run live cloud labs and project incubation hubs.
            </p>
          </div>

          <div 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
            data-reveal-group
            data-reveal-stagger="45"
          >
            {ACADEMIC_PARTNERS.map((p) => (
              <div key={p.name} data-reveal="up" className="h-20 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center p-3 text-center font-bold text-xs text-slate-800">
                {p.logoText}
              </div>
            ))}
          </div>
        </div>

        {/* Regional Operations & Delivery Centers */}
        <div 
          data-reveal="up"
          data-reveal-delay="70"
          className="mt-16 rounded-3xl bg-slate-900 text-white p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Headquarters & Labs</span>
            <h3 className="text-2xl sm:text-3xl font-bold">Coimbatore & Pollachi, Tamil Nadu</h3>

            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Delivering hands-on mentor cohorts, campus cloud labs, and enterprise consulting solutions across South India and worldwide remote programs.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/918073556931"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp: +91 80735 56931</span>
            </a>
            <a
              href="mailto:info@kiwicloudtech.co.in"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>info@kiwicloudtech.co.in</span>
            </a>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 hover:bg-sky-700 px-8 py-4 text-xs font-bold text-white shadow-sm transition"
          >
            <span>Partner With Kiwi Cloud Tech</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
