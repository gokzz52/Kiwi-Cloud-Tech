'use client';

import React, { useState, useEffect } from 'react';
import { 
  Cloud, 
  Cpu, 
  Code2, 
  BarChart3, 
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';

export default function HeroInteractiveVisual() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleMouseMove = (e: MouseEvent) => {
      if (mediaQuery.matches) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      setMouseOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxSlow = reducedMotion 
    ? {} 
    : { transform: `translate3d(${mouseOffset.x * 5}px, ${mouseOffset.y * 5}px, 0)` };

  const parallaxReverse = reducedMotion 
    ? {} 
    : { transform: `translate3d(${-mouseOffset.x * 6}px, ${-mouseOffset.y * 6}px, 0)` };

  return (
    <div className="relative mt-12 w-full max-w-4xl mx-auto select-none">
      
      {/* Ambient Central Glow behind visualization */}
      <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-gradient-to-r from-sky-400/15 via-cyan-400/20 to-indigo-400/15 blur-3xl rounded-full" />

      {/* Elevated Floating Technology Orbit Strip (Desktop / Tablet) */}
      <div className="hidden sm:flex items-center justify-center gap-3 mb-4 flex-wrap">
        <div 
          style={parallaxSlow} 
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs text-xs font-bold text-slate-800 transition-all duration-300 hover:border-sky-300 hover:shadow-sm"
        >
          <div className="w-4 h-4 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
            <Cloud className="w-3 h-3" />
          </div>
          <span>AWS Cloud &amp; DevOps</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>

        <div 
          style={parallaxReverse} 
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs text-xs font-bold text-slate-800 transition-all duration-300 hover:border-purple-300 hover:shadow-sm"
        >
          <div className="w-4 h-4 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
            <Cpu className="w-3 h-3" />
          </div>
          <span>GenAI &amp; PyTorch LLMs</span>
          <span className="text-[9.5px] text-purple-600 font-extrabold bg-purple-50 px-1 py-0.5 rounded">RAG</span>
        </div>

        <div 
          style={parallaxSlow} 
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs text-xs font-bold text-slate-800 transition-all duration-300 hover:border-indigo-300 hover:shadow-sm"
        >
          <div className="w-4 h-4 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Code2 className="w-3 h-3" />
          </div>
          <span>Next.js 15 &amp; Node.js</span>
        </div>

        <div 
          style={parallaxReverse} 
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs text-xs font-bold text-slate-800 transition-all duration-300 hover:border-amber-300 hover:shadow-sm"
        >
          <div className="w-4 h-4 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
            <BarChart3 className="w-3 h-3" />
          </div>
          <span>Python &amp; Power BI</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>

      {/* Central Enterprise Pipeline Glassmorphic Card */}
      <div className="relative rounded-2xl border border-sky-900/10 bg-white/90 p-4 sm:p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_12px_40px_rgba(14,165,233,0.1)]">
        
        {/* Top Telemetry Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 sm:pb-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-bold text-slate-800">Kiwi Architecture Pipeline</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 font-medium hidden sm:inline">Active Production Stacks</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 text-[11px] font-semibold text-slate-500">
            <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/70 text-slate-700">Live Sandboxes</span>
            <span className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200/70 text-sky-800">Direct ATS Drives</span>
          </div>
        </div>

        {/* 3 Connected Stage Nodes */}
        <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 relative">
          
          {/* Stage 1 Node */}
          <div className="group relative rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-all duration-200 hover:border-sky-400 hover:bg-white hover:shadow-xs text-left">
            <div className="flex items-center justify-between text-[10.5px] font-bold text-sky-700 uppercase tracking-wider mb-1.5">
              <span>Stage 01</span>
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            </div>
            <h4 className="text-sm font-bold text-slate-950">
              Live Architecture Labs
            </h4>
            <p className="text-[11px] text-slate-600 mt-1 leading-snug">
              Hands-on AWS sandboxes, Kubernetes clusters &amp; real microservices.
            </p>
          </div>

          {/* Stage 2 Node */}
          <div className="group relative rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-all duration-200 hover:border-cyan-400 hover:bg-white hover:shadow-xs text-left">
            <div className="flex items-center justify-between text-[10.5px] font-bold text-cyan-700 uppercase tracking-wider mb-1.5">
              <span>Stage 02</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
            </div>
            <h4 className="text-sm font-bold text-slate-950">
              Production Capstones
            </h4>
            <p className="text-[11px] text-slate-600 mt-1 leading-snug">
              Multi-tier deployable GitHub repositories reviewed 1-on-1 by architects.
            </p>
          </div>

          {/* Stage 3 Node */}
          <div className="group relative rounded-xl border border-sky-200/80 bg-sky-50/40 p-3.5 transition-all duration-200 hover:border-sky-500 hover:bg-white hover:shadow-xs text-left">
            <div className="flex items-center justify-between text-[10.5px] font-bold text-emerald-700 uppercase tracking-wider mb-1.5">
              <span>Stage 03</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>
            <h4 className="text-sm font-bold text-slate-950">
              Employee Referrals
            </h4>
            <p className="text-[11px] text-slate-600 mt-1 leading-snug">
              Direct insider referral submissions bypass automated resume filters.
            </p>
          </div>
        </div>

        {/* Micro Tech Tags Strip on Mobile */}
        <div className="sm:hidden mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-600">
          <span className="px-2 py-0.5 rounded-md bg-slate-100">AWS / K8s</span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100">GenAI &amp; LLMs</span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100">Next.js 15</span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100">Python / Power BI</span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">100+ Hiring Partners</span>
        </div>

      </div>

    </div>
  );
}
