/**
 * FilterChip — active filter tag with remove action.
 *
 * Renders inline; multiple chips wrap in a flex-wrap container
 * provided by the parent (FilterPanel/FilterDrawer).
 *
 * Styling uses bg-bg-secondary per the component catalog spec.
 * TD-08: Professional stitch used #EFF6FF (blue tint) for chip bg,
 * but no semantic token exists for this. Using --color-bg-secondary
 * (component contract, Priority 2) instead of the stitch value (Priority 6).
 *
 * domain/ component — no store or router knowledge.
 */

import { CloseIcon } from '../ui/icons';

interface FilterChipProps {
  label: string;
  filterKey: string;
  value: string;
  onRemove: (key: string, value: string) => void;
}

export function FilterChip({ label, filterKey, value, onRemove }: FilterChipProps) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-bg-secondary border border-border-default rounded-badge text-body-sm font-body text-text-secondary">
      <span>{label}</span>
      <button
        type="button"
        aria-label={`Remove filter: ${label}`}
        onClick={() => onRemove(filterKey, value)}
        className="flex-shrink-0 h-4 w-4 inline-flex items-center justify-center rounded hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        <CloseIcon />
      </button>
    </span>
  );
}