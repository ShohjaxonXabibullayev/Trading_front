'use client';

import { useEffect } from 'react';

/**
 * useScrollReveal
 * Finds all `.reveal` elements in the DOM and observes them.
 * When they enter the viewport, adds `.revealed` class to trigger CSS transition.
 * Call once at the top level (layout or page).
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07, rootMargin: '0px 0px -50px 0px' }
    );

    // Observe all .reveal elements currently in the DOM
    const observe = () => {
      document.querySelectorAll('.reveal:not(.revealed)').forEach((el) => {
        observer.observe(el);
      });
    };

    // Initial pass
    observe();

    // Also observe any dynamically added elements (for client-side rendering)
    const mutationObserver = new MutationObserver(observe);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
