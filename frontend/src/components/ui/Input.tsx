/**
 * Input — controlled text input with label, helper text, and error state.
 *
 * Uses native `disabled` attribute. Provides accessible label, error, and helper
 * text associations via aria-describedby. Error is announced as a live region.
 *
 * ui/ component — no store, router, or API knowledge.
 */

import React from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface InputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'search' | 'email' | 'number';
  placeholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  maxLength?: number;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  'aria-describedby'?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Input({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  helperText,
  error,
  disabled = false,
  required = false,
  maxLength,
  leadingIcon,
  trailingIcon,
  'aria-describedby': externalDescribedBy,
}: InputProps) {
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  const generatedDescribedBy = [
    helperText && !error ? helperId : null,
    error ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ');

  const ariaDescribedBy =
    [externalDescribedBy, generatedDescribedBy].filter(Boolean).join(' ') ||
    undefined;

  const inputClasses = [
    'w-full min-h-[44px] px-3 py-2 text-body-base font-body rounded-input',
    'border',
    error ? 'border-status-error-fg' : 'border-border-interactive',
    'focus:outline-none focus:border-border-active focus:ring-2 focus:ring-focus-ring focus:ring-offset-0',
    disabled
      ? 'bg-action-disabled-bg text-action-disabled-fg cursor-not-allowed opacity-75'
      : 'bg-bg-input text-text-primary',
    leadingIcon ? 'pl-10' : '',
    trailingIcon ? 'pr-10' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="text-body-sm font-body text-text-primary"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-status-error-fg">
            {' '}*
          </span>
        )}
      </label>

      <div className="relative">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-text-muted"
          >
            {leadingIcon}
          </span>
        )}

        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={ariaDescribedBy}
          className={inputClasses}
        />

        {trailingIcon && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-text-muted"
          >
            {trailingIcon}
          </span>
        )}
      </div>

      {/* When error is set, helper text is hidden — error takes visual/ARIA priority */}
      {helperText && !error && (
        <p id={helperId} className="text-body-sm text-text-muted">
          {helperText}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="text-body-sm text-status-error-fg">
          {error}
        </p>
      )}
    </div>
  );
}