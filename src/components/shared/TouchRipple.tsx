'use client';

import { useEffect } from 'react';

/**
 * TouchRipple Component
 * 
 * Provides tactile, butter-smooth micro-glow ripple feedback on tap/click
 * specifically calibrated for mobile touch interactions and modern pointer devices.
 * 
 * Expands a luminous cyan/sky liquid wave outward from the exact fingertip contact coordinate.
 */
export default function TouchRipple() {
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let startX = 0;
    let startY = 0;
    let activeRipple: HTMLElement | null = null;

    const handlePointerDown = (e: PointerEvent) => {
      // Ignore right-clicks
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      const target = (e.target as HTMLElement | null)?.closest?.(
        'button, a, [role="button"], input[type="submit"], input[type="button"], .spotlight-card, .touch-ripple-target'
      ) as HTMLElement | null;

      if (!target || target.hasAttribute('data-no-ripple')) return;

      // Keep track of touch origin to cancel if the user is scrolling/swiping
      startX = e.clientX;
      startY = e.clientY;

      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Radius needed to cover from touch point to furthest corner
      const maxDim = Math.max(rect.width, rect.height);
      const diameter = maxDim * 2.2;

      // Ensure parent container has positioning and overflow containment
      const computed = window.getComputedStyle(target);
      if (computed.position === 'static') {
        target.style.position = 'relative';
      }
      if (computed.overflow !== 'hidden') {
        target.style.overflow = 'hidden';
      }

      const ripple = document.createElement('span');
      ripple.className = 'touch-ripple-effect';
      ripple.style.width = `${diameter}px`;
      ripple.style.height = `${diameter}px`;
      ripple.style.left = `${x - diameter / 2}px`;
      ripple.style.top = `${y - diameter / 2}px`;

      target.appendChild(ripple);
      activeRipple = ripple;

      const cleanUp = () => {
        if (ripple.parentElement) {
          ripple.remove();
        }
        if (activeRipple === ripple) {
          activeRipple = null;
        }
      };

      ripple.addEventListener('animationend', cleanUp, { once: true });
      setTimeout(cleanUp, 700);
    };

    const handlePointerMove = (e: PointerEvent) => {
      // If user moved more than 10px (i.e., dragging/scrolling on mobile), fade out early
      if (activeRipple) {
        const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (dist > 12) {
          activeRipple.style.opacity = '0';
          activeRipple.style.transition = 'opacity 150ms ease-out';
          setTimeout(() => {
            activeRipple?.remove();
            activeRipple = null;
          }, 150);
        }
      }
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return null;
}
