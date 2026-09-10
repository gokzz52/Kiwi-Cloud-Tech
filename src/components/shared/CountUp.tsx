'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  end?: number;
  value?: string | number;
  duration?: number; // in ms, default 2000
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export default function CountUp({
  end,
  value,
  duration = 2000,
  decimals,
  prefix = '',
  suffix = '',
  className = '',
}: CountUpProps) {
  // Parse target number, prefix, and suffix from string value if needed
  let targetNumber = end ?? 0;
  let detectedSuffix = suffix;
  let detectedPrefix = prefix;
  let detectedDecimals = decimals ?? 0;

  if (value !== undefined) {
    if (typeof value === 'number') {
      targetNumber = value;
    } else {
      // e.g. "550+", "94.2%", "$120k"
      const match = value.match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
      if (match) {
        if (!prefix && match[1]) detectedPrefix = match[1];
        targetNumber = parseFloat(match[2]);
        if (decimals === undefined && match[2].includes('.')) {
          detectedDecimals = match[2].split('.')[1].length;
        }
        if (!suffix && match[3]) detectedSuffix = match[3];
      }
    }
  }

  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();

          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Butter-smooth cubic-bezier / quartic ease out
            const easeOut = 1 - Math.pow(1 - progress, 4);
            const currentVal = easeOut * targetNumber;

            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(targetNumber);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [duration, targetNumber, hasAnimated]);

  const formattedValue = hasAnimated
    ? count.toFixed(detectedDecimals)
    : '0';

  return (
    <span ref={ref} className={`tabular-nums transition-opacity duration-300 ${className}`}>
      {detectedPrefix}
      {formattedValue}
      {detectedSuffix}
    </span>
  );
}
