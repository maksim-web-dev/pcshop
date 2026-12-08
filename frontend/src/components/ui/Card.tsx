/**
 * Card — flexible container with optional interactive behavior.
 *
 * Static card: no tabIndex, no role override, no keyboard handlers.
 * Interactive card (onClick provided): role="button", tabIndex={0}, keyboard
 * handlers for Enter and Space activation.
 *
 * IMPORTANT: When `as="article"` or `as="section"` with `onClick`, the
 * `role="button"` override removes the element from landmark navigation.
 * For landmark-preserving interactive cards, use a static Card with an
 * interactive button/link inside as a child.
 *
 * Hover shadow applies only to interactive cards (spec: hover shadow signals
 * clickability, not decoration).
 *
 * ui/ component — no store, router, or API knowledge.
 */

import React from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

type CardProps =
  | {
      children: React.ReactNode;
      as?: 'article' | 'section' | 'div' | 'li';
      className?: string;
      onClick?: undefined;
      'aria-label'?: string;
    }
  | {
      children: React.ReactNode;
      as?: 'article' | 'section' | 'div' | 'li';
      className?: string;
      onClick: () => void;
      /** Required when onClick is provided — interactive card must have an accessible name. */
      'aria-label': string;
    };

// ── Component ─────────────────────────────────────────────────────────────────

export function Card({
  children,
  as,
  className = '',
  onClick,
  'aria-label': ariaLabel,
}: CardProps) {
  const Tag = (as ?? 'div') as React.ElementType;
  const isInteractive = !!onClick;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  const classes = [
    'bg-bg-card border border-border-default rounded-card shadow-card',
    isInteractive
      ? 'cursor-pointer transition-shadow duration-base ease-base hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2'
      : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag
      className={classes}
      onClick={isInteractive ? onClick : undefined}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      role={isInteractive ? 'button' : undefined}
      aria-label={isInteractive ? ariaLabel : undefined}
    >
      {children}
    </Tag>
  );
}