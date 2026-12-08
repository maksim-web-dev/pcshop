/**
 * Radio — single radio option with custom visual indicator.
 *
 * The outer <label> wrapper makes the entire row (including label text) a click
 * target for the radio, satisfying the 44px touch target requirement. Implicit
 * label association is used (label wraps the input); the `id` is kept on the
 * input so external `aria-describedby` references (e.g., from RadioGroup) work.
 *
 * The native `<input type="radio">` is visually hidden (opacity-0) but
 * fully present in the accessibility tree. This preserves:
 * - Native radio keyboard behavior (arrow keys for group navigation)
 * - Native radio group semantics (name attribute grouping)
 * - Accessibility tree presence and role
 *
 * The visual indicator is aria-hidden since the native input provides the role.
 * Focus ring is shown via peer-focus-visible on the visual indicator span.
 *
 * ui/ component — no store, router, or API knowledge.
 */



// ── Types ─────────────────────────────────────────────────────────────────────

interface RadioProps {
  id: string;
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Radio({
  id,
  name,
  value,
  label,
  checked,
  onChange,
  disabled = false,
}: RadioProps) {
  const visualClasses = [
    'flex items-center justify-center w-5 h-5 rounded-full border-2',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-focus-ring peer-focus-visible:ring-offset-2',
    checked
      ? disabled
        ? 'border-action-disabled-fg bg-action-disabled-bg'
        : 'border-action-primary bg-action-primary'
      : disabled
        ? 'border-action-disabled-fg opacity-50'
        : 'border-border-interactive',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label
      className={[
        'flex items-center gap-3 min-h-[44px]',
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
      ].filter(Boolean).join(' ')}
    >
      <div className="relative flex-shrink-0 w-5 h-5">
        {/* Native radio: fully transparent, covers the whole area for a11y and native keyboard.
            id is kept so external aria-describedby references work. */}
        <input
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={checked}
          onChange={() => onChange(value)}
          disabled={disabled}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer peer disabled:cursor-not-allowed"
        />
        {/* Visual indicator — aria-hidden since native input provides accessible role */}
        <span
          aria-hidden="true"
          className={visualClasses}
        >
          {checked && (
            <span className="block w-2 h-2 rounded-full bg-action-fg m-auto" aria-hidden="true" />
          )}
        </span>
      </div>

      <span className="text-body-base text-text-primary select-none">
        {label}
      </span>
    </label>
  );
}