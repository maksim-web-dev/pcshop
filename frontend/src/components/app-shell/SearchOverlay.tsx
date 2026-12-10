/**
 * SearchOverlay — full-screen search modal for Gaming desktop and all mobile/tablet viewports.
 *
 * Renders via ReactDOM.createPortal into document.body.
 * Implements focus trap, scroll lock, Escape key, and backdrop click dismissal.
 * Owns its own input element — not a wrapper of SearchInput.
 *
 * app-shell/ component — no store, router, or API knowledge.
 */

import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { SearchIcon, CloseIcon } from '../ui/icons';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useInert } from '../../hooks/useInert';

// ── Types ─────────────────────────────────────────────────────────────────────

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  initialQuery?: string;
  onSubmit: (query: string) => void;
  'data-theme'?: 'professional' | 'gaming' | 'premium';
}

// ── Component ─────────────────────────────────────────────────────────────────

export function SearchOverlay({
  open,
  onClose,
  initialQuery = '',
  onSubmit,
  'data-theme': dataTheme,
}: SearchOverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(initialQuery);

  useFocusTrap(panelRef, open);
  useScrollLock(open);
  useInert(open);

  // Escape key handler
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent): void {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent): void {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSubmit(trimmed);
      onClose();
    }
  }

  const overlay = (
    // Outer: full-screen, handles backdrop click; data-theme scopes CSS tokens in portal
    <div
      className="fixed inset-0 z-modal flex items-start justify-center pt-16 px-4"
      data-theme={dataTheme}
      onClick={onClose}
    >
      {/* Semi-transparent backdrop (decorative) */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'var(--color-bg-overlay)' }}
        aria-hidden="true"
      />

      {/* Panel — stop propagation so clicks inside don't close the overlay */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="relative bg-bg-elevated shadow-dialog rounded-card w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <div className="flex items-center gap-2 p-3">
          {/* Search form with its own input */}
          <form
            role="search"
            onSubmit={handleSubmit}
            className="flex-1 relative flex items-center"
          >
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none w-5 h-5 flex items-center justify-center">
              <SearchIcon />
            </span>
            <input
              type="search"
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className={[
                'w-full h-11 pl-10 pr-4',
                'bg-bg-input border border-border-interactive',
                'rounded-input text-body-base text-text-primary',
                'placeholder:text-text-muted',
                'focus:outline-none focus:border-border-active focus:ring-2 focus:ring-focus-ring focus:ring-offset-0',
                '[&::-webkit-search-cancel-button]:appearance-none',
              ].join(' ')}
            />
          </form>

          {/* Close button — w-11/h-11 meets 44×44px minimum touch target */}
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className={[
              'flex-shrink-0 w-11 h-11',
              'flex items-center justify-center',
              'text-text-muted hover:text-text-primary',
              'rounded-sm',
            ].join(' ')}
          >
            <CloseIcon />
          </button>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(overlay, document.body);
}