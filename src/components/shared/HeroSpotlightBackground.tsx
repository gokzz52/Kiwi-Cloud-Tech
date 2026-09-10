'use client';

import React, { useEffect, useRef } from 'react';

interface HeroSpotlightBackgroundProps {
  children?: React.ReactNode;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export default function HeroSpotlightBackground({ children, className = '' }: HeroSpotlightBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Direct DOM spotlight tracking - ZERO React re-renders, preventing any animation interruptions
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !spotlightRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.opacity = '1';
    spotlightRef.current.style.background = `radial-gradient(650px circle at ${x}px ${y}px, rgba(14, 165, 233, 0.08), rgba(2, 132, 199, 0.02) 45%, transparent 70%)`;
  };

  const handleMouseEnter = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0.35';
    }
  };

  // Lightweight continuous network canvas effect (runs on independent loop without interruption)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const particleCount = width < 768 ? 12 : 22;
    const particles: Particle[] = [];
    const colors = ['rgba(14, 165, 233, 0.45)', 'rgba(56, 189, 248, 0.35)', 'rgba(2, 132, 199, 0.3)'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 1,
        color: colors[i % colors.length],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = width < 768 ? 100 : 140;
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.15;
            ctx.strokeStyle = `rgba(14, 165, 233, ${opacity})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Background Decorative Layer */}
      <div className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden" aria-hidden="true">
        {/* Soft Modern Tech Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-sky-50/25 to-[#f8fafc]" />

        {/* Slow Ambient Aurora Orbs */}
        <div className="absolute -top-32 left-1/4 h-[34rem] w-[34rem] rounded-full bg-gradient-to-tr from-sky-400/20 via-cyan-400/15 to-transparent blur-[110px] animate-aurora-1" />
        <div className="absolute top-12 right-12 h-[36rem] w-[36rem] rounded-full bg-gradient-to-bl from-indigo-500/15 via-sky-400/12 to-transparent blur-[120px] animate-aurora-2" />
        <div className="absolute -bottom-24 left-1/3 h-[28rem] w-[32rem] rounded-full bg-gradient-to-t from-teal-400/15 via-cyan-300/10 to-transparent blur-[100px] animate-aurora-3" />

        {/* Fine Technology Dot Grid with Radial Fade Vignette */}
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(#0369a1 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse at 50% 50%, black 40%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 40%, transparent 80%)',
          }}
        />

        {/* Interactive Direct DOM Spotlight Glow (Does not trigger React re-renders) */}
        <div
          ref={spotlightRef}
          className="absolute inset-0 transition-opacity duration-300 pointer-events-none opacity-35"
          style={{
            background: 'radial-gradient(650px circle at 700px 250px, rgba(14, 165, 233, 0.08), rgba(2, 132, 199, 0.02) 45%, transparent 70%)',
          }}
        />

        {/* Lightweight Network Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full pointer-events-none opacity-40"
        />
      </div>

      {children}
    </div>
  );
}
