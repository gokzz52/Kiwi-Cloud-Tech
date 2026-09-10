'use client';

import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import { TESTIMONIALS, HIRING_PARTNERS, STATS } from '@/data/mockData';

export default function SuccessStoriesPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          pill="Proof of Impact"
          title="Verifiable Alumni Transformations &"
          highlight="Placement Track Record"
          description="Every student below started with ambition and determination. Through our rigorous mentor-led training and Employee Referral Marketplace, they stepped directly into top tech companies."
        />

        {/* Stats Row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="p-6 rounded-3xl bg-white border border-slate-200 text-center shadow-xs">
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">{stat.value}</p>
              <p className="text-xs font-bold text-slate-700 mt-1">{stat.label}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{stat.subtext}</p>
            </div>
          ))}
        </div>

        {/* Detailed Alumni Reviews Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((alumni) => (
            <div
              key={alumni.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
                    {alumni.hike}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-sky-600" />
                    <span>Verified LinkedIn Alum</span>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-medium">Previous Role</span>
                    <strong className="text-slate-800">{alumni.pastRole}</strong>
                    <p className="text-[11px] text-slate-500">at {alumni.previousCompany}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-sky-600 shrink-0" />
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 block uppercase font-medium">Placed Role</span>
                    <strong className="text-sky-700">{alumni.role}</strong>
                    <p className="text-[11px] font-semibold text-slate-900">at {alumni.company}</p>
                  </div>
                </div>

                <p className="mt-5 text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{alumni.story}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                    {alumni.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-950">{alumni.name}</h4>
                    <p className="text-xs text-slate-500">Track: {alumni.track}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Top Hiring Companies Cloud */}
        <div className="mt-20 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Enterprise Network</span>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-1">Where Kiwi Alumni Work Today</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl mx-auto">
            From hyper-growth unicorns to Fortune 500 tech leaders, our alumni power critical engineering pipelines.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {HIRING_PARTNERS.map((p) => (
              <div key={p.name} className="h-18 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center p-3 font-bold text-xs text-slate-800">
                {p.logoText}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
