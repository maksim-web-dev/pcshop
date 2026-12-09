/**
 * FilterChip showcase scenarios.
 */

import { FilterChip } from '../../components/domain/FilterChip';
import type { ScenarioDef } from '../types';

export const filterChipScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default chip',
    description: 'Single active filter chip with remove button.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <FilterChip label="DDR5" filterKey="memory-type" value="ddr5" onRemove={() => {}} />
      </div>
    ),
    instructions: 'bg-bg-secondary. Remove button aria-label="Remove filter: DDR5".',
  },
  {
    id: 'multiple',
    label: 'Multiple chips (wrapping)',
    description: 'Several chips in a flex-wrap container — tests responsive wrapping.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '320px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <FilterChip label="DDR5" filterKey="memory-type" value="ddr5" onRemove={() => {}} />
          <FilterChip label="32 GB" filterKey="capacity" value="32" onRemove={() => {}} />
          <FilterChip label="6000 MHz" filterKey="speed" value="6000" onRemove={() => {}} />
          <FilterChip label="In stock" filterKey="stock" value="in_stock" onRemove={() => {}} />
        </div>
      </div>
    ),
    instructions: 'flex-wrap container. Chips wrap to next line.',
  },
  {
    id: 'long-label',
    label: 'Long label chip',
    description: 'Chip with long label — tests text overflow behavior.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '240px' }}>
        <FilterChip
          label="NVIDIA GeForce RTX 4080 Super"
          filterKey="gpu"
          value="rtx-4080-super"
          onRemove={() => {}}
        />
      </div>
    ),
    instructions: 'Long label wraps inside chip. Remove button remains accessible.',
  },
];

export default filterChipScenarios;