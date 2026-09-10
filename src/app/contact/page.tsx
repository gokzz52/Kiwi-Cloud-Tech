'use client';

import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  ShieldCheck, 
  Clock,
  Loader2,
  AlertCircle
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import { FAQS } from '@/data/mockData';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Course Enrollment & Syllabus',
    message: '',
    honeypot: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
          sourcePage: '/contact',
          honeypot: form.honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          pill="Get In Touch"
          title="We Are Here To Accelerate Your"
          highlight="Technical & Career Growth"
          description="Have questions regarding our live cohorts, enterprise consulting solutions, or how the Employee Referral Marketplace works? Reach out directly to our team."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-slate-950 text-white shadow-xl space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Direct Inquiries</span>
                <h3 className="text-2xl font-bold mt-1">Kiwi Cloud Tech Pvt Ltd</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2">
                  Operating technical centers and enterprise delivery hubs across India.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs sm:text-sm">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Coimbatore & Pollachi</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <div className="h-8 w-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-xs">General & Admissions Email</strong>
                    <a href="mailto:info@kiwicloudtech.co.in" className="text-sky-400 text-xs hover:underline">info@kiwicloudtech.co.in</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-xs">WhatsApp / Student Support</strong>
                    <a href="https://wa.me/918073556931" target="_blank" rel="noopener noreferrer" className="text-slate-300 text-xs hover:text-sky-400 transition-colors">+91 80735 56931</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-xs">Support Hours</strong>
                    <span className="text-slate-300 text-xs">Monday - Sunday: 9:00 AM - 8:30 PM IST</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm">
            
            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-950">Message Sent Successfully!</h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{form.name}</strong>. Our admissions or solutions director will connect with you on <strong>{form.email}</strong> within 2 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMessage(null);
                    setForm({ name: '', email: '', phone: '', subject: 'Course Enrollment & Syllabus', message: '', honeypot: '' });
                  }}
                  className="rounded-xl bg-sky-600 px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-sky-700 transition"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Send an Inquiry</span>
                <h3 className="text-2xl font-bold text-slate-950 mt-1">How can we assist you today?</h3>
                
                {errorMessage && (
                  <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <div className="flex-1">{errorMessage}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
                  {/* Honeypot hidden input */}
                  <input
                    type="text"
                    name="bot_field_check"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden pointer-events-none"
                  />

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="ramesh@example.com"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Primary Purpose *</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600 bg-white"
                    >
                      <option>Course Enrollment & Syllabus</option>
                      <option>Referral Marketplace Access</option>
                      <option>Corporate Team Training</option>
                      <option>Enterprise Cloud/AI Consulting</option>
                      <option>Hire Kiwi Graduates</option>
                      <option>Academic College Tie-Up</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Your Message or Query</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your current background, preferred batch timing, or corporate requirements..."
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-700 py-3.5 text-xs font-bold text-white shadow-md hover:from-sky-600 hover:to-sky-800 disabled:opacity-60 transition"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Inquiry</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                    We respect your privacy. No promotional spam.
                  </p>
                </form>
              </div>
            )}

          </div>

        </div>

        {/* Frequently Asked Questions Accordion */}
        <div className="mt-20 max-w-4xl mx-auto">
          <SectionHeading
            pill="Got Questions?"
            title="Frequently Asked"
            highlight="Questions"
            description="Clear answers about our teaching methodology, referral process, and cohort guarantees."
          />

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 font-bold text-sm sm:text-base text-slate-950"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180 text-sky-600' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed animate-in fade-in duration-150">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
