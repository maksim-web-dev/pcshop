import { SpecificationTable } from '../../components/domain/SpecificationTable';
import type { ScenarioDef } from '../types';

const SAMPLE_SPECS = [
  { label: 'Memory Type', value: 'DDR5' },
  { label: 'Capacity', value: '32 GB' },
  { label: 'Clock Speed', value: '5200 MHz' },
  { label: 'CAS Latency', value: 'CL40' },
  { label: 'Voltage', value: '1.1 V' },
  { label: 'Form Factor', value: 'DIMM' },
];

const specificationTableScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Specification table with caption and 6 rows; alternating row backgrounds.',
    render: () => (
      <div className="p-4 max-w-lg">
        <SpecificationTable specs={SAMPLE_SPECS} caption="Technical Specifications" />
      </div>
    ),
  },
  {
    id: 'no-caption',
    label: 'No caption',
    description: 'Table without caption heading.',
    render: () => (
      <div className="p-4 max-w-lg">
        <SpecificationTable specs={SAMPLE_SPECS} />
      </div>
    ),
  },
  {
    id: 'loading',
    label: 'Loading',
    description: 'Skeleton placeholders while data loads.',
    render: () => (
      <div className="p-4 max-w-lg">
        <SpecificationTable specs={[]} loading />
      </div>
    ),
  },
];

export default specificationTableScenarios;
