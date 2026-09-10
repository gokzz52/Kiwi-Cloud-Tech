'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, X } from 'lucide-react';

export default function NotificationBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside aria-label="Cohort announcements" className="relative z-50 bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 text-white text-xs py-2 px-4 border-b border-sky-800/40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center flex-wrap">
          <span className="inline-flex items-center gap-1 bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full text-[11px] font-semibold border border-sky-400/30">
            <Sparkles className="w-3 h-3 text-sky-400 animate-pulse" /> Next Cohort Alert
          </span>
          <span className="text-slate-200">
            Admissions open for <strong className="text-sky-300 font-semibold">Cloud DevOps & Generative AI</strong> live cohorts. Guaranteed Referral Network Access included.
          </span>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1 font-semibold text-sky-400 hover:text-sky-300 underline underline-offset-4 ml-1 transition"
          >
            Claim 20% Scholarship <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-white p-1 rounded transition"
          aria-label="Close announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
