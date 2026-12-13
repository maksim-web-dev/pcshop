/**
 * AvailabilityIndicator — in-stock / out-of-stock status display.
 *
 * Uses semantic status tokens. Colored dot is aria-hidden (decorative).
 * Backend fields (stock, isActive) are mapped to status by the parent component.
 * No low-stock threshold or invented stockCount logic.
 *
 * domain/ component — no store, router, or API knowledge.
 */

// ── Types ─────────────────────────────────────────────────────────────────────

type AvailabilityStatus = 'in_stock' | 'out_of_stock' | 'discontinued';

interface AvailabilityIndicatorProps {
  status: AvailabilityStatus;
  count?: number;
  size?: 'sm' | 'md';
}

// ── Constants ─────────────────────────────────────────────────────────────────

const SIZE_CLASSES: Record<NonNullable<AvailabilityIndicatorProps['size']>, string> = {
  sm: 'text-body-sm',
  md: 'text-body-base',
};

const DOT_SIZE_CLASSES: Record<NonNullable<AvailabilityIndicatorProps['size']>, string> = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
};

function getLabel(status: AvailabilityStatus, count?: number): string {
  if (status === 'in_stock') {
    return count !== undefined ? `${count} in stock` : 'In stock';
  }
  if (status === 'out_of_stock') return 'Out of stock';
  return 'Discontinued';
}

// ── Component ─────────────────────────────────────────────────────────────────

export function AvailabilityIndicator({
  status,
  count,
  size = 'md',
}: AvailabilityIndicatorProps) {
  const label = getLabel(status, count);

  return (
    <span className={`inline-flex items-center gap-1.5 ${SIZE_CLASSES[size]}`}>
      {status === 'in_stock' && (
        <span
          aria-hidden="true"
          className={`availability-dot rounded-full flex-shrink-0 bg-status-instock-dot ${DOT_SIZE_CLASSES[size]}`}
        />
      )}
      <span
        className={
          status === 'in_stock'
            ? 'text-availability-instock-text text-transform-display'
            : status === 'out_of_stock'
              ? 'text-availability-outofstock-text text-transform-display'
              : 'text-text-muted text-transform-display'
        }
      >
        {label}
      </span>
    </span>
  );
}