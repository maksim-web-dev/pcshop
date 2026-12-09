import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { FilterDrawer } from '../../components/domain/FilterDrawer';
import type { ScenarioDef } from '../types';
import type { FilterConfig, ActiveFilters } from '../../types/catalog';

const SAMPLE_FILTERS: FilterConfig[] = [
  {
    key: 'memory',
    title: 'Memory Type',
    options: [
      { value: 'ddr4', label: 'DDR4', count: 12 },
      { value: 'ddr5', label: 'DDR5', count: 8 },
      { value: 'lpddr5', label: 'LPDDR5', count: 3 },
    ],
    defaultExpanded: true,
  },
  {
    key: 'capacity',
    title: 'Capacity',
    options: [
      { value: '8gb', label: '8 GB', count: 7 },
      { value: '16gb', label: '16 GB', count: 10 },
      { value: '32gb', label: '32 GB', count: 5 },
    ],
    defaultExpanded: true,
  },
];

/**
 * Wrapper component that owns open/apply state for the showcase demo.
 * Starts with open=false to avoid inert background issues in showcase UI.
 * Each scenario triggers a fresh draft initialization on open (closed→open).
 */
function FilterDrawerDemo({
  initial = {},
  loading = false,
}: {
  initial?: ActiveFilters;
  loading?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<ActiveFilters>(initial);

  const count = Object.values(appliedFilters).filter(Boolean).length;

  return (
    <div className="p-4 flex flex-col gap-4">
      <Button variant="secondary" size="md" onClick={() => setOpen(true)}>
        {count > 0 ? `Filters (${count})` : 'Filters'}
      </Button>
      {count > 0 && (
        <p className="text-body-sm text-text-secondary">
          Applied: {JSON.stringify(appliedFilters)}
        </p>
      )}
      <FilterDrawer
        open={open}
        onClose={() => setOpen(false)}
        filters={SAMPLE_FILTERS}
        activeFilters={appliedFilters}
        onFilterChange={(f) => setAppliedFilters(f)}
        onClearAll={() => setAppliedFilters({})}
        loading={loading}
      />
    </div>
  );
}

const filterDrawerScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Trigger button — click to open the filter drawer.',
    render: () => <FilterDrawerDemo />,
  },
  {
    id: 'with-active',
    label: 'With active filters',
    description: 'Pre-applied filters shown in trigger; drawer opens with chips.',
    render: () => <FilterDrawerDemo initial={{ memory: 'ddr5', capacity: '16gb' }} />,
  },
  {
    id: 'loading',
    label: 'Loading state',
    description: 'Drawer open with skeleton content.',
    render: () => <FilterDrawerDemo loading />,
  },
];

export default filterDrawerScenarios;