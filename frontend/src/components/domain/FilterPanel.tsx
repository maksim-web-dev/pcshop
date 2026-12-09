/**
 * FilterPanel (#25) — desktop sidebar filter.
 *
 * Renders collapsible FilterSection groups and active FilterChip tags.
 * Immediate mode: each selection calls onFilterChange immediately (no staging).
 *
 * Width controlled by --filter-panel-width component token:
 *   Premium: 240px | Gaming: 260px | Professional: 280px
 *
 * TD-09: Professional sidebar width conflict (260px in approved-design-guidance
 * vs 280px in component spec). Using component spec (280px) per source-of-truth
 * Priority 2 > Priority 4.
 *
 * domain/ component — no store or router knowledge.
 */

import { Skeleton } from '../ui/Skeleton';
import { FilterSection } from './FilterSection';
import { FilterChip } from './FilterChip';
import type { FilterConfig, ActiveFilters } from '../../types/catalog';

// ── Types ─────────────────────────────────────────────────────────────────────

interface FilterPanelProps {
  filters: FilterConfig[];
  activeFilters: ActiveFilters;
  onFilterChange: (filters: ActiveFilters) => void;
  onClearAll: () => void;
  loading?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function FilterPanel({
  filters,
  activeFilters,
  onFilterChange,
  onClearAll,
  loading = false,
}: FilterPanelProps) {
  const activeEntries = Object.entries(activeFilters).filter(
    (entry): entry is [string, string] => entry[1] !== null,
  );
  const hasActiveFilters = activeEntries.length > 0;

  function handleChange(key: string, value: string | null) {
    onFilterChange({ ...activeFilters, [key]: value });
  }

  return (
    <aside
      aria-label="Product filters"
      className="flex flex-col flex-shrink-0"
      style={{ width: 'var(--filter-panel-width)' }}
    >
      {/* Active filter chips */}
      {hasActiveFilters && (
        <div className="pb-4 mb-2 border-b border-border-default">
          <div className="flex items-center justify-between mb-2">
            <span className="text-body-sm font-body font-medium text-text-secondary">
              Active filters
            </span>
            <button
              type="button"
              onClick={onClearAll}
              className="text-body-sm font-body text-text-link hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeEntries.map(([key, value]) => {
              const filter = filters.find((f) => f.key === key);
              const option = filter?.options.find((o) => o.value === value);
              const label = option
                ? `${filter!.title}: ${option.label}`
                : `${key}: ${value}`;
              return (
                <FilterChip
                  key={key}
                  label={label}
                  filterKey={key}
                  value={value}
                  onRemove={(k) => handleChange(k, null)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Filter sections */}
      <div className="flex flex-col divide-y divide-border-default">
        {loading ? (
          <div className="flex flex-col gap-4 py-2" aria-busy="true">
            <Skeleton variant="text" width="70%" />
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="60%" />
          </div>
        ) : filters.length === 0 ? (
          <p className="py-4 text-body-sm font-body text-text-muted">No filters available</p>
        ) : (
          filters.map((filter) => (
            <div key={filter.key} className="py-1">
              <FilterSection
                title={filter.title}
                filterKey={filter.key}
                options={filter.options}
                selected={activeFilters[filter.key] ?? null}
                onChange={handleChange}
                collapsible
                defaultExpanded={filter.defaultExpanded ?? true}
              />
            </div>
          ))
        )}
      </div>
    </aside>
  );
}