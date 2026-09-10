'use client';

import React, { useEffect, useState } from 'react';

export default function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop || document.body.scrollTop;
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

      if (totalHeight > 0) {
        const percentage = Math.min(Math.max((scrollPx / totalHeight) * 100, 0), 100);
        setScrollProgress(percentage);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-sky-400 via-cyan-400 to-sky-600 transition-all duration-75 ease-out shadow-[0_0_12px_rgba(56,189,248,0.75)] relative"
        style={{ width: `${scrollProgress}%` }}
      >
        {/* Subtle glowing leading pulse dot at the tip */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_8px_#38bdf8] opacity-90" />
      </div>
    </div>
  );
}
