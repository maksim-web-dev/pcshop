/**
 * FilterSection — collapsible filter group with single-value radio selection.
 *
 * TD-07 resolution: catalog spec had `selected: string[]` but backend only
 * supports one selected value per parameter. This implementation uses
 * `selected: string | null` per the page behavioral spec (radio semantics).
 *
 * Uses the Radio primitive for each option. Each FilterSection renders an
 * independent radio group via the `name={filterKey}` attribute — multiple
 * FilterSections on the same page do not interfere.
 *
 * Parent (FilterPanel/FilterDrawer) owns state and URL params.
 * domain/ component — no store or router knowledge.
 */

import { useState } from 'react';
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
  const panelId = `filter-section-${filterKey}-panel`;

  const isVisible = !collapsible || expanded;

  return (
    <div className="flex flex-col">
      {/* Section header */}
      {collapsible ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center justify-between w-full py-2 text-left text-body-base font-body font-medium text-text-heading hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-1 rounded"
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
      ) : (
        <p className="py-2 text-body-base font-body font-medium text-text-heading">{title}</p>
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
                  id={`${filterKey}-${opt.value}`}
                  name={filterKey}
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