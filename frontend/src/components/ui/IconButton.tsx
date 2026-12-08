/**
 * IconButton — compact icon-only button.
 *
 * Uses HTML `disabled` attribute (not aria-disabled) — icon buttons don't need
 * to stay in the focus order when disabled.
 * Requires an explicit aria-label for accessibility.
 *
 * ui/ component — no store, router, or API knowledge.
 */

import React from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface IconButtonProps {
  'aria-label': string;
  icon: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
  className?: string;
}

// ── Class maps ────────────────────────────────────────────────────────────────

const SIZE_CLASSES: Record<NonNullable<IconButtonProps['size']>, string> = {
  sm: 'min-h-[44px] min-w-[44px]',
  md: 'min-h-[44px] min-w-[44px]',
  lg: 'min-h-[48px] min-w-[48px]',
};

const ICON_SIZE_CLASSES: Record<NonNullable<IconButtonProps['size']>, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

const VARIANT_CLASSES: Record<NonNullable<IconButtonProps['variant']>, string> = {
  default: 'bg-bg-elevated text-text-primary rounded-button hover:bg-bg-secondary active:bg-action-active',
  ghost: 'bg-transparent text-text-primary rounded-button hover:bg-bg-secondary active:bg-bg-secondary',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function IconButton({
  'aria-label': ariaLabel,
  icon,
  size = 'md',
  variant = 'default',
  disabled = false,
  onClick,
  type = 'button',
  'aria-expanded': ariaExpanded,
  'aria-controls': ariaControls,
  className = '',
}: IconButtonProps) {
  const baseClasses = [
    'inline-flex items-center justify-center',
    'transition-colors duration-fast ease-base',
    'disabled:cursor-not-allowed disabled:opacity-50',
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      disabled={disabled}
      onClick={onClick}
      className={baseClasses}
    >
      <span
        aria-hidden="true"
        className={`flex items-center justify-center ${ICON_SIZE_CLASSES[size]}`}
      >
        {icon}
      </span>
    </button>
  );
}