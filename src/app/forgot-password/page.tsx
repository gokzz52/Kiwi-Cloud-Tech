'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Mail,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Loader2,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Check,
} from 'lucide-react';

type StepType = 'email' | 'otp' | 'password' | 'success';

export default function ForgotPasswordPage() {
  const router = useRouter();

  // Multi-step form state: 'email' (Step 1) -> 'otp' (Step 2) -> 'password' (Step 3) -> 'success' (Step 4)
  const [step, setStep] = useState<StepType>('email');

  // Form fields
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Status & feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  // Resend cooldown timer
  const [resendCooldown, setResendCooldown] = useState(0);

  // Auto redirect countdown on success
  const [redirectCount, setRedirectCount] = useState(3);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  useEffect(() => {
    let redirectTimer: NodeJS.Timeout;
    if (step === 'success') {
      if (redirectCount > 0) {
        redirectTimer = setTimeout(() => setRedirectCount(redirectCount - 1), 1000);
      } else {
        router.push('/login');
      }
    }
    return () => clearTimeout(redirectTimer);
  }, [step, redirectCount, router]);

  // STEP 1: Send OTP to Email
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/member/forgot-password/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to send verification code. Please check your email.');
        setLoading(false);
        return;
      }

      setInfoMessage(`We've sent a 6-digit OTP code to ${cleanEmail}. Please check your Gmail inbox and spam folder.`);
      setResendCooldown(60);
      setStep('otp');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP Only -> Advances to Password Step
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanOtp = otp.trim();
    if (!cleanOtp || cleanOtp.length < 6) {
      setError('Please enter the full 6-digit verification code.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/member/forgot-password/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp: cleanOtp,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success || !data.resetToken) {
        setError(data.error || 'Invalid verification code. Please check your Gmail and try again.');
        setLoading(false);
        return;
      }

      setResetToken(data.resetToken);
      setError(null);
      setInfoMessage(null);
      setStep('password');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Submit New Password
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!newPassword || newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/member/forgot-password/update-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          resetToken,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to update password. Please try again.');
        setLoading(false);
        return;
      }

      setStep('success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error. Please try again.';
      setError(msg);
    } finally {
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

        <Link
          href="/login"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sign In</span>
        </Link>
      </div>

      {/* Main Container */}
      <div className="max-w-md mx-auto w-full z-10">
        
        {/* Step Progression Wizard Bar */}
        {step !== 'success' && (
          <div className="mb-6 px-4">
            <div className="flex items-center justify-between relative">
              {/* Connecting line */}
              <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-0.5 bg-slate-800 -z-0" />
              <div
                className="absolute top-1/2 left-6 -translate-y-1/2 h-0.5 bg-gradient-to-r from-sky-500 to-cyan-400 -z-0 transition-all duration-500"
                style={{
                  width: step === 'email' ? '0%' : step === 'otp' ? '50%' : '100%',
                }}
              />

              {/* Step 1 Node */}
              <div className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    step === 'email'
                      ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/40 ring-4 ring-sky-500/20'
                      : 'bg-emerald-500 text-white'
                  }`}
                >
                  {step === 'email' ? '1' : <Check className="w-4 h-4" />}
                </div>
                <span className={`text-[11px] font-semibold mt-1.5 ${step === 'email' ? 'text-sky-400' : 'text-emerald-400'}`}>
                  Email
                </span>
              </div>

              {/* Step 2 Node */}
              <div className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    step === 'otp'
                      ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/40 ring-4 ring-sky-500/20'
                      : step === 'password'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {step === 'password' ? <Check className="w-4 h-4" /> : '2'}
                </div>
                <span
                  className={`text-[11px] font-semibold mt-1.5 ${
                    step === 'otp' ? 'text-sky-400' : step === 'password' ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  Enter OTP
                </span>
              </div>

              {/* Step 3 Node */}
              <div className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    step === 'password'
                      ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/40 ring-4 ring-sky-500/20'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  3
                </div>
                <span className={`text-[11px] font-semibold mt-1.5 ${step === 'password' ? 'text-sky-400' : 'text-slate-500'}`}>
                  New Password
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Main Card */}
        <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/80 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl shadow-black/50">
          
          {/* Card Top Pill Badge */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400 mb-3">
              <KeyRound className="w-3.5 h-3.5" />
              <span>
                {step === 'email' && 'Step 1: Account Lookup'}
                {step === 'otp' && 'Step 2: Security Verification'}
                {step === 'password' && 'Step 3: Reset Credentials'}
                {step === 'success' && 'Reset Complete'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {step === 'email' && 'Forgot Password?'}
              {step === 'otp' && 'Enter Verification Code'}
              {step === 'password' && 'Set New Password'}
              {step === 'success' && 'Password Updated!'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
              {step === 'email' &&
                'Enter your registered Gmail or email address. We will send a 6-digit OTP code to verify your identity.'}
              {step === 'otp' &&
                `We've sent a 6-digit code to ${email}. Enter it below to proceed to the password reset page.`}
              {step === 'password' &&
                'Your code has been verified! Now set a strong new password for your account.'}
              {step === 'success' &&
                'Your password has been changed successfully. Redirecting you to sign in...'}
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 mb-5 flex items-start gap-3 animate-in fade-in">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-rose-300 leading-relaxed font-medium">{error}</p>
            </div>
          )}

          {/* Info Banner */}
          {infoMessage && step === 'otp' && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 mb-5 flex items-start gap-3 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-emerald-300 leading-relaxed font-medium">{infoMessage}</p>
            </div>
          )}

          {/* ========================================================= */}
          {/* STEP 1: REQUEST OTP (EMAIL INPUT ONLY) */}
          {/* ========================================================= */}
          {step === 'email' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Registered Gmail / Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. gokzz5252gk@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:from-sky-600 hover:to-sky-800 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Dispatching Verification Code...</span>
                  </>
                ) : (
                  <>
                    <span>Send Verification Code (OTP)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="mt-4 text-center">
                <Link
                  href="/login"
                  className="text-xs text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Remember your password? Sign in</span>
                </Link>
              </div>
            </form>
          )}

          {/* ========================================================= */}
          {/* STEP 2: VERIFY OTP (OTP INPUT ONLY) */}
          {/* ========================================================= */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              {/* Target Email confirmation bar */}
              <div className="flex items-center gap-2 px-3.5 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-xs text-slate-300">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="truncate font-medium">
                  OTP dispatched to <strong className="text-white">{email}</strong>
                </span>
              </div>

              {/* 6-Digit OTP Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    6-Digit OTP Code
                  </label>
                  <button
                    type="button"
                    disabled={resendCooldown > 0 || loading}
                    onClick={() => handleSendOtp()}
                    className="text-[11px] text-sky-400 hover:text-sky-300 disabled:text-slate-600 transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                    <span>
                      {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : 'Resend OTP'}
                    </span>
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="• • • • • •"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                    disabled={loading}
                    autoFocus
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-4 py-3 text-lg tracking-[0.35em] font-mono text-sky-400 placeholder:text-slate-600 placeholder:tracking-normal placeholder:font-sans focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60 text-center font-bold"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Valid for 10 minutes. Please check your Gmail inbox or spam folder.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:from-sky-600 hover:to-sky-800 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Code...</span>
                  </>
                ) : (
                  <>
                    <span>Verify Code & Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ========================================================= */}
          {/* STEP 3: SET NEW PASSWORD (ONLY SHOWN AFTER OTP IS VERIFIED) */}
          {/* ========================================================= */}
          {step === 'password' && (
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              {/* Verified badge confirmation */}
              <div className="flex items-center gap-2 px-3.5 py-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  OTP verified for <strong>{email}</strong>! Please enter your new password.
                </span>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="At least 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={loading}
                    autoFocus
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    placeholder="Re-enter your new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={loading}
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !newPassword || !confirmPassword}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:from-sky-600 hover:to-sky-800 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password & Save</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ========================================================= */}
          {/* STEP 4: SUCCESS STATE */}
          {/* ========================================================= */}
          {step === 'success' && (
            <div className="text-center py-4 space-y-4 animate-in fade-in zoom-in-95">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400 shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-white">Password Updated!</h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  Your password has been reset successfully. You can now use your new password to sign into the Kiwi Cloud Tech member portal.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/login"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:from-sky-600 hover:to-sky-800 transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  <span>Go to Sign In ({redirectCount}s)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Card footer security note */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Encrypted OTP verification</span>
            </span>
            <Link href="/register" className="font-semibold text-sky-400 hover:underline">
              Need an account?
            </Link>
          </div>
        </div>

        {/* Support Help */}
        <div className="text-center text-xs text-slate-500 mt-6 space-y-2">
          <p>
            Need help recovering your account? WhatsApp support:{' '}
            <a href="https://wa.me/918073556931" className="text-emerald-400 hover:underline font-semibold">
              +91 80735 56931
            </a>{' '}
            or email{' '}
            <a href="mailto:info@kiwicloudtech.co.in" className="text-sky-400 hover:underline">
              info@kiwicloudtech.co.in
            </a>
          </p>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-slate-600 z-10">
        © {new Date().getFullYear()} Kiwi Cloud Tech Private Limited • Coimbatore & Pollachi
      </div>
    </div>
  );
}
