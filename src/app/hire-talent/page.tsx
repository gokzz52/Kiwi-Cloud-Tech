'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Code, 
  Clock, 
  DollarSign
} from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import ConsultationModal from '@/components/shared/ConsultationModal';

export default function HireTalentPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="py-12 sm:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          pill="Recruiter Gateway"
          title="Hire Pre-Vetted, Day-1 Ready"
          highlight="Software & Cloud Engineers"
          description="Cut down on 40+ hours of first-round screening. Our graduates have cleared rigorous production-grade capstones in AWS, DevOps, Next.js, and AI."
        />

        {/* Hero Banner */}
        <div 
          data-reveal="up"
          data-reveal-delay="50"
          className="mt-12 rounded-3xl bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Zero Placement Commission</span>
            <h3 className="text-2xl sm:text-3xl font-bold">Looking to hire for immediate engineering openings?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Receive a curated shortlist of evaluated candidates matching your exact tech stack within 24 hours.
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="shrink-0 px-8 py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 font-bold text-xs text-white shadow-lg transition flex items-center justify-center gap-2"
          >
            <span>Request Candidate Profiles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Pillars of Kiwi Talent */}
        <div 
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          data-reveal-group
          data-reveal-stagger="75"
        >
          {[
            {
              title: 'Rigorous Vetting',
              desc: 'Candidates are assessed on real production code, containerized builds, and API scalability, not just theoretical MCQs.',
              icon: ShieldCheck
            },
            {
              title: 'Zero Hiring Fees',
              desc: 'No percentage-of-CTC placement fees for standard direct hiring drives. Scale your team without recruitment agency overhead.',
              icon: DollarSign
            },
            {
              title: 'Immediate Onboarding',
              desc: 'Graduates are available for immediate joining across remote, hybrid, or on-site positions in Bangalore, Chennai, Hyderabad, and Pune.',
              icon: Clock
            },
            {
              title: 'Live GitHub Codebases',
              desc: 'Review verifiable Git commit histories, automated CI/CD workflows, and deployed projects before you even schedule an interview.',
              icon: Code
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} data-reveal="up" className="p-6 rounded-3xl border border-slate-200 bg-white shadow-xs h-full">
                <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-base text-slate-950">{item.title}</h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Talent Pools by Tech Stack */}
        <div 
          data-reveal="up"
          data-reveal-delay="70"
          className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm"
        >
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Talent Profiles</span>
            <h3 className="text-2xl font-bold text-slate-950 mt-1">Available Talent Pools Ready For Deployment</h3>
            <p className="text-xs text-slate-500 mt-1">Select the engineering discipline your organization is actively staffing.</p>
          </div>

          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-reveal-group
            data-reveal-stagger="80"
          >
            
            <div data-reveal="up" className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 h-full">
              <span className="text-[11px] font-bold text-sky-800 bg-sky-100/70 px-2.5 py-0.5 rounded-full uppercase">
                High Volume
              </span>
              <h4 className="text-lg font-bold text-slate-950 mt-3">Cloud & DevOps Engineers</h4>
              <p className="text-xs text-slate-600 mt-2">Proficient in AWS, Docker, Kubernetes, Terraform IaC, Linux, Jenkins/GitHub Actions CI/CD.</p>
              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-700">

                <span>Avg. CTC: ₹6 - ₹16 LPA</span>
                <span className="text-sky-700">45+ Available</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[11px] font-bold text-sky-800 bg-sky-100/70 px-2.5 py-0.5 rounded-full uppercase">
                Product Ready
              </span>
              <h4 className="text-lg font-bold text-slate-950 mt-3">Full Stack Engineers</h4>
              <p className="text-xs text-slate-600 mt-2">Proficient in Next.js, React 19, TypeScript, Node.js, PostgreSQL, Prisma ORM, Redis, Tailwind.</p>
              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Avg. CTC: ₹6 - ₹14 LPA</span>
                <span className="text-sky-700">60+ Available</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[11px] font-bold text-sky-800 bg-sky-100/70 px-2.5 py-0.5 rounded-full uppercase">
                AI Specialized
              </span>
              <h4 className="text-lg font-bold text-slate-950 mt-3">AI & Data Engineers</h4>
              <p className="text-xs text-slate-600 mt-2">Proficient in Python, LangChain, Vector Databases, RAG architectures, SQL, Power BI DAX.</p>
              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Avg. CTC: ₹8 - ₹18 LPA</span>
                <span className="text-sky-700">30+ Available</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProgram="Talent Acquisition Shortlist Request"
        defaultType="Hire Talent"
      />
    </div>
  );
}
