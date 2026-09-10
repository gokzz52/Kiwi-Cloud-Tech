'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollRevealManager() {
  const pathname = usePathname();

  useEffect(() => {
    // 1. Accessibility: Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = mediaQuery.matches;

    // Helper: Reveal element immediately
    const revealImmediate = (el: HTMLElement) => {
      el.classList.add('is-revealed', 'reveal-done');
    };

    if (prefersReducedMotion) {
      document.querySelectorAll<HTMLElement>('[data-reveal], .reveal-init').forEach(revealImmediate);
      return;
    }

    // 2. Set up IntersectionObserver with responsive margin
    const observerCallback: IntersectionObserverCallback = (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;

          // Add revealed class to trigger CSS transition
          el.classList.add('is-revealed');

          // Retrieve duration and delay to clean up will-change afterwards
          const delayStr = el.style.getPropertyValue('--reveal-delay') || 
                           window.getComputedStyle(el).getPropertyValue('--reveal-delay') || 
                           '0ms';
          const delayMs = parseFloat(delayStr) || 0;
          const totalTime = 700 + delayMs;

          setTimeout(() => {
            el.classList.add('reveal-done');
          }, totalTime);

          // One-time reveal: Stop observing this element
          obs.unobserve(el);
        }
      });
    };

    const isMobile = window.innerWidth < 640;
    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      // On mobile trigger slightly earlier so scrolling feels fast and continuous
      rootMargin: isMobile ? '0px 0px -30px 0px' : '0px 0px -55px 0px',
      threshold: 0.05,
    });

    // Helper: Initialize reveal elements and staggered groups
    const registerRevealElements = () => {
      // 1. Staggered groups: automatically distribute delays to children
      const groups = document.querySelectorAll<HTMLElement>('[data-reveal-group]');
      groups.forEach((group) => {
        const step = parseInt(group.getAttribute('data-reveal-stagger') || '75', 10);
        const children = group.querySelectorAll<HTMLElement>(':scope > [data-reveal], :scope > * > [data-reveal], :scope > .reveal-item');
        
        children.forEach((child, index) => {
          if (!child.hasAttribute('data-reveal')) {
            child.setAttribute('data-reveal', 'up');
          }
          if (!child.style.getPropertyValue('--reveal-delay') && !child.getAttribute('data-reveal-delay')) {
            const delay = Math.min(index * step, 450); // Cap at 450ms so user never waits too long
            child.style.setProperty('--reveal-delay', `${delay}ms`);
          }
        });
      });

      // 2. Observe all unrevealed reveal elements
      const targets = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed), .reveal-init:not(.is-revealed)');
      
      targets.forEach((target) => {
        // Custom delay attribute support: data-reveal-delay="120"
        const customDelay = target.getAttribute('data-reveal-delay');
        if (customDelay && !target.style.getPropertyValue('--reveal-delay')) {
          target.style.setProperty('--reveal-delay', `${customDelay}ms`);
        }

        // Custom duration attribute support: data-reveal-duration="500"
        const customDuration = target.getAttribute('data-reveal-duration');
        if (customDuration && !target.style.getPropertyValue('--reveal-duration')) {
          target.style.setProperty('--reveal-duration', `${customDuration}ms`);
        }

        // Check if element is already within the initial viewport (e.g. hero section)
        const rect = target.getBoundingClientRect();
        const isInInitialViewport = rect.top < window.innerHeight && rect.bottom > 0;

        if (isInInitialViewport) {
          // Add a tiny micro-delay so page render paints first, then smoothly reveals
          const initialDelay = parseFloat(target.style.getPropertyValue('--reveal-delay')) || 0;
          setTimeout(() => {
            target.classList.add('is-revealed');
            setTimeout(() => target.classList.add('reveal-done'), 700 + initialDelay);
          }, 30 + initialDelay);
        } else {
          observer.observe(target);
        }
      });
    };

    // Initial registration
    registerRevealElements();

    // 3. Watch for DOM mutations (e.g. filtering courses, switching tabs, dynamically loaded cards)
    const mutationObserver = new MutationObserver(() => {
      registerRevealElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
