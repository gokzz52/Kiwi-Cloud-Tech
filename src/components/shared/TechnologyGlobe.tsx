'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Brain, Cloud, Code2, BarChart3, ShieldCheck } from 'lucide-react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface TechCardData {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  hoverBorder: string;
  // Desktop connection anchor coordinates in percent
  anchorX: number;
  anchorY: number;
  desktopClass: string;
  floatClass: string;
}

const TECH_CARDS: TechCardData[] = [
  {
    id: 'ai',
    name: 'AI / ML',
    subtitle: 'Neural Nets • LLMs',
    icon: Brain,
    iconBg: 'bg-purple-50',
    iconBorder: 'border-purple-200/60',
    iconColor: 'text-purple-600',
    hoverBorder: 'hover:border-purple-400',
    anchorX: 50,
    anchorY: 10,
    desktopClass: 'top-1 sm:top-2 left-1/2 -translate-x-1/2',
    floatClass: 'animate-float-1',
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    subtitle: 'AWS • K8s • CI/CD',
    icon: Cloud,
    iconBg: 'bg-sky-50',
    iconBorder: 'border-sky-200/60',
    iconColor: 'text-sky-600',
    hoverBorder: 'hover:border-sky-400',
    anchorX: 18,
    anchorY: 24,
    desktopClass: 'top-14 sm:top-16 -left-2 sm:-left-6',
    floatClass: 'animate-float-2',
  },
  {
    id: 'fullstack',
    name: 'Full Stack',
    subtitle: 'Next.js • Node',
    icon: Code2,
    iconBg: 'bg-cyan-50',
    iconBorder: 'border-cyan-200/60',
    iconColor: 'text-cyan-600',
    hoverBorder: 'hover:border-cyan-400',
    anchorX: 82,
    anchorY: 24,
    desktopClass: 'top-14 sm:top-16 -right-2 sm:-right-6',
    floatClass: 'animate-float-3',
  },
  {
    id: 'data',
    name: 'Data Science',
    subtitle: 'Python • Power BI',
    icon: BarChart3,
    iconBg: 'bg-amber-50',
    iconBorder: 'border-amber-200/60',
    iconColor: 'text-amber-600',
    hoverBorder: 'hover:border-amber-400',
    anchorX: 18,
    anchorY: 68,
    desktopClass: 'bottom-11 sm:bottom-14 -left-2 sm:-left-6',
    floatClass: 'animate-float-4',
  },
  {
    id: 'cyber',
    name: 'Cybersecurity',
    subtitle: 'Zero-Trust • Cloud',
    icon: ShieldCheck,
    iconBg: 'bg-emerald-50',
    iconBorder: 'border-emerald-200/60',
    iconColor: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-400',
    anchorX: 82,
    anchorY: 68,
    desktopClass: 'bottom-11 sm:bottom-14 -right-2 sm:-right-6',
    floatClass: 'animate-float-5',
  },
];

export default function TechnologyGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mouseOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Track cursor coordinates without triggering React re-renders or interrupting animations
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMouseMove = (e: MouseEvent) => {
      if (mediaQuery.matches) return;
      const { innerWidth, innerHeight } = window;
      mouseOffsetRef.current = {
        x: (e.clientX - innerWidth / 2) / (innerWidth / 2),
        y: (e.clientY - innerHeight / 2) / (innerHeight / 2),
      };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3D Canvas Network Globe - uninterrupted animation loop with empty dependency array
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resizeCanvas = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 420;
      height = rect.height || 420;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Generate 74 nodes on a sphere using Fibonacci spiral
    const NODE_COUNT = 74;
    const nodes: Point3D[] = [];
    const sphereRadius = Math.min(width, height) * 0.38;

    for (let i = 0; i < NODE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      nodes.push({
        x: sphereRadius * Math.sin(phi) * Math.cos(theta),
        y: sphereRadius * Math.sin(phi) * Math.sin(theta),
        z: sphereRadius * Math.cos(phi),
      });
    }

    // Two tilted orbital rings
    const ring1Points: Point3D[] = [];
    const ring2Points: Point3D[] = [];
    const RING_STEPS = 64;
    const r1 = sphereRadius * 1.22;
    const r2 = sphereRadius * 1.34;
    const tilt1 = 0.45;
    const tilt2 = -0.58;

    for (let i = 0; i < RING_STEPS; i++) {
      const a = (i / RING_STEPS) * Math.PI * 2;
      ring1Points.push({
        x: r1 * Math.cos(a),
        y: r1 * Math.sin(a) * Math.cos(tilt1),
        z: r1 * Math.sin(a) * Math.sin(tilt1),
      });
      ring2Points.push({
        x: r2 * Math.cos(a) * Math.cos(tilt2) - r2 * Math.sin(a) * 0.1,
        y: r2 * Math.sin(a),
        z: r2 * Math.cos(a) * Math.sin(tilt2),
      });
    }

    let baseRotY = 0;
    const baseRotX = 0.22;
    let curTiltX = 0;
    let curTiltY = 0;
    let packet1Progress = 0;
    let packet2Progress = 0.5;

    // Multipliers for parallax cards
    const cardMultipliers = [
      { x: 4, y: 5 },
      { x: -5, y: 4 },
      { x: 5, y: 4 },
      { x: -5, y: 5 },
      { x: 5, y: -5 },
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const focalLength = 380;

      // Smooth damped mouse reactivity read directly from ref without re-triggering React
      const mOffset = mouseOffsetRef.current;
      const targetTiltY = mOffset.x * 0.25;
      const targetTiltX = -mOffset.y * 0.2;
      curTiltY += (targetTiltY - curTiltY) * 0.05;
      curTiltX += (targetTiltX - curTiltX) * 0.05;

      // Update card parallax transforms directly on DOM nodes for butter-smooth 60fps
      if (!prefersReducedMotion) {
        cardElementsRef.current.forEach((el, idx) => {
          if (!el) return;
          const mult = cardMultipliers[idx % cardMultipliers.length];
          el.style.transform = `translate3d(${mOffset.x * mult.x}px, ${mOffset.y * mult.y}px, 0)`;
        });
      }

      const rotY = baseRotY + curTiltY;
      const rotX = baseRotX + curTiltX;

      const project = (p: Point3D) => {
        const x1 = p.x * Math.cos(rotY) + p.z * Math.sin(rotY);
        const z1 = -p.x * Math.sin(rotY) + p.z * Math.cos(rotY);

        const y2 = p.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = p.y * Math.sin(rotX) + z1 * Math.cos(rotX);

        const scale = focalLength / (focalLength + z2);
        return {
          px: centerX + x1 * scale,
          py: centerY + y2 * scale,
          scale,
          z: z2,
        };
      };

      // Draw core glow circle
      const coreGrad = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, sphereRadius * 0.95);
      coreGrad.addColorStop(0, 'rgba(14, 165, 233, 0.09)');
      coreGrad.addColorStop(0.55, 'rgba(2, 132, 199, 0.035)');
      coreGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, sphereRadius * 0.95, 0, Math.PI * 2);
      ctx.fill();

      const projectedNodes = nodes.map(project);

      // Draw connection lines
      const maxDist = sphereRadius * 0.52;
      const maxDistSq = maxDist * maxDist;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq) {
            const p1 = projectedNodes[i];
            const p2 = projectedNodes[j];

            const avgZ = (p1.z + p2.z) / 2;
            const normDepth = (avgZ + sphereRadius) / (2 * sphereRadius);
            const distRatio = 1 - Math.sqrt(distSq) / maxDist;

            if (normDepth > 0.15) {
              const alpha = Math.max(0, distRatio * (0.05 + normDepth * 0.32));
              ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
              ctx.lineWidth = Math.max(0.4, (0.5 + normDepth * 0.7) * p1.scale);
              ctx.beginPath();
              ctx.moveTo(p1.px, p1.py);
              ctx.lineTo(p2.px, p2.py);
              ctx.stroke();
            }
          }
        }
      }

      // Draw nodes
      const sortedNodes = [...projectedNodes].sort((a, b) => a.z - b.z);

      for (const p of sortedNodes) {
        const normZ = (p.z + sphereRadius) / (2 * sphereRadius);
        const radius = Math.max(1, (1.2 + normZ * 2.2) * p.scale);

        if (normZ > 0.45) {
          ctx.fillStyle = `rgba(14, 165, 233, ${0.4 + normZ * 0.55})`;
          ctx.beginPath();
          ctx.arc(p.px, p.py, radius, 0, Math.PI * 2);
          ctx.fill();

          if (normZ > 0.65) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.beginPath();
            ctx.arc(p.px, p.py, radius * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          ctx.fillStyle = `rgba(56, 189, 248, ${0.1 + normZ * 0.25})`;
          ctx.beginPath();
          ctx.arc(p.px, p.py, Math.max(0.8, radius * 0.75), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render Orbital Rings
      const drawRing = (ringPoints: Point3D[], packetProg: number, colorRgb: string) => {
        const projRing = ringPoints.map(project);
        ctx.beginPath();
        for (let i = 0; i < projRing.length; i++) {
          const pt = projRing[i];
          if (i === 0) ctx.moveTo(pt.px, pt.py);
          else ctx.lineTo(pt.px, pt.py);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(${colorRgb}, 0.16)`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        const idx = Math.floor(packetProg * projRing.length) % projRing.length;
        const packet = projRing[idx];
        if (packet) {
          const normZ = (packet.z + sphereRadius * 1.3) / (2.6 * sphereRadius);
          const pAlpha = 0.35 + normZ * 0.6;
          ctx.fillStyle = `rgba(${colorRgb}, ${pAlpha * 0.4})`;
          ctx.beginPath();
          ctx.arc(packet.px, packet.py, 5 * packet.scale, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255, 255, 255, ${pAlpha})`;
          ctx.beginPath();
          ctx.arc(packet.px, packet.py, 2.2 * packet.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      drawRing(ring1Points, packet1Progress, '14, 165, 233');
      drawRing(ring2Points, packet2Progress, '6, 182, 212');

      if (!prefersReducedMotion) {
        baseRotY += 0.0032;
        packet1Progress = (packet1Progress + 0.0028) % 1;
        packet2Progress = (packet2Progress + 0.0022) % 1;
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animId);
    };
  }, []); // Empty dependency array ensures animation is never interrupted

  return (
    <div className="w-full flex flex-col items-center select-none">
      {/* Self-contained subtle float & dash flow keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes subtleFloat1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes subtleFloat2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3.5px); }
        }
        @keyframes subtleFloat3 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3.5px); }
        }
        @keyframes subtleFloat4 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes subtleFloat5 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2.5px); }
        }
        @keyframes dataFlow {
          from { stroke-dashoffset: 20; }
          to { stroke-dashoffset: 0; }
        }
        .animate-float-1 { animation: subtleFloat1 6.2s ease-in-out infinite; }
        .animate-float-2 { animation: subtleFloat2 7.5s ease-in-out infinite; }
        .animate-float-3 { animation: subtleFloat3 7.2s ease-in-out infinite; }
        .animate-float-4 { animation: subtleFloat4 8.0s ease-in-out infinite; }
        .animate-float-5 { animation: subtleFloat5 6.9s ease-in-out infinite; }
        .animate-dash-flow { animation: dataFlow 14s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .animate-float-1, .animate-float-2, .animate-float-3, .animate-float-4, .animate-float-5, .animate-dash-flow {
            animation: none !important;
          }
        }
      `}} />

      {/* Main Container for Globe + Desktop Constellation */}
      <div
        ref={containerRef}
        className="relative mx-auto flex items-center justify-center w-full max-w-[370px] sm:max-w-[400px] lg:max-w-[420px] aspect-square"
      >
        {/* Soft Ambient Radial Backdrop */}
        <div 
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-radial from-sky-400/15 via-cyan-400/8 to-transparent blur-3xl" 
          aria-hidden="true"
        />

        {/* 3D Network Globe Canvas */}
        <canvas
          ref={canvasRef}
          className="relative z-10 w-full h-full block cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D AI and Cloud Technology Network Globe"
          role="img"
        />

        {/* SUBTLE CENTRAL DIGITAL CORE LABEL */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-25">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md border shadow-xs transition-all duration-300 ${
              hoveredCard
                ? 'border-sky-400 ring-2 ring-sky-400/20 shadow-sky-500/15'
                : 'border-slate-200/90'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-slate-800">
              CAREER ARCHITECTURE
            </span>
          </div>
        </div>

        {/* DESKTOP SVG CONNECTOR LINES: 5 Technologies -> Central Core */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full z-15 hidden sm:block overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="connGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          {TECH_CARDS.map((card) => {
            const isHovered = hoveredCard === card.id;
            return (
              <g key={`conn-${card.id}`}>
                {/* Thin animated dashed data connection */}
                <line
                  x1="50%"
                  y1="50%"
                  x2={`${card.anchorX}%`}
                  y2={`${card.anchorY}%`}
                  stroke="url(#connGrad)"
                  strokeWidth={isHovered ? 1.5 : 0.85}
                  strokeDasharray="4 6"
                  strokeOpacity={isHovered ? 0.85 : 0.22}
                  className="transition-all duration-300 animate-dash-flow"
                />
                {/* Micro anchor terminal node */}
                <circle
                  cx={`${card.anchorX}%`}
                  cy={`${card.anchorY}%`}
                  r={isHovered ? 3 : 2}
                  fill={isHovered ? '#0ea5e9' : '#38bdf8'}
                  fillOpacity={isHovered ? 0.9 : 0.4}
                  className="transition-all duration-300"
                />
              </g>
            );
          })}
        </svg>

        {/* DESKTOP CONSTELLATION: 5 Connected Technology Cards */}
        {TECH_CARDS.map((card, index) => {
          const Icon = card.icon;
          const isHovered = hoveredCard === card.id;

          return (
            <div
              key={card.id}
              ref={(el) => { cardElementsRef.current[index] = el; }}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group absolute ${card.desktopClass} z-20 transition-transform duration-75 ease-out hidden sm:block will-change-transform`}
            >
              {/* Floating inner container with independent float motion */}
              <div className={`${card.floatClass} transition-all duration-200`}>
                <div
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/88 backdrop-blur-md border shadow-xs transition-all duration-300 cursor-default ${
                    isHovered
                      ? 'border-sky-400 shadow-md shadow-sky-500/10 -translate-y-1'
                      : 'border-slate-200/85 hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg ${card.iconBg} ${card.iconColor} flex items-center justify-center border ${card.iconBorder} transition-transform duration-200 ${
                      isHovered ? 'scale-110 brightness-110' : ''
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-900 leading-none">
                      {card.name}
                    </div>
                    <div className="text-[10px] font-medium text-slate-500 mt-0.5 whitespace-nowrap">
                      {card.subtitle}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MOBILE RESPONSIVE LAYOUT: 5 Technology Cards in Compact 2-Column Grid */}
      <div className="sm:hidden mt-3 w-full max-w-[340px] mx-auto grid grid-cols-2 gap-2">
        {TECH_CARDS.map((card) => {
          const Icon = card.icon;
          const isLast = card.id === 'cyber';

          return (
            <div
              key={`mob-${card.id}`}
              className={`p-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-xs flex items-center gap-2 text-left ${
                isLast ? 'col-span-2 justify-center' : ''
              }`}
            >
              <div
                className={`w-5 h-5 rounded-md ${card.iconBg} ${card.iconColor} flex items-center justify-center border ${card.iconBorder} shrink-0`}
              >
                <Icon className="w-3 h-3" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-slate-900 leading-none truncate">
                  {card.name}
                </div>
                <div className="text-[9.5px] font-medium text-slate-500 mt-0.5 truncate">
                  {card.subtitle}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
