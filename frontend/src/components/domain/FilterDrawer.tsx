/**
 * FilterDrawer (#26) — mobile/tablet slide-in filter panel.
 *
 * Staged apply behavior: selections are stored in local draft state and do not
 * update the parent until the user clicks Apply. Cancel discards the draft.
 *
 * Draft lifecycle:
 * - Initializes from activeFilters when the drawer transitions closed → open.
 * - Draft changes do not trigger API calls.
 * - Apply: calls onFilterChange(draft) + onClose.
 * - Cancel/Escape: calls onClose without calling onFilterChange; draft resets
 *   on the next open transition.
 * - Theme switching and viewport resizing do not discard the draft (React state
 *   is preserved as long as the component stays mounted).
 *
 * domain/ component — no store or router knowledge.
 */

import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Drawer } from '../ui/Drawer';
import { Skeleton } from '../ui/Skeleton';
import { FilterSection } from './FilterSection';
import { FilterChip } from './FilterChip';
import type { FilterConfig, ActiveFilters } from '../../types/catalog';

// ── Types ─────────────────────────────────────────────────────────────────────

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterConfig[];
  activeFilters: ActiveFilters;
  onFilterChange: (filters: ActiveFilters) => void;
  loading?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function FilterDrawer({
  open,
  onClose,
  filters,
  activeFilters,
  onFilterChange,
  loading = false,
}: FilterDrawerProps) {
  // Note: "Clear all" clears only the staged draft; the user must click Apply to
  // propagate the cleared state to the parent. No external onClearAll prop is needed.
  const [draft, setDraft] = useState<ActiveFilters>(() => ({ ...activeFilters }));
  const prevOpenRef = useRef(false);
  // hasOpenedOnceRef: false until the drawer first opens. On first open the draft
  // must always be synced from activeFilters, even if activeFilters changed while closed.
  const hasOpenedOnceRef = useRef(false);
  // 'explicit': last close was initiated by the user (Cancel/Apply/backdrop/Escape).
  // null: never opened, or last close was external/responsive (resize).
  // Stored as a ref to avoid triggering an extra render cycle on reset.
  const lastDismissalRef = useRef<'explicit' | null>(null);

  useEffect(() => {
    if (open && !prevOpenRef.current) {
      // Reinit on first open, or whenever the user explicitly dismissed the drawer.
      if (!hasOpenedOnceRef.current || lastDismissalRef.current === 'explicit') {
        setDraft({ ...activeFilters });
      }
      hasOpenedOnceRef.current = true;
      lastDismissalRef.current = null;
    }
    prevOpenRef.current = open;
  }, [open, activeFilters]);

  function handleDraftChange(key: string, value: string | null) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  // Drawer backdrop/Escape closes — explicit user dismissal; draft discarded on reopen.
  function handleDrawerClose() {
    lastDismissalRef.current = 'explicit';
    onClose();
  }

  function handleApply() {
    lastDismissalRef.current = 'explicit';
    onFilterChange(draft);
    onClose();
  }

  function handleCancel() {
    lastDismissalRef.current = 'explicit';
    onClose();
  }

  const draftActiveEntries = Object.entries(draft).filter(
    (entry): entry is [string, string] => entry[1] !== null,
  );
  const draftActiveCount = draftActiveEntries.length;

  const footer = (
    <div className="flex gap-3">
      <div className="flex-1">
        <Button variant="secondary" size="md" onClick={handleCancel} className="w-full">
          Cancel
        </Button>
      </div>
      <div className="flex-1">
        <Button variant="primary" size="md" onClick={handleApply} className="w-full">
          {draftActiveCount > 0 ? `Apply (${draftActiveCount})` : 'Apply'}
        </Button>
      </div>
    </div>
  );

  return (
    <Drawer
      open={open}
      onClose={handleDrawerClose}
      side="left"
      title="Filters"
      size="sm"
      footer={footer}
    >
      <div className="flex flex-col gap-4">
        {/* Draft active chips */}
        {draftActiveCount > 0 && (
          <div className="pb-4 border-b border-border-default">
            <div className="flex items-center justify-between mb-2">
              <span className="text-body-sm font-body font-medium text-text-secondary">
                Active filters
              </span>
              <button
                type="button"
                onClick={() => setDraft({})}
                className="text-body-sm font-body text-text-link hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded"
              >
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {draftActiveEntries.map(([key, value]) => {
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
                    onRemove={(k) => handleDraftChange(k, null)}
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
                  selected={draft[filter.key] ?? null}
                  onChange={handleDraftChange}
                  collapsible
                  defaultExpanded={filter.defaultExpanded ?? true}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </Drawer>
  );
}