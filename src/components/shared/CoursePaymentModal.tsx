'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink, 
  ShieldCheck, 
  Smartphone, 
  Send, 
  ArrowRight, 
  Sparkles, 
  Receipt, 
  QrCode, 
  AlertCircle, 
  Loader2, 
  Lock,
  MessageCircle,
  Download,
  Info
} from 'lucide-react';
import { Course } from '@/types';

interface CoursePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
}

export default function CoursePaymentModal({
  isOpen,
  onClose,
  course
}: CoursePaymentModalProps) {
  const [activeTab, setActiveTab] = useState<'qr' | 'verify'>('qr');
  const [paymentOption, setPaymentOption] = useState<'full' | 'token'>('full');
  const [copiedUpi, setCopiedUpi] = useState(false);
  
  // Verification form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receiptRefId, setReceiptRefId] = useState<string>('');

  const upiId = 'vinothravi2819-5@okicici';
  const payeeName = 'VINOTH RAVI';
  const whatsappNumber = '918073556931';

  const fullPrice = course?.priceINR || 24999;
  const originalPrice = course?.originalPriceINR || 34999;
  const tokenPrice = 5000;
  const currentPayAmount = paymentOption === 'full' ? fullPrice : tokenPrice;

  // Reset states on open/close
  useEffect(() => {
    if (isOpen) {
      setActiveTab('qr');
      setIsSuccess(false);
      setErrorMessage(null);
      setCopiedUpi(false);
    }
  }, [isOpen]);

  if (!isOpen || !course) return null;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${currentPayAmount}&cu=INR&tn=${encodeURIComponent(`KiwiCloudTech-${course.title.slice(0, 20)}`)}`;

  const handleSubmitVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic validation
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMessage('Please enter your full student name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address for receiving your enrollment receipt.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    if (!utrNumber.trim() || utrNumber.trim().length < 6) {
      setErrorMessage('Please enter the 12-digit UPI Transaction ID / UTR reference number from your payment app.');
      return;
    }

    setIsSubmitting(true);

    try {
      const paymentSummaryNote = `
Payment Plan: ${paymentOption === 'full' ? 'Full Tuition Fee' : 'Token Seat Reservation (Balance Due Before Batch Start)'}
Amount Paid: ₹${currentPayAmount.toLocaleString('en-IN')}
UPI ID Used: ${upiId} (${payeeName})
UTR / Transaction ID: ${utrNumber.trim()}
Student Notes: ${notes.trim() || 'None'}
      `.trim();

      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          type: 'Course UPI Payment',
          program: course.title,
          experience: `Paid: ₹${currentPayAmount} (${paymentOption.toUpperCase()})`,
          subject: `Course Payment Confirmed: ${course.title} (UTR: ${utrNumber.trim()})`,
          message: paymentSummaryNote,
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/programs',
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to record payment verification. Please try again or reach out on WhatsApp.');
      }

      setReceiptRefId(data.id || `TXN-${Date.now().toString().slice(-6)}`);
      setIsSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred while confirming payment. Please contact our support team.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Kiwi Cloud Tech Team! I have made the UPI payment for the course "${course.title}".\n\n` +
    `• Amount: ₹${currentPayAmount.toLocaleString('en-IN')} (${paymentOption === 'full' ? 'Full Fee' : 'Token Seat Deposit'})\n` +
    `• UTR / Txn ID: ${utrNumber || 'Submitted via Web'}\n` +
    `• Name: ${fullName || 'Student'}\n` +
    `• Email: ${email || 'Provided'}\n` +
    `• Ref ID: ${receiptRefId || 'Pending'}\n\n` +
    `Please verify and activate my course enrollment.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-2xl my-auto rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 text-white p-5 sm:p-6 shrink-0 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
          
          <div className="flex items-start justify-between gap-4 relative z-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[11px] font-bold border border-sky-400/30">
                  <Sparkles className="w-3 h-3 text-sky-300" /> Instant Enrollment
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold border border-emerald-400/30">
                  <ShieldCheck className="w-3 h-3 text-emerald-300" /> 100% Secure UPI
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold mt-2 text-white tracking-tight leading-snug">
                {course.title}
              </h2>
              <p className="text-xs text-slate-300 mt-1 flex items-center gap-2">
                <span>{course.category}</span>
                <span>•</span>
                <span>{course.upcomingBatch}</span>
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition shrink-0 cursor-pointer"
              aria-label="Close payment dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation (when not in success view) */}
          {!isSuccess && (
            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 relative z-10">
              <button
                type="button"
                onClick={() => setActiveTab('qr')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'qr'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Step 1: Scan & Pay QR</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('verify')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'verify'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Step 2: Submit UTR Details</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1">
          {isSuccess ? (
            /* SUCCESS VIEW */
            <div className="py-4 text-center space-y-5 animate-in zoom-in-95 duration-200">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-950">Payment Submitted!</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-900">{fullName}</strong>. Your payment verification request has been received. Our admissions desk will confirm your enrollment shortly.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 text-left max-w-lg mx-auto text-xs space-y-2.5 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Enrollment Receipt</span>
                  <span className="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                    ID: {receiptRefId}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Program:</span>
                  <strong className="text-slate-900 text-right">{course.title}</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Amount Paid:</span>
                  <strong className="text-emerald-700 text-sm">₹{currentPayAmount.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Payment Plan:</span>
                  <strong className="text-slate-800">{paymentOption === 'full' ? 'Full Tuition' : 'Token Seat Deposit'}</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">UTR / Reference No:</span>
                  <span className="font-mono font-bold text-slate-900">{utrNumber}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Email:</span>
                  <span className="text-slate-800">{email}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Beneficiary:</span>
                  <span className="text-slate-800">{payeeName} ({upiId})</span>
                </div>
              </div>

              {/* Next Steps Banner */}
              <div className="bg-sky-50 border border-sky-100 rounded-xl p-3.5 text-xs text-sky-900 text-left max-w-lg mx-auto space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-sky-950">
                  <Info className="w-3.5 h-3.5 text-sky-600" />
                  <span>Next Steps for Cohort Onboarding:</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1 text-[11px]">
                  <li>Our admissions desk verifies the UTR in bank records (typically within 15–30 mins).</li>
                  <li>You will receive your student portal credentials and batch Discord invite via email.</li>
                  <li>For instant confirmation, please click the WhatsApp button below to notify Vinoth directly.</li>
                </ul>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Notify via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold text-xs transition cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : activeTab === 'qr' ? (
            /* STEP 1: SCAN & PAY VIA QR CODE */
            <div className="space-y-6">
              
              {/* Plan & Pricing Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Payment Amount
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Full Tuition Option */}
                  <div
                    onClick={() => setPaymentOption('full')}
                    className={`cursor-pointer rounded-2xl p-3.5 border-2 transition relative flex flex-col justify-between ${
                      paymentOption === 'full'
                        ? 'border-sky-600 bg-sky-50/50 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">Full Course Tuition</span>
                        {paymentOption === 'full' && (
                          <span className="w-2 h-2 rounded-full bg-sky-600" />
                        )}
                      </div>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-xl font-black text-slate-950">
                          ₹{fullPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{originalPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                    <span className="mt-2 inline-flex items-center text-[10px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md w-fit">
                      Save ₹{(originalPrice - fullPrice).toLocaleString('en-IN')} • Complete Batch Access
                    </span>
                  </div>

                  {/* Seat Reservation Token Option */}
                  <div
                    onClick={() => setPaymentOption('token')}
                    className={`cursor-pointer rounded-2xl p-3.5 border-2 transition relative flex flex-col justify-between ${
                      paymentOption === 'token'
                        ? 'border-sky-600 bg-sky-50/50 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">Seat Reservation Token</span>
                        {paymentOption === 'token' && (
                          <span className="w-2 h-2 rounded-full bg-sky-600" />
                        )}
                      </div>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-xl font-black text-slate-950">
                          ₹{tokenPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                    <span className="mt-2 inline-flex items-center text-[10px] font-semibold text-sky-700 bg-sky-100/80 px-2 py-0.5 rounded-md w-fit">
                      Lock your cohort seat • Pay balance before batch start
                    </span>
                  </div>

                </div>
              </div>

              {/* QR Code and Payment Details Container */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row items-center gap-6">
                
                {/* QR Display Card */}
                <div className="relative group shrink-0 flex flex-col items-center">
                  <div className="bg-white p-3 rounded-2xl border-2 border-slate-200 shadow-md">
                    <img
                      src="/upi-qr.jpg"
                      alt="Google Pay UPI QR Code - VINOTH RAVI"
                      className="w-48 h-auto object-contain rounded-xl select-none"
                    />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <Smartphone className="w-3.5 h-3.5 text-sky-600" />
                    <span>Scan with any UPI App</span>
                  </div>
                </div>

                {/* Details & Mobile Actions */}
                <div className="flex-1 w-full space-y-3.5 text-left">
                  
                  {/* Amount to Pay Banner */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Amount to Transfer</div>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl font-black text-slate-950">
                        ₹{currentPayAmount.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-semibold text-sky-700">
                        ({paymentOption === 'full' ? 'Full Tuition' : 'Seat Deposit'})
                      </span>
                    </div>
                  </div>

                  {/* Beneficiary & UPI ID Card */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Beneficiary Name</span>
                      <strong className="text-xs text-slate-900 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                        {payeeName}
                      </strong>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Official UPI ID</span>
                      <div className="mt-1 flex items-center justify-between gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 font-mono text-xs font-bold text-slate-900 select-all">
                        <span className="truncate">{upiId}</span>
                        <button
                          type="button"
                          onClick={handleCopyUpi}
                          className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-sans text-[11px] font-bold transition flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          {copiedUpi ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Supported Apps Badges */}
                  <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-slate-700">Supported:</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[10px] font-medium">Google Pay</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[10px] font-medium">PhonePe</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[10px] font-medium">Paytm</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[10px] font-medium">BHIM</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[10px] font-medium">Cred</span>
                  </div>

                  {/* Mobile Deep Link CTA (Opens UPI apps on mobile devices) */}
                  <div className="pt-1">
                    <a
                      href={upiDeepLink}
                      className="inline-flex sm:hidden w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs items-center justify-center gap-2 shadow-xs transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Installed UPI App</span>
                    </a>
                  </div>

                </div>

              </div>

              {/* Instructions & Transition to Step 2 */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>After payment, enter your 12-digit UTR number to secure your seat.</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('verify')}
                  className="w-full sm:w-auto py-3 px-5 rounded-xl bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-700 hover:to-sky-800 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>I Have Paid — Submit UTR Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            /* STEP 2: VERIFICATION FORM */
            <form onSubmit={handleSubmitVerification} className="space-y-4">
              
              {/* Summary Strip */}
              <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-sky-800 block">Enrolling In</span>
                  <strong className="text-xs text-slate-900">{course.title}</strong>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-sky-800 block">Amount</span>
                  <strong className="text-sm font-black text-sky-700">₹{currentPayAmount.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Student Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Arun Kumar"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="arun@example.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp / Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    UPI Transaction ID / UTR <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value)}
                    placeholder="12-digit number (e.g. 423456789012)"
                    className="w-full px-3.5 py-2.5 text-xs font-mono rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Additional Notes or Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Transferred via Google Pay, please confirm batch timing"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-600 resize-none"
                />
              </div>

              <div className="text-[11px] text-slate-500 flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Your information is encrypted and strictly used for course enrollment verification and student onboarding.</span>
              </div>

              {/* Form Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveTab('qr')}
                  className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>← Back to QR Code</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Payment...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Submit Payment & Confirm Seat</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
