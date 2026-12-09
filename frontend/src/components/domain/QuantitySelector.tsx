import { useState } from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function QuantitySelector({
  value,
  min = 1,
  max = Infinity,
  onChange,
  disabled = false,
}: QuantitySelectorProps) {
  const [inputValue, setInputValue] = useState(String(value));
  const [prevValue, setPrevValue] = useState(value);

  // Sync display when controlled value changes externally
  if (prevValue !== value) {
    setPrevValue(value);
    setInputValue(String(value));
  }

  function clamp(n: number): number {
    if (!Number.isFinite(n) || Number.isNaN(n)) return min;
    return Math.min(Math.max(Math.round(n), min), max);
  }

  function handleDecrement() {
    const next = clamp(value - 1);
    onChange(next);
  }

  function handleIncrement() {
    const next = clamp(value + 1);
    onChange(next);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
  }

  function handleBlur() {
    const parsed = Number(inputValue);
    const clamped = clamp(parsed);
    setInputValue(String(clamped));
    if (clamped !== value) onChange(clamped);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
  }

  const atMin = value <= min;
  const atMax = max !== Infinity && value >= max;

  return (
    <div className="inline-flex items-center border border-border-interactive rounded-button overflow-hidden">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled || atMin}
        onClick={handleDecrement}
        className={[
          'flex items-center justify-center min-h-[44px] min-w-[44px] px-2',
          'text-text-primary bg-bg-card',
          'hover:bg-bg-secondary disabled:bg-action-disabled-bg disabled:text-action-disabled-fg',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring',
          'transition-colors duration-fast',
        ].join(' ')}
      >
        <span aria-hidden="true" className="text-heading-sm leading-none select-none">−</span>
      </button>

      <input
        type="number"
        inputMode="numeric"
        aria-label="Quantity"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max === Infinity ? undefined : max}
        value={inputValue}
        disabled={disabled}
        onChange={handleInputChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={[
          'w-14 min-h-[44px] text-center text-body-base font-body text-text-primary bg-bg-card',
          'border-x border-border-interactive',
          'disabled:bg-action-disabled-bg disabled:text-action-disabled-fg',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring',
          '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
        ].join(' ')}
      />

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled || atMax}
        onClick={handleIncrement}
        className={[
          'flex items-center justify-center min-h-[44px] min-w-[44px] px-2',
          'text-text-primary bg-bg-card',
          'hover:bg-bg-secondary disabled:bg-action-disabled-bg disabled:text-action-disabled-fg',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring',
          'transition-colors duration-fast',
        ].join(' ')}
      >
        <span aria-hidden="true" className="text-heading-sm leading-none select-none">+</span>
      </button>
    </div>
  );
}