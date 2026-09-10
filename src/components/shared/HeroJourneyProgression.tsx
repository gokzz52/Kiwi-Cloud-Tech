'use client';

import React, { useEffect, useState } from 'react';
import { GraduationCap, Terminal, Award, Rocket, ArrowRight, ChevronRight } from 'lucide-react';

interface Stage {
  id: string;
  step: string;
  label: string;
  desc: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  borderColor: string;
}

const STAGES: Stage[] = [
  {
    id: 'learn',
    step: '01',
    label: 'LEARN',
    desc: 'Live Cohorts',
    icon: GraduationCap,
    iconColor: 'text-sky-600',
    iconBg: 'bg-sky-50 border-sky-200/60',
    borderColor: 'group-hover:border-sky-400',
  },
  {
    id: 'build',
    step: '02',
    label: 'BUILD',
    desc: 'Real Capstones',
    icon: Terminal,
    iconColor: 'text-cyan-600',
    iconBg: 'bg-cyan-50 border-cyan-200/60',
    borderColor: 'group-hover:border-cyan-400',
  },
  {
    id: 'certify',
    step: '03',
    label: 'CERTIFY',
    desc: 'Accredited',
    icon: Award,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50 border-purple-200/60',
    borderColor: 'group-hover:border-purple-400',
  },
  {
    id: 'career',
    step: '04',
    label: 'CAREER',
    desc: 'Direct Referrals',
    icon: Rocket,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50 border-emerald-200/60',
    borderColor: 'group-hover:border-emerald-400',
  },
];

export default function HeroJourneyProgression() {
  const [activeStage, setActiveStage] = useState(0);

  // Gentle sequential progression pulse (cycles 0 -> 1 -> 2 -> 3)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % STAGES.length);
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-[440px] mx-auto mt-1 sm:mt-2 select-none">
      {/* Container with subtle glass treatment */}
      <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-2 sm:p-2.5 shadow-xs backdrop-blur-md">
        
        {/* Header telemetry tag */}
        <div className="flex items-center justify-between px-2 pb-2 mb-1.5 border-b border-slate-100/90 text-[10.5px] font-semibold text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-sky-500" />
            </span>
            <span className="font-bold text-slate-700 tracking-wide">CAREER ARCHITECTURE JOURNEY</span>
          </div>
          <span className="text-[9.5px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200/50">
            Stage 0{activeStage + 1} of 04
          </span>
        </div>

        {/* 4 Connected Stages - Desktop layout (flex horizontal) */}
        <div className="hidden sm:flex items-center justify-between gap-1 relative">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = activeStage === idx;
            const isPassed = activeStage > idx;

            return (
              <React.Fragment key={stage.id}>
                {/* Stage Node */}
                <div
                  className={`group relative flex-1 p-2 rounded-xl border transition-all duration-300 text-left ${
                    isActive
                      ? 'border-sky-400/90 bg-sky-50/70 shadow-xs ring-1 ring-sky-300/40'
                      : isPassed
                      ? 'border-slate-200/80 bg-white/90'
                      : 'border-slate-100 bg-slate-50/50 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-extrabold text-slate-400 group-hover:text-slate-600 tracking-wider">
                      {stage.step}
                    </span>
                    <div
                      className={`w-4 h-4 rounded-md flex items-center justify-center border transition-transform duration-200 group-hover:scale-110 ${stage.iconBg} ${stage.iconColor}`}
                    >
                      <Icon className="w-2.5 h-2.5" />
                    </div>
                  </div>
                  <div className="text-[11px] font-extrabold text-slate-900 leading-none">
                    {stage.label}
                  </div>
                  <div className="text-[9.5px] font-medium text-slate-500 mt-0.5 truncate">
                    {stage.desc}
                  </div>
                </div>

                {/* Connecting Arrow between nodes */}
                {idx < STAGES.length - 1 && (
                  <div className="shrink-0 px-0.5 text-slate-300">
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-colors duration-300 ${
                        isActive ? 'text-sky-500 animate-pulse' : 'text-slate-300'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* 4 Connected Stages - Mobile layout (2x2 grid with connected arrows) */}
        <div className="grid sm:hidden grid-cols-2 gap-2">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = activeStage === idx;

            return (
              <div
                key={stage.id}
                className={`p-2 rounded-xl border transition-all duration-300 text-left ${
                  isActive
                    ? 'border-sky-400 bg-sky-50/70 shadow-xs'
                    : 'border-slate-200/70 bg-white/90'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-bold text-slate-400">
                    {stage.step}
                  </span>
                  <div className={`w-4 h-4 rounded-md flex items-center justify-center border ${stage.iconBg} ${stage.iconColor}`}>
                    <Icon className="w-2.5 h-2.5" />
                  </div>
                </div>
                <div className="text-[11px] font-bold text-slate-900 leading-none">
                  {stage.label}
                </div>
                <div className="text-[9.5px] font-medium text-slate-500 mt-0.5">
                  {stage.desc}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
