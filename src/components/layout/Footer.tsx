'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowUpRight,
  Loader2
} from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to subscribe. Please try again.');
      }

      setSubscribed(true);
      setEmail('');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to subscribe right now.';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#080d16] text-slate-300 pt-16 pb-12 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Brand Bar */}
        <div className="pb-12 border-b border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-auto shrink-0 items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Kiwi Cloud Tech Logo"
                  width={56}
                  height={40}
                  className="h-10 w-auto object-contain brightness-105"
                />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">Kiwi <span className="text-sky-400 font-light">Cloud Tech</span></span>
            </div>
            <p className="text-slate-400 text-sm max-w-lg leading-relaxed">
              Empowering engineers and enterprises through mentor-led technical bootcamps, enterprise cloud consulting, and India&apos;s first peer-to-peer employee referral marketplace.
            </p>
          </div>

          <div className="lg:col-span-6 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
            <h4 className="text-white font-semibold text-sm mb-1">Subscribe to Tech & Hiring Insights</h4>
            <p className="text-xs text-slate-400 mb-4">Get weekly updates on tech market hiring trends, cloud architectures, and referral drives.</p>
            
            {subscribed ? (
              <div className="flex items-center gap-2 text-sky-400 bg-sky-950/40 border border-sky-800/60 px-4 py-2.5 rounded-xl text-sm">
                <CheckCircle2 className="w-4 h-4" /> Thank you for subscribing! Check your inbox soon.
              </div>
            ) : (
              <div className="space-y-2">
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your professional email"
                    required
                    className="bg-slate-950 border border-slate-700 text-white text-xs rounded-xl px-4 py-3 flex-1 focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-xs font-semibold px-5 py-3 rounded-xl flex items-center gap-1.5 transition shrink-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Joining...</span>
                      </>
                    ) : (
                      <>
                        <span>Join</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
                {errorMsg && (
                  <p className="text-[11px] text-red-400 pl-1">{errorMsg}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-xs">
          
          {/* Column 1: Programs */}
          <div className="space-y-3">
            <p className="text-white font-bold uppercase tracking-wider text-[11px]">Training Tracks</p>
            <ul className="space-y-2">
              <li><Link href="#programs" className="hover:text-sky-400 transition">AWS Cloud & DevOps</Link></li>
              <li><Link href="#programs" className="hover:text-sky-400 transition">Full Stack Next.js & Node</Link></li>
              <li><Link href="#programs" className="hover:text-sky-400 transition">Generative AI & LLMs</Link></li>
              <li><Link href="#programs" className="hover:text-sky-400 transition">Python & Power BI Analytics</Link></li>
              <li><Link href="#programs" className="hover:text-sky-400 transition">Cloud Cybersecurity</Link></li>
              <li><Link href="#programs" className="hover:text-sky-400 transition">Playwright & QA Automation</Link></li>
            </ul>
          </div>

          {/* Column 2: Consulting */}
          <div className="space-y-3">
            <p className="text-white font-bold uppercase tracking-wider text-[11px]">Enterprise Services</p>
            <ul className="space-y-2">
              <li><Link href="#consulting" className="hover:text-sky-400 transition">Cloud Architecture Advisory</Link></li>
              <li><Link href="#consulting" className="hover:text-sky-400 transition">AI Agents & LLM Integration</Link></li>
              <li><Link href="#consulting" className="hover:text-sky-400 transition">Modern Data Warehousing</Link></li>
              <li><Link href="#consulting" className="hover:text-sky-400 transition">CI/CD & SRE Automation</Link></li>
              <li><Link href="#consulting" className="hover:text-sky-400 transition">Corporate Team Upskilling</Link></li>
            </ul>
          </div>

          {/* Column 3: Talent & Referrals */}
          <div className="space-y-3">
            <p className="text-white font-bold uppercase tracking-wider text-[11px]">Talent & Referrals</p>
            <ul className="space-y-2">
              <li><Link href="#referrals" className="text-sky-400 font-semibold hover:underline flex items-center gap-1">Employee Referral Hub <ArrowUpRight className="w-3 h-3" /></Link></li>
              <li><Link href="#hire-talent" className="hover:text-sky-400 transition">Hire Pre-Vetted Engineers</Link></li>
              <li><Link href="#hire-talent" className="hover:text-sky-400 transition">Train-to-Hire Model</Link></li>
              <li><Link href="#referrals" className="hover:text-sky-400 transition">Become a Referral Provider</Link></li>
              <li><Link href="#stories" className="hover:text-sky-400 transition">Placement Records</Link></li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="space-y-3">
            <p className="text-white font-bold uppercase tracking-wider text-[11px]">Company</p>
            <ul className="space-y-2">
              <li><Link href="#about" className="hover:text-sky-400 transition">About Kiwi Cloud Tech</Link></li>
              <li><Link href="#about" className="hover:text-sky-400 transition">Mentors & Leadership</Link></li>
              <li><Link href="#about" className="hover:text-sky-400 transition">Academic Collaborations</Link></li>
              <li><Link href="#contact" className="hover:text-sky-400 transition">Contact Us</Link></li>
              <li><Link href="#contact" className="hover:text-sky-400 transition">Careers at Kiwi</Link></li>
            </ul>
          </div>

          {/* Column 5: Office Contacts */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-3">
            <p className="text-white font-bold uppercase tracking-wider text-[11px]">Headquarters</p>
            <div className="space-y-2 text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                <span>Coimbatore & Pollachi, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href="mailto:info@kiwicloudtech.co.in" className="hover:text-white">info@kiwicloudtech.co.in</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href="https://wa.me/918073556931" target="_blank" rel="noopener noreferrer" className="hover:text-white">+91 80735 56931</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>&copy; {new Date().getFullYear()} Kiwi Cloud Tech Pvt Ltd. All rights reserved. Registered Enterprise.</span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link href="/contact?page=terms" className="hover:text-slate-400 transition">Terms of Service</Link>
            <Link href="/contact?page=privacy" className="hover:text-slate-400 transition">Privacy Policy</Link>
            <Link href="/contact?page=security" className="hover:text-slate-400 transition">Security & Trust</Link>
            <Link href="/admin" className="text-sky-400 hover:text-sky-300 font-semibold transition">Admin</Link>
          </div>

          <div className="flex items-center gap-3">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg bg-slate-900 hover:text-sky-400 hover:bg-slate-800 transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"/></svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X Twitter" className="p-2 rounded-lg bg-slate-900 hover:text-sky-400 hover:bg-slate-800 transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-lg bg-slate-900 hover:text-sky-400 hover:bg-slate-800 transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="p-2 rounded-lg bg-slate-900 hover:text-sky-400 hover:bg-slate-800 transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
