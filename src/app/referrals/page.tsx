'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Search, 
  MapPin, 
  DollarSign, 
  Clock
} from 'lucide-react';
import ConsultationModal from '@/components/shared/ConsultationModal';
import { REFERRAL_JOBS } from '@/data/mockData';

export default function ReferralsPage() {
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  const filteredJobs = REFERRAL_JOBS.filter((job) => {
    const matchesSearch = job.company.toLowerCase().includes(search.toLowerCase()) ||
                          job.role.toLowerCase().includes(search.toLowerCase()) ||
                          job.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesType = selectedType === 'All' || job.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleAction = (title: string) => {
    setModalTitle(title);
    setModalOpen(true);
  };

  return (
    <div className="py-12 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Flagship Hero */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-sky-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-sky-800 shadow-xs mb-6">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" /> Kiwi Proprietary Platform
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.12]">
            Skip The ATS Blackhole.{' '}
            <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
              Get Referred Directly By Working Tech Insiders.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Traditional job boards receive 1,000+ generic applicants per opening. Our Referral Marketplace pairs certified engineers with verified employees at top tech companies for guaranteed recruiter visibility.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => handleAction('Candidate Referral Pool Access')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-700 px-8 py-4 text-xs font-bold text-white shadow-md hover:from-sky-600 hover:to-sky-800 transition"
            >
              <span>Get Matched For Referrals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleAction('Referral Provider Application')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-8 py-4 text-xs font-bold text-slate-800 shadow-xs hover:border-sky-600 hover:text-sky-700 transition"
            >
              <span>Join as Referral Provider</span>
            </button>
          </div>
        </div>

        {/* Status Pipeline Visual Tracker */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Transparency First</span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mt-1">Real-Time Referral Lifecycle Tracking</h3>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
              Average turnaround: 4-8 Business Days
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-8">
            {[
              { status: '01. Profile Verified', desc: 'Internal capstone & GitHub review cleared' },
              { status: '02. Matched', desc: 'Employee referrer at target company notified' },
              { status: '03. Submitted', desc: 'Internal referral logged in company portal' },
              { status: '04. Screening', desc: 'HR recruiter schedules technical interview' },
              { status: '05. Offer & Joining', desc: 'Offer finalized & reward points credited' },
            ].map((s) => (
              <div key={s.status} className="p-4 rounded-2xl bg-sky-50/40 border border-sky-100/80">
                <span className="h-2 w-2 rounded-full bg-sky-600 block mb-2" />
                <h4 className="text-xs font-bold text-slate-950">{s.status}</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Referral Positions Board */}
        <div className="mt-16">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-950">Active Referral Openings</h2>
              <p className="text-xs text-slate-500 mt-0.5">Explore roles currently open for internal referral submissions by Kiwi members</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by company or role..."
                  className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-sky-600"
                />
              </div>

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="py-2 px-3 text-xs rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none"
              >
                <option value="All">All Types</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Full-time">On-site</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 relative overflow-hidden">
                        {job.logoUrl ? (
                          <img src={job.logoUrl} alt={job.company} className="h-full w-full object-contain bg-white p-1" />
                        ) : (
                          job.logo
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-950">{job.company}</h4>
                        <span className="text-[10px] text-slate-500">{job.department}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-sky-800 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                      {job.type}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mt-4 leading-snug">
                    {job.role}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{job.experienceRequired}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-bold text-sky-700">
                      <DollarSign className="w-3.5 h-3.5 text-sky-600" />
                      <span>{job.salaryRange}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {job.tags.map((tag) => (
                      <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">
                    <strong className="text-sky-700">{job.verifiedReferrers}</strong> Active Referrers
                  </span>
                  <button
                    onClick={() => handleAction(`Referral for ${job.role} at ${job.company}`)}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition"
                  >
                    Request Referral
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProgram={modalTitle}
        defaultType="Referral Provider"
      />
    </div>
  );
}
