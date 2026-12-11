/**
 * useFocusTrap — focus trap hook for modal dialogs and drawers.
 *
 * When isActive becomes true:
 *   - Saves document.activeElement as the restore target
 *   - Moves focus to the first focusable element inside the container (or the container itself)
 *   - Adds a keydown handler that cycles Tab/Shift+Tab within the container
 *
 * When isActive becomes false:
 *   - Restores focus to the saved element
 *
 * Side-effect only hook — returns nothing.
 */

import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE_SELECTORS = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS)).filter(
    (el) =>
      !el.closest('[hidden]') &&
      el.offsetParent !== null &&
      getComputedStyle(el).visibility !== 'hidden',
  );
}

export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  isActive: boolean,
): void {
  const savedFocusRef = useRef<Element | null>(null);

  useEffect(() => {
    if (!isActive) return;

    // Save the currently focused element so we can restore it on close
    savedFocusRef.current = document.activeElement;

    // Focus the first focusable element, or the container if none exist
    const container = containerRef.current;
    if (container) {
      const focusable = getFocusableElements(container);
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        container.focus();
      }
    }

    function handleKeyDown(e: KeyboardEvent): void {
      if (e.key !== 'Tab') return;
      const currentContainer = containerRef.current;
      if (!currentContainer) return;

      const focusable = getFocusableElements(currentContainer);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        // Shift+Tab: backward
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // Tab: forward
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      // Restore focus on deactivation OR on unmount while active.
      // Deferred via setTimeout so sibling effect cleanups (e.g. useInert removing
      // the `inert` attribute from #root) run first — otherwise focus() on an inert
      // element is a no-op.
      const saved = savedFocusRef.current;
      savedFocusRef.current = null;
      if (saved && 'focus' in saved) {
        setTimeout(() => {
          (saved as HTMLElement).focus();
        }, 0);
      }
    };
  }, [isActive, containerRef]);
}