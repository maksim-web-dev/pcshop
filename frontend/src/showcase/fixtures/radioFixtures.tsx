/**
 * Radio showcase scenarios.
 */

import React from 'react';
import { Radio } from '../../components/ui/Radio';
import type { ScenarioDef } from '../types';

function SingleSelected() {
  return (
    <div style={{ padding: '2rem' }}>
      <Radio
        id="single-selected"
        name="single-selected"
        value="option-a"
        label="Option A (selected)"
        checked={true}
        onChange={() => undefined}
      />
    </div>
  );
}

function SingleUnselected() {
  return (
    <div style={{ padding: '2rem' }}>
      <Radio
        id="single-unselected"
        name="single-unselected"
        value="option-b"
        label="Option B (unselected)"
        checked={false}
        onChange={() => undefined}
      />
    </div>
  );
}

function DisabledUnselected() {
  return (
    <div style={{ padding: '2rem' }}>
      <Radio
        id="disabled-unselected"
        name="disabled-unselected"
        value="option-c"
        label="Disabled option"
        checked={false}
        onChange={() => undefined}
        disabled
      />
    </div>
  );
}

function DisabledSelected() {
  return (
    <div style={{ padding: '2rem' }}>
      <Radio
        id="disabled-selected"
        name="disabled-selected"
        value="option-d"
        label="Disabled selected option"
        checked={true}
        onChange={() => undefined}
        disabled
      />
    </div>
  );
}

const memoryOptions = [
  { value: '16', label: '16 GB' },
  { value: '32', label: '32 GB' },
  { value: '64', label: '64 GB' },
];

function ControlledGroup({ scopeId }: { scopeId: string }) {
  const [selected, setSelected] = React.useState('32');
  return (
    <div style={{ padding: '2rem' }}>
      <div role="radiogroup" aria-label="Memory size">
        {memoryOptions.map((opt) => (
          <Radio
            key={opt.value}
            id={`memory-${scopeId}-${opt.value}`}
            name={`memory-${scopeId}`}
            value={opt.value}
            label={opt.label}
            checked={selected === opt.value}
            onChange={setSelected}
          />
        ))}
      </div>
      <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        Selected: {selected} GB
      </p>
    </div>
  );
}

const radioScenarios: ScenarioDef[] = [
  {
    id: 'single-selected',
    label: 'Single selected',
    description: 'One radio option in the checked state.',
    render: () => <SingleSelected />,
  },
  {
    id: 'single-unselected',
    label: 'Single unselected',
    description: 'One radio option in the unchecked state.',
    render: () => <SingleUnselected />,
  },
  {
    id: 'disabled',
    label: 'Disabled',
    description: 'Disabled unchecked radio.',
    render: () => <DisabledUnselected />,
    instructions: 'Native disabled removes the radio from the focus order.',
  },
  {
    id: 'disabled-selected',
    label: 'Disabled selected',
    description: 'Disabled checked radio — shows the disabled checked visual state.',
    render: () => <DisabledSelected />,
  },
  {
    id: 'controlled-group',
    label: 'Controlled group',
    description: 'Three radios grouped with role="radiogroup". Arrow keys navigate between options.',
    render: () => <ControlledGroup scopeId="showcase" />,
    instructions: 'Tab to the group, then use arrow keys to navigate between options. The selected value updates accordingly.',
  },
];

export default radioScenarios;