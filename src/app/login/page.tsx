'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle, 
  Loader2, 
  LogIn, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/member/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Invalid credentials. Please verify and try again.');
        setLoading(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        window.location.href = '/member';
      }, 500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error. Please try again.';
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden py-8 px-4 sm:px-6 lg:px-8">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Top Header */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between z-10 mb-8">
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
          <span>New member?</span>
          <Link
            href="/register"
            className="font-bold text-sky-400 hover:text-sky-300 underline underline-offset-4 transition-colors"
          >
            Create account
          </Link>
        </div>
      </div>

      {/* Main Login Card */}
      <div className="max-w-md mx-auto w-full z-10">
        <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/80 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl shadow-black/50">
          
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400 mb-3">
              <LogIn className="w-3.5 h-3.5" />
              <span>Member Sign In</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome Back
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Log in to your Kiwi Cloud Tech member portal to access roadmaps, projects, and career counseling.
            </p>
          </div>

          {/* Success State */}
          {success && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 mb-5 flex items-center gap-3 animate-in fade-in zoom-in-95">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="text-xs text-emerald-300 font-medium">
                Logged in successfully! Redirecting to portal...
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

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Registered Email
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
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Password
                </label>
                <a
                  href="mailto:info@kiwicloudtech.co.in?subject=Password%20Reset%20Request"
                  className="text-[11px] text-sky-400 hover:text-sky-300 hover:underline transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your password"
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

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || success}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:from-sky-600 hover:to-sky-800 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Member Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Need help note */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Direct member login</span>
            </span>
            <Link href="/register" className="font-semibold text-sky-400 hover:underline">
              Don&apos;t have an account?
            </Link>
          </div>
        </div>

        {/* Contact info support */}
        <div className="text-center text-xs text-slate-500 mt-6 space-y-2">
          <p>
            Having trouble logging in? Contact team support via WhatsApp at{' '}
            <a href="https://wa.me/919360046001" className="text-emerald-400 hover:underline font-semibold">
              +91 93600 46001
            </a>{' '}
            or email{' '}
            <a href="mailto:info@kiwicloudtech.co.in" className="text-sky-400 hover:underline">
              info@kiwicloudtech.co.in
            </a>.
          </p>
          <div>
            <Link href="/admin" className="text-[11px] text-slate-600 hover:text-sky-400 transition-colors">
              Kiwi Cloud Tech Staff / Admin Login →
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-slate-600 z-10">
        © {new Date().getFullYear()} Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi
      </div>
    </div>
  );
}
