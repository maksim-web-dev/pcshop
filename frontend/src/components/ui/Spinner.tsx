/**
 * Spinner — loading indicator.
 *
 * Uses the pcshop-spin keyframe defined in index.css.
 * prefers-reduced-motion is handled globally by index.css (animation-duration: 0.01ms).
 *
 * When aria-hidden={true}, the component is decorative — no role, no visible label span.
 * This is intended for use inside Button loading state.
 */

import React from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'inline' | 'overlay';
  'aria-label'?: string;
  'aria-hidden'?: boolean;
}

// ── Size map ──────────────────────────────────────────────────────────────────

const SIZE_CLASSES: Record<NonNullable<SpinnerProps['size']>, string> = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

// ── Visually hidden helper (inline to avoid external dependency) ──────────────

const visuallyHiddenStyle: React.CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: '0',
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  whiteSpace: 'nowrap',
  border: '0',
};

// ── Spinner styles ────────────────────────────────────────────────────────────

const spinnerStyle: React.CSSProperties = {
  border: '2px solid transparent',
  borderTopColor: 'var(--color-action-primary-bg)',
  borderRadius: '50%',
  animation: 'pcshop-spin var(--motion-duration-slow) linear infinite',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function Spinner({
  size = 'md',
  variant = 'inline',
  'aria-label': ariaLabel = 'Loading',
  'aria-hidden': ariaHidden,
}: SpinnerProps) {
  const sizeClass = SIZE_CLASSES[size];

  const spinnerEl = (
    <div
      className={`flex-shrink-0 ${sizeClass}`}
      style={spinnerStyle}
    />
  );

  if (variant === 'overlay') {
    return (
      <div
        role={ariaHidden ? undefined : 'status'}
        aria-hidden={ariaHidden ? true : undefined}
        className="fixed inset-0 z-modal flex items-center justify-center"
        style={{ backgroundColor: 'var(--color-bg-overlay)' }}
      >
        {spinnerEl}
        {!ariaHidden && (
          <span style={visuallyHiddenStyle}>{ariaLabel}</span>
        )}
      </div>
    );
  }

  // inline variant
  return (
    <span
      role={ariaHidden ? undefined : 'status'}
      aria-hidden={ariaHidden ? true : undefined}
      className="inline-flex items-center justify-center flex-shrink-0"
    >
      <div
        className={`${sizeClass}`}
        style={spinnerStyle}
      />
      {!ariaHidden && (
        <span style={visuallyHiddenStyle}>{ariaLabel}</span>
      )}
    </span>
  );
}