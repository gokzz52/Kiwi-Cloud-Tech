'use client';

import React from 'react';

interface AmbientAuroraProps {
  className?: string;
  intensity?: 'subtle' | 'vibrant';
  showGrid?: boolean;
}

export default function AmbientAurora({
  className = '',
  intensity = 'vibrant',
  showGrid = true,
}: AmbientAuroraProps) {
  const opacityMultiplier = intensity === 'vibrant' ? 'opacity-100' : 'opacity-60';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none -z-10 ${className}`}
    >
      {/* Subtle Matrix Dot Grid Overlay */}
      {showGrid && (
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(#0284c7 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />
      )}

      {/* Floating Orb 1: Primary Sky & Cyan (Top Center-Left) */}
      <div
        className={`absolute -top-24 left-1/4 h-[32rem] w-[32rem] rounded-full bg-gradient-to-tr from-sky-400/25 via-cyan-400/20 to-transparent blur-[100px] animate-aurora-1 ${opacityMultiplier}`}
      />

      {/* Floating Orb 2: Indigo & Deep Sky (Top Right) */}
      <div
        className={`absolute top-10 right-10 h-[36rem] w-[36rem] rounded-full bg-gradient-to-bl from-indigo-500/20 via-sky-500/15 to-transparent blur-[120px] animate-aurora-2 ${opacityMultiplier}`}
      />

      {/* Floating Orb 3: Mint Teal & Aqua (Bottom Center) */}
      <div
        className={`absolute -bottom-20 left-1/3 h-[28rem] w-[30rem] rounded-full bg-gradient-to-t from-teal-400/20 via-cyan-300/15 to-transparent blur-[90px] animate-aurora-3 ${opacityMultiplier}`}
      />

      {/* Ambient Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[20rem] w-[45rem] bg-gradient-to-r from-sky-400/10 via-cyan-300/10 to-transparent rounded-full blur-[110px]" />
    </div>
  );
}
