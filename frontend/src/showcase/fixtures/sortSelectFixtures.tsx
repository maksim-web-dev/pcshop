/**
 * SortSelect showcase scenarios.
 */

import { SortSelect, SORT_OPTIONS } from '../../components/domain/SortSelect';
import type { ScenarioDef } from '../types';

export const sortSelectScenarios: ScenarioDef[] = [
  {
    id: 'default-sort',
    label: 'Default — name A–Z',
    description: 'SortSelect with all 5 sort options, name_asc selected.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '240px' }}>
        <SortSelect value="name_asc" onChange={() => {}} />
      </div>
    ),
    instructions: 'aria-label="Sort products". 5 options. Selected: Name (A–Z).',
  },
  {
    id: 'price-desc',
    label: 'Price High–Low selected',
    description: 'SortSelect with price_desc preselected.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '240px' }}>
        <SortSelect value="price_desc" onChange={() => {}} />
      </div>
    ),
    instructions: 'Selected: Price (High–Low).',
  },
  {
    id: 'custom-options',
    label: 'Custom options (2 items)',
    description: 'SortSelect with caller-provided options (subset).',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '240px' }}>
        <SortSelect
          value="price_asc"
          onChange={() => {}}
          options={SORT_OPTIONS.filter((o) => o.value.startsWith('price'))}
        />
      </div>
    ),
    instructions: 'Only price_asc + price_desc visible.',
  },
];

export default sortSelectScenarios;