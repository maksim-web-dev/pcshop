/**
 * Skeleton — decorative loading placeholder.
 *
 * Always aria-hidden="true" (decorative — the content it replaces provides
 * the semantic meaning once loaded). No role, no tabIndex.
 *
 * Shimmer animation uses `pcshop-shimmer` keyframe defined in index.css.
 * The gradient references --color-bg-skeleton-base and --color-bg-skeleton-highlight
 * tokens via inline style so they respond to theme changes.
 *
 * prefers-reduced-motion is handled globally in index.css (animation-duration: 0.01ms),
 * no component-level handling needed.
 *
 * ui/ component — no store, router, or API knowledge.
 */

import React from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface SkeletonProps {
  variant: 'text' | 'rectangular' | 'circular';
  width?: string | number;
  height?: string | number;
  /** text variant only — number of line elements to render. Default: 1. */
  lines?: number;
  /** Whether to show the shimmer animation. Default: true. */
  animate?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Skeleton({
  variant,
  width,
  height,
  lines = 1,
  animate = true,
}: SkeletonProps) {
  const animatedStyle: React.CSSProperties = {
    backgroundImage: `linear-gradient(
      90deg,
      var(--color-bg-skeleton-base) 25%,
      var(--color-bg-skeleton-highlight) 50%,
      var(--color-bg-skeleton-base) 75%
    )`,
    backgroundSize: '200% 100%',
    animation: `pcshop-shimmer var(--motion-duration-slow) linear infinite`,
  };

  const staticStyle: React.CSSProperties = {
    backgroundColor: 'var(--color-bg-skeleton-base)',
  };

  const style = animate ? animatedStyle : staticStyle;

  const dimensionStyle: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  // Apply default dimensions when not specified
  if (variant === 'circular') {
    if (!dimensionStyle.width) dimensionStyle.width = '2.5rem';
    if (!dimensionStyle.height) dimensionStyle.height = '2.5rem';
  } else if (variant === 'rectangular' && !dimensionStyle.height) {
    dimensionStyle.height = '1rem';
  } else if (variant === 'text' && !dimensionStyle.height) {
    dimensionStyle.height = '1em';
  }

  if (variant === 'text' && lines > 1) {
    return (
      <span aria-hidden="true" className="block space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <span
            key={i}
            className="block rounded-card"
            style={{
              ...style,
              ...dimensionStyle,
              // Last line is 75% wide to look natural
              width: i === lines - 1 && !width ? '75%' : dimensionStyle.width,
            }}
          />
        ))}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`block rounded-card${variant === 'circular' ? ' rounded-full' : ''}`}
      style={{ ...style, ...dimensionStyle }}
    />
  );
}