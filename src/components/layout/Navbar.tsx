'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  ArrowRight,
  User
} from 'lucide-react';

interface NavLink {
  name: string;
  href: string;
  highlight?: boolean;
  badge?: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [member, setMember] = useState<{ id: string; name: string; email: string } | null>(null);

  useEffect(() => {
    let isMounted = true;
    const checkMemberAuth = async () => {
      try {
        const res = await fetch('/api/member/me');
        if (res.ok) {
          const data = await res.json();
          if (isMounted && data.authenticated && data.member) {
            setMember(data.member);
          } else if (isMounted) {
            setMember(null);
          }
        } else if (isMounted) {
          setMember(null);
        }
      } catch {
        if (isMounted) setMember(null);
      }
    };
    checkMemberAuth();
    return () => {
      isMounted = false;
    };
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const resolveHref = (hash: string) => {
    if (hash === '/' || hash === '#' || hash === '#hero') {
      return isHome ? '#hero' : '/';
    }
    return isHome ? hash : `/${hash}`;
  };

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (isHome && (href === '#hero' || href === '#' || href === '/')) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks: NavLink[] = [
    { name: 'Home', href: '#hero' },
    { name: 'Referral Hub', href: '#referrals' },
    { name: 'ROI Calculator', href: '#calculator' },
    { name: 'Consulting', href: '#consulting' },
    { name: 'Hire Talent', href: '#hire-talent' },
    { name: 'Success Stories', href: '#stories' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'py-1.5 bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)]' : 'py-2.5 bg-[#f8fafc]'}`}>
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-2 sm:gap-4 rounded-2xl border border-sky-900/10 bg-white/85 px-3 sm:px-5 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.03)] backdrop-blur-xl">
          
          {/* Minimized Brand Logo (Static / Non-clickable) */}
          <div className="flex items-center gap-2.5 shrink-0 select-none cursor-default">
            <div className="relative flex h-8 w-auto shrink-0 items-center justify-center">
              <Image
                src="/logo.png"
                alt="Kiwi Cloud Tech Logo"
                width={48}
                height={32}
                className="h-7.5 w-auto object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1">
                <span className="text-base font-extrabold tracking-tight text-slate-950">Kiwi</span>
                <span className="text-base font-medium tracking-tight text-sky-600">Cloud Tech</span>
              </div>
              <p className="hidden sm:block text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Learn • Innovate • Succeed
              </p>
            </div>
          </div>

          {/* Desktop Nav Links - Single Line Arranged */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {navLinks.map((link) => {
              return (
                <Link
                  key={link.name}
                  href={resolveHref(link.href)}
                  onClick={(e) => handleNavClick(link.href, e)}
                  className="whitespace-nowrap px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-sky-700 hover:bg-slate-50 transition-colors shrink-0"
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {member ? (
              <Link
                href="/member"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-sky-950 bg-sky-50 hover:bg-sky-100 border border-sky-200/80 transition-all shadow-xs whitespace-nowrap shrink-0 group"
                title={`Member Portal - ${member.name}`}
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-sky-600 to-cyan-500 text-white flex items-center justify-center text-[10px] font-extrabold uppercase shrink-0">
                  {member.name ? member.name.charAt(0) : 'M'}
                </div>
                <span className="max-w-[110px] truncate">{member.name.split(' ')[0]}</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-sky-200/80 text-sky-800 font-extrabold uppercase tracking-wide">
                  Portal
                </span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-sky-700 hover:bg-sky-50/70 border border-slate-200/80 transition-all whitespace-nowrap shrink-0"
                title="Sign In"
              >
                <User className="w-3.5 h-3.5 text-sky-600" />
                <span>Sign In</span>
              </Link>
            )}

            <Link
              href={resolveHref('#programs')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm shadow-sky-600/25 transition-all hover:-translate-y-0.5 hover:shadow-md hover:from-sky-600 hover:to-sky-800 whitespace-nowrap shrink-0"
            >
              <span>Explore Programs</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Right Controls: Member Portal / Signup + Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            {member ? (
              <Link
                href="/member"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-cyan-600 shadow-xs shadow-sky-600/25 transition-all whitespace-nowrap"
                title="My Portal"
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[85px] truncate">{member.name.split(' ')[0]}</span>
              </Link>
            ) : (
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-sky-700 shadow-xs shadow-sky-600/25 hover:from-sky-600 hover:to-sky-800 transition-all whitespace-nowrap active:scale-95"
                title="Member Signup"
              >
                <User className="w-3.5 h-3.5" />
                <span>Member Signup</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition shrink-0"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden mt-2 p-4 rounded-2xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={resolveHref(link.href)}
                  onClick={(e) => {
                    setIsOpen(false);
                    handleNavClick(link.href, e);
                  }}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-sky-50 hover:text-sky-700 transition"
                >
                  <span>{link.name}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href={resolveHref('#programs')}
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-sky-600 text-white font-bold text-sm shadow-sm hover:bg-sky-700 transition"
              >
                Explore Programs
              </Link>
              <Link
                href={resolveHref('#contact')}
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
              >
                Contact Admissions
              </Link>

              {member ? (
                <Link
                  href="/member"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-sky-700 text-white font-bold text-sm shadow-sm transition"
                >
                  <User className="w-4 h-4" />
                  <span>Go to Member Portal ({member.name.split(' ')[0]})</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-sky-50 text-sky-700 font-semibold text-sm border border-sky-200/80 hover:bg-sky-100 transition"
                  >
                    <User className="w-4 h-4 text-sky-600" />
                    <span>Member Sign In</span>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 text-white font-bold text-sm shadow-xs hover:from-sky-600 hover:to-sky-800 transition"
                  >
                    <User className="w-4 h-4" />
                    <span>Member Signup</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}