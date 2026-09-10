import React from 'react';

interface SectionHeadingProps {
  pill: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'center' | 'left';
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  pill,
  title,
  highlight,
  description,
  align = 'center',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div 
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} ${className}`}
      data-reveal-group
      data-reveal-stagger="65"
    >
      <div 
        data-reveal="down"
        data-reveal-delay="0"
        className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-sky-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-sky-700"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-pulse" />
        {pill}
      </div>

      <h2 
        data-reveal="up"
        data-reveal-delay="65"
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-[1.15] ${dark ? 'text-white' : 'text-slate-950'}`}
      >
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p 
          data-reveal="up"
          data-reveal-delay="130"
          className={`mt-4 text-base sm:text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

