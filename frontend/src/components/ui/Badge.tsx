/**
 * Badge — inline status/label indicator.
 *
 * Non-interactive phrasing content. Renders as a <span> for correct inline
 * semantic context. No click handler, no tabIndex, no role override.
 *
 * Variants map to semantic status tokens (success, warning, error, info) or
 * the neutral default surface/text pair.
 *
 * ui/ component — no store, router, or API knowledge.
 */

// ── Types ─────────────────────────────────────────────────────────────────────

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}

// ── Class maps ────────────────────────────────────────────────────────────────

const VARIANT_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-bg-secondary text-text-secondary',
  success: 'bg-status-success-bg text-status-success-fg',
  warning: 'bg-status-warning-bg text-status-warning-fg',
  error:   'bg-status-error-bg text-status-error-fg',
  info:    'bg-status-info-bg text-status-info-fg',
};

const SIZE_CLASSES: Record<NonNullable<BadgeProps['size']>, string> = {
  sm: 'text-body-sm px-2 py-0.5',
  md: 'text-body-base px-2.5 py-1',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function Badge({ label, variant = 'default', size = 'md' }: BadgeProps) {
  const classes = [
    'inline-flex items-center font-body rounded-badge',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
  ].join(' ');

  return (
    <span className={classes}>
      {label}
    </span>
  );
}