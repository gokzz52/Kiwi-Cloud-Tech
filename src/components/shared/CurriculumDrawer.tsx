'use client';

import React from 'react';
import { 
  X, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Layers, 
  FolderGit2, 
  Briefcase, 
  Download,
  QrCode
} from 'lucide-react';
import { Course } from '@/types';

interface CurriculumDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
  onEnroll: (courseTitle: string) => void;
  onPay?: (course: Course) => void;
}

export default function CurriculumDrawer({
  isOpen,
  onClose,
  course,
  onEnroll,
  onPay
}: CurriculumDrawerProps) {
  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-300 border-l border-slate-200"
      >
        {/* Top Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
          
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold border border-sky-400/30">
                <Sparkles className="w-3.5 h-3.5" /> {course.category} • {course.tag}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-2.5 tracking-tight text-white leading-snug">
                {course.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition shrink-0"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 py-2.5 px-3.5 rounded-xl bg-white/5 border border-white/10 text-xs">
            <div>
              <span className="text-slate-400 text-[10px] block uppercase font-medium flex items-center gap-1">
                <Clock className="w-3 h-3 text-sky-400" /> Duration
              </span>
              <strong className="text-white text-xs mt-0.5 block">{course.duration}</strong>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block uppercase font-medium flex items-center gap-1">
                <Calendar className="w-3 h-3 text-sky-400" /> Format
              </span>
              <strong className="text-white text-xs mt-0.5 block">{course.mode}</strong>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block uppercase font-medium flex items-center gap-1">
                <Layers className="w-3 h-3 text-sky-400" /> Target Level
              </span>
              <strong className="text-white text-xs mt-0.5 block">{course.level}</strong>
            </div>
          </div>
        </div>

        {/* Scrollable Curriculum Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 text-xs text-slate-700">
          
          {/* Overview */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Program Overview</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Module by Module Detailed Syllabus */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-sky-600" /> Comprehensive Syllabus Modules
              </h4>
              <span className="text-[11px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                {course.modules.length} Core Modules
              </span>
            </div>

            <div className="space-y-3">
              {course.modules.map((mod, idx) => (
                <div 
                  key={idx} 
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300 transition shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-800 text-[11px] font-bold">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <strong className="text-xs sm:text-sm font-bold text-slate-950 block">
                        {mod.title}
                      </strong>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {mod.topics.map((topic, tidx) => (
                          <span 
                            key={tidx}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-[11px]"
                          >
                            <CheckCircle2 className="w-3 h-3 text-sky-600" /> {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-World Capstone Projects */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-1.5">
              <FolderGit2 className="w-4 h-4 text-sky-600" /> Production Capstone Projects (GitHub Deliverables)
            </h4>
            <div className="space-y-2.5">
              {course.realWorldProjects.map((proj, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-sky-100 bg-sky-50/50 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs text-slate-900">{proj}</strong>
                    <p className="text-[11px] text-slate-500 mt-0.5">Code-reviewed by Senior Architects & showcased directly in your Referral Portfolio.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Tools Covered */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5">
              Tools & Technologies Mastered
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {course.skills.map((skill) => (
                <span 
                  key={skill}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-medium border border-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Career Roles Targeted */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2.5 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-sky-600" /> Target Job Roles
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {course.careerRoles.map((role) => (
                <span 
                  key={role}
                  className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & Upcoming Batch Strip */}
          <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] text-sky-400 uppercase font-bold tracking-wider block">Upcoming Cohort</span>
              <strong className="text-xs sm:text-sm text-white">{course.upcomingBatch}</strong>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Tuition Fee</span>
                <span className="text-sm font-black text-white">
                  ₹{(course.priceINR || 24999).toLocaleString('en-IN')}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-1 rounded-lg">
                Limited Seats
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Fixed Action Bar */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-2.5 shrink-0">
          {onPay && (
            <button
              onClick={() => {
                onClose();
                onPay(course);
              }}
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer group"
            >
              <QrCode className="w-4 h-4 text-emerald-200 group-hover:scale-110 transition-transform" />
              <span>Enroll & Pay via UPI QR</span>
            </button>
          )}

          <button
            onClick={() => {
              onClose();
              onEnroll(course.title);
            }}
            className="w-full sm:w-auto py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Consult</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              onClose();
              onEnroll(`${course.title} Syllabus PDF Download`);
            }}
            className="w-full sm:w-auto py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-600" />
            <span>PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
}
