/**
 * Drawer — slide-in panel from left or right side.
 *
 * Renders via ReactDOM.createPortal into document.body.
 * Implements focus trap, scroll lock, Escape key, and backdrop click dismissal.
 * Slide animation via CSS transform; rendered only when open=true.
 *
 * Width: 100% at mobile (<768px), constrained by --drawer-max-width-tablet at ≥768px.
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

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: 'left' | 'right';
  title: string;
  children: React.ReactNode;
  /** Optional sticky footer rendered below the scrollable body (e.g. Apply/Cancel buttons). */
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'full';
  id?: string;
  'data-theme'?: 'professional' | 'gaming' | 'premium';
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Drawer({
  open,
  onClose,
  side = 'right',
  title,
  children,
  footer,
  size = 'md',
  id,
  'data-theme': dataTheme,
}: DrawerProps) {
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

  const sideClasses = side === 'left' ? 'left-0' : 'right-0';
  // Size CSS class controls max-width responsively (full-width on mobile, constrained on tablet+)
  const sizeClass = size !== 'full' ? `drawer-panel-${size}` : '';
  // Slide animation — keyframes defined in index.css; reduced-motion collapsed globally
  const slideStyle: React.CSSProperties = {
    animationName: side === 'left' ? 'pcshop-slide-in-left' : 'pcshop-slide-in-right',
    animationDuration: 'var(--motion-duration-slow)',
    animationTimingFunction: 'var(--motion-easing-out)',
    animationFillMode: 'both',
  };

  const panel = (
    // Outer wrapper: covers the viewport, handles backdrop click
    <div
      className="fixed inset-0 z-modal"
      data-theme={dataTheme}
      onClick={onClose}
    >
      {/* Semi-transparent backdrop layer (decorative, aria-hidden) */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'var(--color-bg-overlay)' }}
        aria-hidden="true"
      />

      {/* Panel — stop propagation so clicks inside don't close the drawer */}
      <div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`absolute top-0 bottom-0 ${sideClasses} ${sizeClass} w-full bg-bg-elevated shadow-dialog flex flex-col`}
        style={slideStyle}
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
            aria-label="Close drawer"
            onClick={onClose}
          >
            <CloseIcon />
          </Button>
        </div>

        {/* Body */}
        <div className="px-6 py-4 flex-1 overflow-y-auto text-body-base text-text-primary">
          {children}
        </div>

        {/* Optional sticky footer (e.g. Apply/Cancel for FilterDrawer) */}
        {footer && (
          <div className="px-6 py-4 border-t border-border-default flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return ReactDOM.createPortal(panel, document.body);
}