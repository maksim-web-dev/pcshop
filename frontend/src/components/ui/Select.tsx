/**
 * Select — controlled native select with label, helper text, and error state.
 *
 * Uses native `disabled` attribute. Provides accessible label, error, and
 * helper text associations via aria-describedby. The select uses
 * `appearance-none` with a custom decorative chevron SVG.
 *
 * ui/ component — no store, router, or API knowledge.
 */


// ── Types ─────────────────────────────────────────────────────────────────────

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  helperText?: string;
  error?: string;
  /** When provided, overrides the visible label as the accessible name. Use only when
   *  the visible label carries redundant context (e.g., SortSelect inside a labeled region). */
  'aria-label'?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Select({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
  helperText,
  error,
  'aria-label': ariaLabel,
}: SelectProps) {
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  const generatedDescribedBy = [
    helperText && !error ? helperId : null,
    error ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ');

  const ariaDescribedBy = generatedDescribedBy || undefined;

  const selectClasses = [
    'w-full min-h-[44px] px-3 py-2 pr-9 text-body-base font-body rounded-input',
    'appearance-none',
    'border',
    error ? 'border-status-error-fg' : 'border-border-interactive',
    'focus:outline-none focus:border-border-active focus:ring-2 focus:ring-focus-ring focus:ring-offset-0',
    disabled
      ? 'bg-action-disabled-bg text-action-disabled-fg cursor-not-allowed opacity-75'
      : 'bg-bg-input text-text-primary',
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
      </label>

      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={ariaDescribedBy}
          aria-label={ariaLabel}
          className={selectClasses}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Decorative chevron — pointer-events-none so clicks pass through */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-text-muted"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 4L6 8L10 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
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