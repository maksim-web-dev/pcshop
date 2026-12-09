/**
 * FilterSection — collapsible filter group with single-value radio selection.
 *
 * TD-07 resolution: catalog spec had `selected: string[]` but backend only
 * supports one selected value per parameter. This implementation uses
 * `selected: string | null` per the page behavioral spec (radio semantics).
 *
 * Uses useId() for unique radio group names and panel IDs. This ensures
 * independent radio groups when multiple FilterSection instances with the
 * same filterKey are present on the page (e.g., FilterPanel + FilterDrawer).
 *
 * Parent (FilterPanel/FilterDrawer) owns state and URL params.
 * domain/ component — no store or router knowledge.
 */

import { useState, useId } from 'react';
import { Radio } from '../ui/Radio';
import { Skeleton } from '../ui/Skeleton';
import { ChevronDownIcon } from '../ui/icons';

// ── Types ─────────────────────────────────────────────────────────────────────

interface FilterSectionOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterSectionProps {
  title: string;
  filterKey: string;
  options: FilterSectionOption[];
  selected: string | null;
  onChange: (key: string, value: string | null) => void;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  loading?: boolean;
  disabled?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function FilterSection({
  title,
  filterKey,
  options,
  selected,
  onChange,
  collapsible = false,
  defaultExpanded = true,
  loading = false,
  disabled = false,
}: FilterSectionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const uid = useId();
  const panelId = `${uid}-panel`;

  const isVisible = !collapsible || expanded;

  const clearButton = selected !== null && (
    <button
      type="button"
      onClick={() => onChange(filterKey, null)}
      aria-label={`Clear ${title} filter`}
      className="flex-shrink-0 text-body-sm font-body text-text-link hover:text-text-primary ml-2 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded"
    >
      Clear
    </button>
  );

  return (
    <div className="flex flex-col">
      {/* Section header */}
      {collapsible ? (
        <div className="flex items-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((prev) => !prev)}
            className="flex-1 flex items-center justify-between min-h-[44px] py-2 text-left text-body-base font-body font-medium text-text-heading hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-1 rounded"
          >
            <span>{title}</span>
            <span
              className={[
                'h-4 w-4 flex-shrink-0 transition-transform duration-base',
                expanded ? 'rotate-180' : '',
              ].join(' ')}
            >
              <ChevronDownIcon />
            </span>
          </button>
          {clearButton}
        </div>
      ) : (
        <div className="flex items-center justify-between min-h-[44px] py-2">
          <p className="text-body-base font-body font-medium text-text-heading m-0">{title}</p>
          {clearButton}
        </div>
      )}

      {/* Panel */}
      <div id={panelId} hidden={!isVisible}>
        {loading ? (
          <div className="flex flex-col gap-3 py-1">
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="65%" />
            <Skeleton variant="text" width="72%" />
          </div>
        ) : options.length === 0 ? (
          <p className="py-2 text-body-sm font-body text-text-muted">No options available</p>
        ) : (
          <fieldset className="border-0 p-0 m-0">
            <legend className="sr-only">{title}</legend>
            <div className="flex flex-col">
              {options.map((opt) => (
                <Radio
                  key={opt.value}
                  id={`${uid}-${opt.value}`}
                  name={uid}
                  value={opt.value}
                  label={opt.count !== undefined ? `${opt.label} (${opt.count})` : opt.label}
                  checked={selected === opt.value}
                  onChange={() => onChange(filterKey, opt.value)}
                  disabled={disabled}
                />
              ))}
            </div>
          </fieldset>
        )}
      </div>
    </div>
  );
}