'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, Send, Sparkles, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
  defaultType?: 'Program Enrollment' | 'Consulting Inquiry' | 'Hire Talent' | 'Referral Provider';
}

function ConsultationModalContent({
  onClose,
  defaultProgram = '',
  defaultType = 'Program Enrollment'
}: {
  onClose: () => void;
  defaultProgram?: string;
  defaultType?: 'Program Enrollment' | 'Consulting Inquiry' | 'Hire Talent' | 'Referral Provider';
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: defaultType,
    program: defaultProgram,
    experience: '0-1 Years (Fresher/Student)',
    message: '',
    honeypot: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          type: formData.type,
          program: formData.program,
          experience: formData.experience,
          message: formData.message,
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : undefined,
          honeypot: formData.honeypot,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again or WhatsApp us directly.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrorMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-sky-900/15 overflow-hidden">
        
        {/* Background glow accent */}
        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-sky-400/20 blur-3xl pointer-events-none" />

        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-800 p-1.5 rounded-full hover:bg-slate-100 transition"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-950">Inquiry Received!</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              Thank you, <strong>{formData.name}</strong>. A senior advisor from Kiwi Cloud Tech will contact you on <strong>{formData.phone || formData.email}</strong> within 2 hours.
            </p>
            <div className="pt-4">
              <button
                onClick={handleClose}
                className="rounded-xl bg-sky-600 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-sky-700 transition"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 border border-sky-200/60">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" /> Fast-Track Response
              </span>
              <h3 className="mt-2 text-2xl font-bold text-slate-950 tracking-tight">Book Free Career / Consulting Session</h3>
              <p className="text-xs text-slate-500 mt-1">Get curriculum details, 1-on-1 counselor guidance & scholarship options.</p>
            </div>

            {formData.program && (
              <div className="mb-4 p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-950 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span className="font-bold truncate">{formData.program}</span>
                </div>
                <span className="text-[10px] uppercase font-bold text-sky-700 bg-white px-2 py-0.5 rounded-md border border-sky-200 shrink-0 ml-2">Selected</span>
              </div>
            )}

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <div className="flex-1">{errorMessage}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              {/* Honeypot hidden input */}
              <input
                type="text"
                name="user_system_verify"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="hidden pointer-events-none"
              />

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-sky-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Inquiry Category</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as NonNullable<ConsultationModalProps['defaultType']> })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-sky-600 bg-white"
                  >
                    <option value="Program Enrollment">Program Enrollment</option>
                    <option value="Consulting Inquiry">Corporate Consulting</option>
                    <option value="Hire Talent">Hire Talent / Recruiter</option>
                    <option value="Referral Provider">Join Referral Pool</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Experience Level</label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-sky-600 bg-white"
                  >
                    <option>0-1 Years (Fresher/Student)</option>
                    <option>1-3 Years (Early Career)</option>
                    <option>3-7 Years (Mid Level)</option>
                    <option>7+ Years (Senior / Architect)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Specific Goals or Questions (Optional)</label>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="e.g. Interested in AWS DevOps weekend cohort, need referral assistance..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-900 focus:outline-none focus:border-sky-600"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3 text-sm font-bold text-white shadow-md shadow-sky-600/20 hover:from-sky-600 hover:to-sky-800 disabled:opacity-60 transition"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                <span>Your information is strictly confidential. No spam guaranteed.</span>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

export default function ConsultationModal({
  isOpen,
  onClose,
  defaultProgram = '',
  defaultType = 'Program Enrollment'
}: ConsultationModalProps) {
  if (!isOpen) return null;

  return (
    <ConsultationModalContent
      key={`${defaultProgram}-${defaultType}`}
      onClose={onClose}
      defaultProgram={defaultProgram}
      defaultType={defaultType}
    />
  );
}
