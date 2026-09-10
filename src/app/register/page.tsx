'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Sparkles, 
  ShieldCheck, 
  Headphones,
  BookOpen
} from 'lucide-react';

const TRACKS = [
  'Cloud & DevOps Engineering (AWS / Azure / Kubernetes)',
  'Full-Stack Web & AI Application Development',
  'Data Engineering, Big Data & MLOps',
  'Enterprise IT & Cloud Security Architecture',
  'General Technical Upskilling & Mentorship',
];

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [interestTrack, setInterestTrack] = useState(TRACKS[0]);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/member/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
          interestTrack,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Registration failed. Please check your details and try again.');
        setLoading(false);
        return;
      }

      setSuccess(true);
      // Hard navigation ensures session cookie is refreshed and member portal loads immediately
      setTimeout(() => {
        window.location.href = '/member';
      }, 1000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error. Please try again.';
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden py-8 px-4 sm:px-6 lg:px-8">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Top Bar / Navigation */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between z-10 mb-6">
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

        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
          <span>Already registered?</span>
          <Link
            href="/login"
            className="font-bold text-sky-400 hover:text-sky-300 underline underline-offset-4 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>

      {/* Main Registration Card */}
      <div className="max-w-lg mx-auto w-full z-10">
        <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/80 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl shadow-black/50">
          
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Member Portal Access</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Create Your Account
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Join Kiwi Cloud Tech for industry-accredited training, project roadmaps, and career mentorship.
            </p>
          </div>

          {/* Success State */}
          {success && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 mb-6 text-center animate-in fade-in zoom-in-95 duration-300">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2.5" />
              <h3 className="text-base font-bold text-emerald-300">Registration Successful!</h3>
              <p className="text-xs text-emerald-200/90 mt-1 leading-relaxed">
                A welcome confirmation email with team contact queries has been sent to <strong>{email}</strong>.
              </p>
              <div className="flex items-center justify-center gap-2 mt-3 text-xs text-emerald-400 font-semibold">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Redirecting to your member portal...</span>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-500/20">
                <a
                  href="/member"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-2.5 text-xs shadow-md transition hover:scale-[1.02] cursor-pointer"
                >
                  <span>Go to Member Portal Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Error Alert */}
          {error && (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 mb-5 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-rose-300 leading-relaxed font-medium">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Arun Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading || success}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading || success}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                You will receive a welcome confirmation and query contact details at this email.
              </p>
            </div>

            {/* Phone / WhatsApp */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Phone / WhatsApp Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={loading || success}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading || success}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Primary Track Interest */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Primary Learning Track Interest
              </label>
              <div className="relative">
                <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={interestTrack}
                  onChange={(e) => setInterestTrack(e.target.value)}
                  disabled={loading || success}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                >
                  {TRACKS.map((t) => (
                    <option key={t} value={t} className="bg-slate-900 text-white">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || success}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:from-sky-600 hover:to-sky-800 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Member Account...</span>
                </>
              ) : (
                <>
                  <span>Complete Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Guarantee / Support Callout */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-2 gap-3 text-center">
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Secure & Encrypted</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <Headphones className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Dedicated Mentor Help</span>
            </div>
          </div>
        </div>

        {/* Footer info note */}
        <p className="text-center text-xs text-slate-500 mt-6">
          By registering, you agree to receive curriculum updates and learning notifications. For queries, reach us anytime at{' '}
          <a href="mailto:info@kiwicloudtech.co.in" className="text-sky-400 hover:underline">
            info@kiwicloudtech.co.in
          </a>.
        </p>
      </div>

      <div className="mt-8 text-center text-xs text-slate-600 z-10">
        © {new Date().getFullYear()} Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi
      </div>
    </div>
  );
}
