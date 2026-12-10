import { useEffect } from 'react';

// Per-selector counters ensure inert survives overlapping modals.
const inertCounts = new Map<string, number>();

/**
 * Applies the HTML `inert` attribute to a background element while a modal is
 * open. Reference-counted so overlapping modals don't remove inert prematurely.
 */
export function useInert(active: boolean, selector = '#root') {
  useEffect(() => {
    if (!active) return;

    const el = document.querySelector(selector);
    if (!el) return;

    const count = (inertCounts.get(selector) ?? 0) + 1;
    inertCounts.set(selector, count);
    if (count === 1) {
      el.setAttribute('inert', '');
    }

    return () => {
      const next = Math.max(0, (inertCounts.get(selector) ?? 0) - 1);
      if (next === 0) {
        el.removeAttribute('inert');
        inertCounts.delete(selector);
      } else {
        inertCounts.set(selector, next);
      }
    };
  }, [active, selector]);
}