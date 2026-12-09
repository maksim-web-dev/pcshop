import { useState } from 'react';
import { FilterPanel } from '../../components/domain/FilterPanel';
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
  {
    key: 'brand',
    title: 'Brand',
    options: [
      { value: 'corsair', label: 'Corsair', count: 9 },
      { value: 'kingston', label: 'Kingston', count: 6 },
      { value: 'samsung', label: 'Samsung', count: 4 },
    ],
    defaultExpanded: false,
  },
];

function FilterPanelDemo({ initial = {} }: { initial?: ActiveFilters }) {
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>(initial);
  // Compare by value so scenario switches (new object refs per render call) trigger reset
  // while re-renders within the same scenario (same data) do not.
  const initialKey = JSON.stringify(initial);
  const [prevKey, setPrevKey] = useState(initialKey);
  if (prevKey !== initialKey) {
    setPrevKey(initialKey);
    setActiveFilters({ ...initial });
  }
  return (
    <div className="p-4">
      <FilterPanel
        filters={SAMPLE_FILTERS}
        activeFilters={activeFilters}
        onFilterChange={setActiveFilters}
        onClearAll={() => setActiveFilters({})}
      />
    </div>
  );
}

const filterPanelScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default (no selections)',
    description: 'FilterPanel with all filters expanded, nothing selected.',
    render: () => <FilterPanelDemo />,
  },
  {
    id: 'with-active',
    label: 'With active filters',
    description: 'Two filters pre-selected; active chips and Clear all visible.',
    render: () => (
      <div className="p-4">
        <FilterPanel
          filters={SAMPLE_FILTERS}
          activeFilters={{ memory: 'ddr5', capacity: '16gb' }}
          onFilterChange={() => undefined}
          onClearAll={() => undefined}
        />
      </div>
    ),
  },
  {
    id: 'loading',
    label: 'Loading state',
    description: 'Skeleton placeholders while filter data loads.',
    render: () => (
      <div className="p-4">
        <FilterPanel
          filters={[]}
          activeFilters={{}}
          onFilterChange={() => undefined}
          onClearAll={() => undefined}
          loading
        />
      </div>
    ),
  },
  {
    id: 'empty',
    label: 'No filters available',
    description: 'Empty filters array — shows "No filters available" message.',
    render: () => (
      <div className="p-4">
        <FilterPanel
          filters={[]}
          activeFilters={{}}
          onFilterChange={() => undefined}
          onClearAll={() => undefined}
        />
      </div>
    ),
  },
];

export default filterPanelScenarios;