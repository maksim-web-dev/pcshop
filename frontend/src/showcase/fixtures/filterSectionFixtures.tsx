/**
 * FilterSection showcase scenarios.
 */

import { FilterSection } from '../../components/domain/FilterSection';
import type { ScenarioDef } from '../types';

const memoryOptions = [
  { value: 'ddr4', label: 'DDR4', count: 12 },
  { value: 'ddr5', label: 'DDR5', count: 8 },
  { value: 'lpddr5', label: 'LPDDR5', count: 3 },
];

const capacityOptions = [
  { value: '8gb', label: '8 GB' },
  { value: '16gb', label: '16 GB' },
  { value: '32gb', label: '32 GB' },
  { value: '64gb', label: '64 GB' },
];

export const filterSectionScenarios: ScenarioDef[] = [
  {
    id: 'default-expanded',
    label: 'Default (always expanded)',
    description: 'Non-collapsible filter section — always visible.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <FilterSection
          title="Memory Type"
          filterKey="memory-type"
          options={memoryOptions}
          selected={null}
          onChange={() => {}}
        />
      </div>
    ),
    instructions: 'No toggle button. Title as plain text. All options visible.',
  },
  {
    id: 'with-selection',
    label: 'With active selection',
    description: 'One option selected — DDR5 radio checked.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <FilterSection
          title="Memory Type"
          filterKey="memory-type"
          options={memoryOptions}
          selected="ddr5"
          onChange={() => {}}
        />
      </div>
    ),
    instructions: 'DDR5 radio is checked. aria-checked="true".',
  },
  {
    id: 'collapsible-expanded',
    label: 'Collapsible — expanded',
    description: 'Collapsible section, open by default.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <FilterSection
          title="Capacity"
          filterKey="capacity"
          options={capacityOptions}
          selected={null}
          onChange={() => {}}
          collapsible
          defaultExpanded
        />
      </div>
    ),
    instructions: 'Toggle button aria-expanded="true". Chevron pointing up.',
  },
  {
    id: 'collapsible-collapsed',
    label: 'Collapsible — collapsed',
    description: 'Collapsible section, initially collapsed.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <FilterSection
          title="Capacity"
          filterKey="capacity"
          options={capacityOptions}
          selected={null}
          onChange={() => {}}
          collapsible
          defaultExpanded={false}
        />
      </div>
    ),
    instructions: 'Toggle button aria-expanded="false". Options hidden.',
  },
  {
    id: 'loading',
    label: 'Loading skeleton',
    description: 'Options loading — skeleton placeholders shown.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <FilterSection
          title="Memory Type"
          filterKey="memory-type"
          options={[]}
          selected={null}
          onChange={() => {}}
          loading
        />
      </div>
    ),
    instructions: 'Three skeleton text lines while options load.',
  },
  {
    id: 'disabled',
    label: 'Disabled section',
    description: 'All radio options disabled.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <FilterSection
          title="Memory Type"
          filterKey="memory-type"
          options={memoryOptions}
          selected="ddr4"
          onChange={() => {}}
          disabled
        />
      </div>
    ),
    instructions: 'All Radio inputs have disabled=true. Reduced opacity.',
  },
  {
    id: 'empty',
    label: 'No options',
    description: 'Empty options array — shows "No options available".',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <FilterSection
          title="Memory Type"
          filterKey="memory-type"
          options={[]}
          selected={null}
          onChange={() => {}}
        />
      </div>
    ),
    instructions: '"No options available" text. No fieldset rendered.',
  },
];

export default filterSectionScenarios;