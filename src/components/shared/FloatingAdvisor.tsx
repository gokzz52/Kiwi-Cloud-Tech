'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  ArrowRight,
  RotateCcw
} from 'lucide-react';

export default function FloatingAdvisor() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [chatLog, setChatLog] = useState<{ sender: 'user' | 'bot'; text: string; actionLink?: string; actionText?: string }[]>([
    {
      sender: 'bot',
      text: 'Hello! I am your Kiwi AI Career Advisor. Whether you are looking to upskill in Cloud DevOps, Generative AI, Full Stack, or get referred to top tech companies, I can help you choose the right roadmap.'
    }
  ]);

  // Position & Dragging State
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const dragRef = useRef<{
    startX: number;
    startY: number;
    initialX: number;
    initialY: number;
    hasMoved: boolean;
  } | null>(null);

  // Initialize position on mount (client-side)
  useEffect(() => {
    setIsMounted(true);
    const getInitialPosition = () => {
      const isMobile = window.innerWidth < 768;
      const defaultX = window.innerWidth - (isMobile ? 72 : 80);
      const defaultY = window.innerHeight - (isMobile ? 110 : 88);

      try {
        const saved = localStorage.getItem('kiwi_advisor_pos_v2');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
            const clampedX = Math.max(16, Math.min(window.innerWidth - 72, parsed.x));
            const clampedY = Math.max(16, Math.min(window.innerHeight - 72, parsed.y));
            return { x: clampedX, y: clampedY };
          }
        }
      } catch {
        // Fallback to default
      }
      return { x: defaultX, y: defaultY };
    };

    setPosition(getInitialPosition());

    const handleResize = () => {
      setPosition((prev) => {
        if (!prev) return null;
        const isMobile = window.innerWidth < 768;
        const clampedX = Math.max(16, Math.min(window.innerWidth - (isMobile ? 72 : 80), prev.x));
        const clampedY = Math.max(16, Math.min(window.innerHeight - (isMobile ? 110 : 88), prev.y));
        return { x: clampedX, y: clampedY };
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const resetPosition = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window === 'undefined') return;
    const isMobile = window.innerWidth < 768;
    const defaultX = window.innerWidth - (isMobile ? 72 : 80);
    const defaultY = window.innerHeight - (isMobile ? 110 : 88);
    const pos = { x: defaultX, y: defaultY };
    setPosition(pos);
    setHasInteracted(false);
    try {
      localStorage.removeItem('kiwi_advisor_pos_v2');
      localStorage.removeItem('kiwi_advisor_pos');
    } catch {}
  };

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (!position) return;

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y,
      hasMoved: false,
    };

    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || typeof window === 'undefined') return;

    const deltaX = e.clientX - dragRef.current.startX;
    const deltaY = e.clientY - dragRef.current.startY;
    const distance = Math.hypot(deltaX, deltaY);

    if (distance > 5) {
      if (!dragRef.current.hasMoved) {
        dragRef.current.hasMoved = true;
        setIsDragging(true);
        setHasInteracted(true);
      }

      const isMobile = window.innerWidth < 768;
      const newX = Math.max(12, Math.min(window.innerWidth - (isMobile ? 68 : 72), dragRef.current.initialX + deltaX));
      const newY = Math.max(12, Math.min(window.innerHeight - (isMobile ? 80 : 72), dragRef.current.initialY + deltaY));
      setPosition({ x: newX, y: newY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}

    const wasDragged = dragRef.current.hasMoved;
    dragRef.current = null;

    setHasInteracted(true);

    if (wasDragged) {
      if (position) {
        try {
          localStorage.setItem('kiwi_advisor_pos_v2', JSON.stringify(position));
        } catch {}
      }
      setTimeout(() => setIsDragging(false), 50);
    } else {
      setIsDragging(false);
      setIsOpen((prev) => !prev);
    }
  };

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    let recommendation = '';
    let link = '/programs';
    let linkText = 'View Recommended Track';

    if (role === 'Student / Fresher') {
      recommendation = 'For freshers and recent college graduates, our Full Stack Web Engineering (Next.js & Node) or Cloud DevOps Architect track offers the highest placement volume, starting packages from ₹8-18 LPA, and direct employee referrals.';
      link = '/programs#fullstack';
    } else if (role === 'Working in Support/QA') {
      recommendation = 'Transitioning from non-dev or support roles? Cloud DevOps & AWS or Software Automation QA are the top choices. Over 45% of our alumni made this exact leap, averaging a 140% salary hike.';
      link = '/programs#aws-devops';
    } else if (role === 'Software Engineer') {
      recommendation = 'Already in tech? Advance to high-ticket roles with our Generative AI & LLM Systems bootcamp or Senior Cloud Solutions Architect track.';
      link = '/programs#genai';
    } else {
      recommendation = 'Looking for employee referrals to top MNCs? Explore our Referral Marketplace with active opportunities across AWS, Microsoft, Deloitte, Google, and more.';
      link = '/referrals';
      linkText = 'Browse Active Referrals';
    }

    setChatLog((prev) => [
      ...prev,
      { sender: 'user', text: `I am a ${role}. What do you recommend?` },
      { sender: 'bot', text: recommendation, actionLink: link, actionText: linkText }
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg = query;
    setQuery('');
    
    // Quick automated bot logic
    let botReply = "Thank you for reaching out! A senior mentor from Kiwi Cloud Tech can review your resume and offer personalized career guidance.";
    let link = '/contact?type=advisor';
    let linkText = 'Schedule 1-on-1 Mentorship';

    const lower = userMsg.toLowerCase();
    if (lower.includes('referral') || lower.includes('refer')) {
      botReply = "Our Referral Marketplace connects eligible graduates directly with verified internal employees at Amazon, Microsoft, Swiggy, and 120+ partners once you clear capstones!";
      link = '/referrals';
      linkText = 'Explore Referral Hub';
    } else if (lower.includes('fee') || lower.includes('cost') || lower.includes('price')) {
      botReply = "All our programs feature flexible EMI options (0% interest) and merit-based scholarships up to 25%. You can speak with our admissions advisor for the exact breakdown.";
      link = '/contact?type=scholarship';
      linkText = 'Check Scholarship Eligibility';
    } else if (lower.includes('placement') || lower.includes('job') || lower.includes('guarantee')) {
      botReply = "We provide dedicated placement support with unlimited interview opportunities, AI resume optimization, mock technical rounds, and internal referrals until you are placed.";
      link = '/success-stories';
      linkText = 'View Placement Records';
    }

    setChatLog((prev) => [
      ...prev,
      { sender: 'user', text: userMsg },
      { sender: 'bot', text: botReply, actionLink: link, actionText: linkText }
    ]);
  };

  // Compute smart positioning for the chat drawer based on the button position
  const getDrawerStyle = (): React.CSSProperties => {
    if (!position || typeof window === 'undefined') {
      return { bottom: '88px', right: '20px' };
    }

    const isMobile = window.innerWidth < 640;
    if (isMobile) {
      return {
        left: '12px',
        right: '12px',
        bottom: '80px',
        width: 'calc(100vw - 24px)',
        maxHeight: '75vh',
      };
    }

    const drawerWidth = 400;
    const drawerHeight = 520;
    const style: React.CSSProperties = {};

    // Horizontal placement
    if (position.x > window.innerWidth / 2) {
      const rightVal = Math.max(16, window.innerWidth - (position.x + 56));
      style.right = `${rightVal}px`;
    } else {
      const leftVal = Math.max(16, position.x);
      style.left = `${leftVal}px`;
    }

    // Vertical placement
    if (position.y > window.innerHeight / 2) {
      const bottomVal = Math.max(16, window.innerHeight - position.y + 12);
      style.bottom = `${bottomVal}px`;
    } else {
      const topVal = Math.max(16, position.y + 64);
      style.top = `${topVal}px`;
    }

    return style;
  };

  // Determine pill tooltip placement (left of button if button is on right, right if on left)
  const isButtonOnRight = !position || typeof window === 'undefined' || position.x > window.innerWidth / 2;

  return (
    <>
      {/* Draggable Button - exactly 56x56 fixed coordinate box */}
      <div 
        style={
          position && isMounted
            ? {
                left: `${position.x}px`,
                top: `${position.y}px`,
                touchAction: 'none',
              }
            : undefined
        }
        className={`${
          isMounted && position
            ? 'fixed z-50 select-none'
            : 'fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-50'
        }`}
      >
        {/* The 56x56 Action Button with Drag Handler */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className={`group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-sky-600 via-sky-500 to-sky-400 text-white shadow-[0_12px_35px_rgba(14,165,233,0.45)] ring-4 ring-white cursor-grab active:cursor-grabbing hover:scale-105 active:scale-95 transition-all ${
            isDragging ? 'scale-110 shadow-[0_20px_50px_rgba(14,165,233,0.6)] ring-sky-300' : ''
          }`}
          role="button"
          tabIndex={0}
          aria-label="Kiwi AI Career Advisor"
          title="Kiwi AI Career Advisor (Click to chat, drag to move)"
        >
          {isOpen ? (
            <X className="h-6 w-6 pointer-events-none" />
          ) : (
            <Bot className="h-7 w-7 pointer-events-none animate-pulse" />
          )}

          {/* Online green indicator - perched on corner as a classic online status badge */}
          {!hasInteracted && !isOpen && (
            <span className="absolute -top-0.5 -right-0.5 z-10 flex h-3.5 w-3.5 pointer-events-none">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white shadow-sm"></span>
            </span>
          )}

          {/* Floating Callout Pill */}
          {!isOpen && !isDragging && (
            <div 
              onClick={(e) => {
                e.stopPropagation();
                setHasInteracted(true);
                setIsOpen(true);
              }}
              className={`hidden md:flex items-center gap-2 bg-white/95 text-slate-800 text-xs font-semibold py-2 px-3.5 rounded-full shadow-lg border border-sky-100 backdrop-blur-md hover:border-sky-300 transition-all cursor-pointer hover:shadow-xl group absolute top-1/2 -translate-y-1/2 whitespace-nowrap ${
                isButtonOnRight ? 'right-full mr-3' : 'left-full ml-3'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-600 group-hover:rotate-12 transition-transform" />
              <span>Need career or referral advice?</span>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Chat/Advisor Drawer */}
      {isOpen && (
        <div 
          style={getDrawerStyle()}
          className="fixed z-50 w-[94vw] sm:w-[400px] h-[520px] max-h-[75vh] rounded-3xl border border-sky-900/15 bg-white shadow-[0_25px_60px_rgba(15,23,42,0.22)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 text-white p-4 flex items-center justify-between select-none">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold">
                  Kiwi AI Career Advisor
                </p>
                <p className="text-[11px] text-sky-300/80 flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block" />
                  Online • Instant Program & Referral Matching
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={resetPosition}
                title="Reset button position to default"
                className="text-slate-400 hover:text-sky-300 p-1.5 rounded-lg hover:bg-white/10 transition"
                aria-label="Reset position"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition"
                aria-label="Close Advisor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Filter Selection */}
          <div className="bg-sky-50/60 p-3 border-b border-sky-100 text-xs">
            <p className="font-semibold text-sky-950 mb-2">Select your current stage for tailored recommendations:</p>
            <div className="grid grid-cols-2 gap-1.5">
              {['Student / Fresher', 'Working in Support/QA', 'Software Engineer', 'Need Job Referral'].map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleSelect(role)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-left transition border ${
                    selectedRole === role
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50/50'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {chatLog.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-sky-600 text-white rounded-br-none'
                      : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200/70'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actionLink && (
                  <a
                    href={msg.actionLink}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 hover:text-sky-800 bg-sky-50 border border-sky-200 px-3 py-1.5 rounded-xl transition"
                  >
                    {msg.actionText} <ArrowRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex gap-2 items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about batch timings, referrals..."
              className="flex-1 text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-sky-600"
            />
            <button
              type="submit"
              className="bg-sky-600 hover:bg-sky-500 text-white p-2.5 rounded-xl transition"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
