/**
 * Button — primary interactive control.
 *
 * Uses aria-disabled="true" (not HTML disabled) so CTA buttons retain focus.
 * When disabled or loading:
 *   - aria-disabled="true" is set
 *   - onClick is suppressed (also prevents form submission)
 *   - Space/Enter keyboard events are blocked
 * Gaming gradient is applied via CSS custom property inheritance: --btn-primary-gradient
 * is set to 'none' in :root/professional/premium and to the gradient in [data-theme="gaming"].
 * .btn-primary reads var(--btn-primary-gradient) — no ancestor selector used.
 *
 * ui/ component — no store, router, or API knowledge.
 */

import React from 'react';
import { Spinner } from './Spinner';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  'aria-label'?: string;
  className?: string;
}

// ── Class maps ────────────────────────────────────────────────────────────────

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'min-h-[44px] min-w-[44px] px-3 text-body-sm',
  md: 'min-h-[44px] min-w-[44px] px-4 text-body-base',
  lg: 'min-h-[48px] min-w-[44px] px-6 text-body-lg',
};

const VARIANT_CLASSES: Record<ButtonProps['variant'], string> = {
  primary: 'bg-action-primary text-action-fg rounded-button hover:bg-action-hover active:bg-action-active',
  secondary: 'bg-transparent text-action-secondary-fg border border-action-secondary-border rounded-button hover:bg-action-secondary-hover',
  ghost: 'bg-transparent text-text-primary rounded-button hover:bg-bg-secondary',
};

const DISABLED_CLASSES =
  'cursor-not-allowed bg-action-disabled-bg text-action-disabled-fg hover:bg-action-disabled-bg active:bg-action-disabled-bg border-transparent rounded-button';

// ── Component ─────────────────────────────────────────────────────────────────

export function Button({
  variant,
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  onClick,
  children,
  'aria-label': ariaLabel,
  className = '',
}: ButtonProps) {
  const isInactive = disabled || loading;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isInactive) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isInactive && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
    }
  };

  const spinnerSize = size === 'lg' ? 'md' : 'sm';

  const baseClasses = [
    'inline-flex items-center justify-center gap-2',
    variant === 'primary' ? 'font-cta font-cta-weight text-transform-display' : 'font-body font-body-weight',
    'transition-colors duration-fast ease-base',
    SIZE_CLASSES[size],
    variant === 'primary' ? 'btn-primary' : '',
    isInactive ? DISABLED_CLASSES : VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      aria-disabled={isInactive ? 'true' : undefined}
      aria-busy={loading ? 'true' : undefined}
      aria-label={ariaLabel}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={baseClasses}
    >
      {loading && (
        <Spinner size={spinnerSize} aria-hidden={true} />
      )}
      {loading && <span className="sr-only">Loading</span>}
      {leadingIcon && !loading && (
        <span aria-hidden="true" className="inline-flex items-center">
          {leadingIcon}
        </span>
      )}
      <span>{children}</span>
      {trailingIcon && !loading && (
        <span aria-hidden="true" className="inline-flex items-center">
          {trailingIcon}
        </span>
      )}
    </button>
  );
}