import { useState } from 'react';
import { QuantitySelector } from '../../components/domain/QuantitySelector';
import type { ScenarioDef } from '../types';

function QtyDemo({ initial = 1, min = 1, max }: { initial?: number; min?: number; max?: number }) {
  const [value, setValue] = useState(initial);
  return (
    <div className="p-4 flex flex-col gap-3">
      <QuantitySelector value={value} min={min} max={max} onChange={setValue} />
      <p className="text-body-sm text-text-secondary">Value: {value}</p>
    </div>
  );
}

const quantitySelectorScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Quantity selector with min=1, no max limit.',
    render: () => <QtyDemo />,
  },
  {
    id: 'with-max',
    label: 'With max (stock limit)',
    description: 'max=5; increment button disabled at the limit.',
    render: () => <QtyDemo initial={5} max={5} />,
  },
  {
    id: 'at-min',
    label: 'At minimum',
    description: 'value=1 min=1; decrement button disabled.',
    render: () => <QtyDemo initial={1} />,
  },
  {
    id: 'disabled',
    label: 'Disabled',
    description: 'All controls disabled.',
    render: () => (
      <div className="p-4">
        <QuantitySelector value={2} min={1} max={10} onChange={() => undefined} disabled />
      </div>
    ),
  },
];

export default quantitySelectorScenarios;