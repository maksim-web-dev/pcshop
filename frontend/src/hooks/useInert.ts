import { useEffect } from 'react';

/**
 * Applies the HTML `inert` attribute to a background element while a modal
 * (drawer, dialog) is open, preventing keyboard/screen reader access to content
 * behind the modal.
 *
 * The portal target (document.body child) is NOT affected because portal content
 * lives outside of selector. This ensures the modal content remains interactive.
 */
export function useInert(active: boolean, selector = '#root') {
  useEffect(() => {
    if (!active) return;
    const el = document.querySelector(selector);
    if (!el) return;
    el.setAttribute('inert', '');
    return () => {
      el.removeAttribute('inert');
    };
  }, [active, selector]);
}