/**
 * Dialog — modal overlay component.
 *
 * Renders via ReactDOM.createPortal into document.body.
 * Implements focus trap, scroll lock, Escape key, and backdrop click dismissal.
 * Rendered only when open=true (no exit animation complexity).
 *
 * ui/ component — no store, router, or API knowledge.
 */

import React, { useId, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Button } from './Button';
import { CloseIcon } from './icons';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useInert } from '../../hooks/useInert';

// ── Types ─────────────────────────────────────────────────────────────────────

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  'aria-describedby'?: string;
  'data-theme'?: 'professional' | 'gaming' | 'premium';
}

// ── Size map ──────────────────────────────────────────────────────────────────

const SIZE_MAX_WIDTH: Record<NonNullable<DialogProps['size']>, string> = {
  sm: '320px',
  md: 'var(--dialog-max-width)',
  lg: '640px',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  size = 'md',
  'aria-describedby': ariaDescribedby,
  'data-theme': dataTheme,
}: DialogProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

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

  const maxWidth = SIZE_MAX_WIDTH[size];

  const panel = (
    // Outer wrapper: positions over viewport, handles backdrop click
    <div
      className="fixed inset-0 z-modal flex items-center justify-center p-4"
      data-theme={dataTheme}
      onClick={onClose}
    >
      {/* Semi-transparent backdrop layer (decorative, aria-hidden) */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'var(--color-bg-overlay)' }}
        aria-hidden="true"
      />

      {/* Panel — stop propagation so clicks inside don't close the dialog */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={ariaDescribedby}
        className="relative bg-bg-elevated shadow-dialog rounded-card w-full flex flex-col max-h-[85vh]"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-default">
          <h2
            id={titleId}
            className="text-heading-sm font-heading text-text-heading m-0"
          >
            {title}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <CloseIcon />
          </Button>
        </div>

        {/* Body */}
        <div className="px-6 py-4 flex-1 overflow-y-auto text-body-base text-text-primary">
          {children}
        </div>

        {/* Footer — only rendered when actions provided */}
        {actions && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border-default">
            {actions}
          </div>
        )}
      </div>
    </div>
  );

  return ReactDOM.createPortal(panel, document.body);
}