'use client';

import React, { useState } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  Building2, 
  Clock, 
  CheckCircle2, 
  Award,
  DollarSign
} from 'lucide-react';

interface CareerHikeCalculatorProps {
  onClaimRoadmap: (details: { track: string; background: string; currentCtc: number; projectedCtc: string }) => void;
}

const ROLES = [
  { id: 'fresher', label: 'College Fresher / Student', minBase: 3.5, multiplier: 2.2 },
  { id: 'qa', label: 'Support / Manual QA', minBase: 4.2, multiplier: 2.6 },
  { id: 'developer', label: 'Junior Developer (1-3 Yrs)', minBase: 6.0, multiplier: 2.3 },
  { id: 'nonit', label: 'Non-IT / Career Switcher', minBase: 3.0, multiplier: 2.5 },
];

const TRACKS = [
  {
    id: 'devops',
    name: 'AWS Cloud & DevOps Architect',
    tag: 'Highest Placement Volume',
    bonus: 3.5,
    topCompanies: ['AWS', 'Deloitte', 'Cognizant', 'TCS Digital', 'Accenture'],
    certifications: ['AWS SAA-C03', 'CKA Kubernetes']
  },
  {
    id: 'genai',
    name: 'Generative AI & LLM Systems',
    tag: 'Highest Average Starting Package',
    bonus: 5.5,
    topCompanies: ['Microsoft', 'Google Cloud', 'NVIDIA Partners', 'Unicorn Startups'],
    certifications: ['LangChain Specialist', 'Vector DB Architecture']
  },
  {
    id: 'fullstack',
    name: 'Full Stack Next.js & Node.js',
    tag: 'Fastest Hiring Turnaround',
    bonus: 3.0,
    topCompanies: ['Swiggy', 'Razorpay', 'Jio Platforms', 'Freshworks'],
    certifications: ['Production Next.js', 'PostgreSQL Scale']
  },
  {
    id: 'security',
    name: 'Cloud Security & DevSecOps',
    tag: 'Top Enterprise Demand',
    bonus: 4.0,
    topCompanies: ['Wipro Cyber', 'PwC', 'Infosys Cobalt', 'SaaS Tech Hubs'],
    certifications: ['AWS Security Specialty', 'SOC2 / Terraform']
  }
];

export default function CareerHikeCalculator({ onClaimRoadmap }: CareerHikeCalculatorProps) {
  const [selectedRole, setSelectedRole] = useState(ROLES[1]);
  const [currentCtc, setCurrentCtc] = useState<number>(4.5);
  const [selectedTrack, setSelectedTrack] = useState(TRACKS[0]);

  // Dynamic calculations
  const projectedLow = Math.max(7.5, Number((currentCtc * selectedRole.multiplier * 0.85 + selectedTrack.bonus * 0.4).toFixed(1)));
  const projectedHigh = Math.max(projectedLow + 3.5, Number((currentCtc * selectedRole.multiplier * 1.15 + selectedTrack.bonus * 0.8).toFixed(1)));
  const avgHike = Math.round(((projectedLow - currentCtc) / currentCtc) * 100);

  const handleClaim = () => {
    onClaimRoadmap({
      track: selectedTrack.name,
      background: selectedRole.label,
      currentCtc,
      projectedCtc: `₹${projectedLow} - ₹${projectedHigh} LPA (${avgHike}% Avg Hike)`
    });
  };

  return (
    <div className="rounded-3xl border border-sky-900/10 bg-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
      
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gradient-to-bl from-sky-400/15 to-transparent blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-start justify-between gap-6 pb-8 border-b border-slate-100">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-800 border border-sky-200">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" /> Interactive ROI Forecast
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-3 tracking-tight">
            Calculate Your Projected Tech Salary Hike
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Based on historical placement data of 550+ Kiwi Cloud Tech graduates placed across 100+ partner tech companies.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2 bg-sky-50 border border-sky-200 text-sky-900 px-4 py-2 rounded-2xl text-xs font-semibold">
          <Award className="w-4 h-4 text-sky-600" />
          <span>Real-time Alumni Benchmarks</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: User Inputs */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Step 1: Select Current Background */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              1. What is your current background?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRole(r)}
                  className={`p-3 rounded-2xl border text-left text-xs font-semibold transition-all ${
                    selectedRole.id === r.id
                      ? 'border-sky-600 bg-sky-50/80 text-sky-950 shadow-xs ring-2 ring-sky-500/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{r.label}</span>
                    {selectedRole.id === r.id && (
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Current CTC Slider */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Your Current Annual CTC
              </label>
              <span className="text-sm font-extrabold text-sky-700 bg-white px-3 py-1 rounded-xl border border-sky-200 shadow-xs">
                ₹{currentCtc.toFixed(1)} LPA
              </span>
            </div>
            
            <input
              type="range"
              min="2.0"
              max="20.0"
              step="0.5"
              value={currentCtc}
              onChange={(e) => setCurrentCtc(parseFloat(e.target.value))}
              className="w-full accent-sky-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />

            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>₹2.0 LPA (Fresher)</span>
              <span>₹10.0 LPA</span>
              <span>₹20.0 LPA+</span>
            </div>
          </div>

          {/* Step 3: Target Tech Track */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              3. Select Your Target High-Growth Track
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTrack(t)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    selectedTrack.id === t.id
                      ? 'border-sky-600 bg-sky-50/80 shadow-xs ring-2 ring-sky-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <strong className={`block text-xs font-bold ${selectedTrack.id === t.id ? 'text-sky-950' : 'text-slate-900'}`}>
                        {t.name}
                      </strong>
                      <span className="text-[10px] text-sky-700 font-medium">{t.tag}</span>
                    </div>
                    {selectedTrack.id === t.id && (
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic Projected Impact Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-gradient-to-b from-slate-950 via-slate-900 to-sky-950 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-400">
                Projected Compensation Range
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  ₹{projectedLow} - ₹{projectedHigh}
                </span>
                <span className="text-lg font-bold text-sky-300">LPA</span>
              </div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+{avgHike}% Average Estimated Hike</span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 py-4 border-y border-white/10 text-xs">
              <div>
                <span className="text-slate-400 text-[11px] block flex items-center gap-1">
                  <Clock className="w-3 h-3 text-sky-400" /> Placement Window
                </span>
                <strong className="text-white font-bold text-sm mt-0.5 block">90 - 120 Days</strong>
              </div>
              <div>
                <span className="text-slate-400 text-[11px] block flex items-center gap-1">
                  <DollarSign className="w-3 h-3 text-sky-400" /> Referral Advantage
                </span>
                <strong className="text-sky-300 font-bold text-sm mt-0.5 block">Direct ATS Bypass</strong>
              </div>
            </div>

            {/* Matched Enterprise Hirers */}
            <div>
              <span className="text-[11px] font-semibold text-slate-400 block mb-2 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-sky-400" /> Hiring Companies in our Network:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedTrack.topCompanies.map((c) => (
                  <span key={c} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-white border border-white/10">
                    {c}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Action CTA Button */}
          <div className="mt-8 pt-4">
            <button
              onClick={handleClaim}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-sky-600 hover:from-sky-300 hover:to-sky-500 py-3.5 px-6 font-bold text-xs text-slate-950 shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Claim Your Customized Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-2">
              Free 1-on-1 session with a senior software & cloud architect.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
