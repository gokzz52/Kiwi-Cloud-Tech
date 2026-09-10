'use client';

import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, 
  MessageCircle, 
  Sparkles, 
  GraduationCap
} from 'lucide-react';

export default function MobileActionDock() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show dock only after scrolling down past initial hero threshold (140px)
      if (window.scrollY > 140) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      aria-label="Mobile quick action navigation"
      className={`fixed bottom-3 inset-x-3 z-40 lg:hidden transition-all duration-300 ease-out ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-slate-950/90 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.35)] text-white">
        
        {/* WhatsApp Instant Admissions Chat */}
        <a
          href="https://wa.me/918073556931?text=Hello%20Kiwi%20Cloud%20Tech%2C%20I%20would%20like%20to%20know%20more%20about%20your%20certification%20bootcamps%20and%20employee%20referral%20marketplace."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs shadow-xs transition shrink-0"
        >
          <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
          <span>Chat</span>
        </a>

        {/* Primary CTA: Explore Programs */}
        <a
          href="#programs"
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 active:scale-95 text-white font-bold text-xs shadow-md shadow-sky-600/30 transition truncate"
        >
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span className="truncate">Explore Bootcamps</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </a>

        {/* Referral Hub Shortcut */}
        <a
          href="#referrals"
          className="flex items-center gap-1 px-3 py-2.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 active:scale-95 text-white font-semibold text-xs transition shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>Referrals</span>
        </a>

      </div>
    </div>
  );
}
