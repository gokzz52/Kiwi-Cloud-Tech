'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Home, 
  GraduationCap, 
  Sparkles, 
  Calculator, 
  MessageCircle 
} from 'lucide-react';

type TabId = 'home' | 'programs' | 'referrals' | 'calculator' | 'chat';

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ElementType;
  href: string;
  isExternal?: boolean;
  badge?: string;
  hasLivePulse?: boolean;
}

const navItems: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Home,
    href: '#',
  },
  {
    id: 'programs',
    label: 'Bootcamps',
    icon: GraduationCap,
    href: '#programs',
  },
  {
    id: 'referrals',
    label: 'Referrals',
    icon: Sparkles,
    href: '#referrals',
  },
  {
    id: 'calculator',
    label: 'ROI Calc',
    icon: Calculator,
    href: '#calculator',
  },
  {
    id: 'chat',
    label: 'Admissions',
    icon: MessageCircle,
    href: 'https://wa.me/918073556931?text=Hello%20Kiwi%20Cloud%20Tech%2C%20I%20would%20like%20to%20know%20more%20about%20your%20certification%20bootcamps%20and%20employee%20referral%20marketplace.',
    isExternal: true,
    hasLivePulse: true,
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const [activeTab, setActiveTab] = useState<TabId>('home');

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 220;

          const programsEl = document.getElementById('programs');
          const calculatorEl = document.getElementById('calculator');
          const referralsEl = document.getElementById('referrals');

          const programsTop = programsEl ? programsEl.offsetTop : 800;
          const calculatorTop = calculatorEl ? calculatorEl.offsetTop : 1600;
          const referralsTop = referralsEl ? referralsEl.offsetTop : 2200;

          if (scrollPosition >= referralsTop) {
            setActiveTab('referrals');
          } else if (scrollPosition >= calculatorTop) {
            setActiveTab('calculator');
          } else if (scrollPosition >= programsTop) {
            setActiveTab('programs');
          } else {
            setActiveTab('home');
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (item: NavItem, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (item.isExternal) return;

    if (!isHome) {
      e.preventDefault();
      const destination = item.href === '#' ? '/' : `/${item.href}`;
      router.push(destination);
      return;
    }

    e.preventDefault();
    setActiveTab(item.id);

    if (item.href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      aria-label="Mobile Navigation Bar"
      className="fixed bottom-2.5 inset-x-3 sm:max-w-md sm:mx-auto z-40 lg:hidden"
    >
      <div className="relative flex items-center justify-around px-1 py-1.5 rounded-2xl bg-slate-950/92 backdrop-blur-2xl border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const targetHref = item.isExternal 
            ? item.href 
            : (isHome ? item.href : (item.href === '#' ? '/' : `/${item.href}`));

          return (
            <a
              key={item.id}
              href={targetHref}
              onClick={(e) => handleTabClick(item, e)}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
              className={`relative flex-1 flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all duration-200 overflow-hidden ${
                isActive 
                  ? 'text-sky-400' 
                  : 'text-slate-400 hover:text-slate-200 active:scale-95'
              }`}
              aria-label={item.label}
            >
              {/* Active Tab Neon Top Glow Pill */}
              {isActive && (
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-1 rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-500 shadow-[0_0_10px_#38bdf8] animate-in fade-in zoom-in-75 duration-200" />
              )}

              {/* Icon Container with Badge / Indicator */}
              <div className="relative flex items-center justify-center">
                <Icon 
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]' : ''
                  }`} 
                />

                {/* Hot Badge */}
                {item.badge && (
                  <span className="absolute -top-1 -right-3.5 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-[8px] font-black px-1 py-0.2 rounded-full uppercase tracking-wider shadow-xs animate-pulse">
                    {item.badge}
                  </span>
                )}

                {/* Live Online Pulse for WhatsApp */}
                {item.hasLivePulse && (
                  <span className="absolute -top-0.5 -right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 ring-1 ring-slate-950" />
                  </span>
                )}
              </div>

              {/* Label */}
              <span className={`text-[10px] tracking-tight mt-1 transition-all duration-150 ${
                isActive ? 'font-bold text-sky-300' : 'font-medium text-slate-400'
              }`}>
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
