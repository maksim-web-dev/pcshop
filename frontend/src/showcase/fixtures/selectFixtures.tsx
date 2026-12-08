/**
 * Select showcase scenarios.
 */

import React from 'react';
import { Select } from '../../components/ui/Select';
import type { ScenarioDef } from '../types';

const categoryOptions = [
  { value: '', label: 'Select a category' },
  { value: 'cpu', label: 'CPUs' },
  { value: 'gpu', label: 'GPUs' },
  { value: 'ram', label: 'Memory (RAM)' },
  { value: 'storage', label: 'Storage' },
];

const sortOptions = [
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
];

const optionsWithDisabled = [
  { value: '', label: 'Select RAM size' },
  { value: '8', label: '8 GB' },
  { value: '16', label: '16 GB' },
  { value: '32', label: '32 GB' },
  { value: '64', label: '64 GB (out of stock)', disabled: true },
  { value: '128', label: '128 GB' },
];

function DefaultSelect() {
  const [value, setValue] = React.useState('');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Select
        id="default-select"
        label="Category"
        value={value}
        options={categoryOptions}
        onChange={setValue}
      />
    </div>
  );
}

function HelperTextSelect() {
  const [value, setValue] = React.useState('price-asc');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Select
        id="helper-select"
        label="Sort by"
        value={value}
        options={sortOptions}
        onChange={setValue}
        helperText="Results will be sorted immediately on selection."
      />
    </div>
  );
}

function ErrorSelect() {
  const [value, setValue] = React.useState('');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Select
        id="error-select"
        label="Category"
        value={value}
        options={categoryOptions}
        onChange={setValue}
        error="Please select a category to continue."
      />
    </div>
  );
}

function DisabledSelect() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Select
        id="disabled-select"
        label="Region"
        value="eu-west"
        options={[
          { value: 'eu-west', label: 'EU West' },
          { value: 'us-east', label: 'US East' },
        ]}
        onChange={() => undefined}
        disabled
      />
    </div>
  );
}

function DisabledOptionSelect() {
  const [value, setValue] = React.useState('');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Select
        id="disabled-option-select"
        label="RAM size"
        value={value}
        options={optionsWithDisabled}
        onChange={setValue}
        helperText="Out of stock options are disabled."
      />
    </div>
  );
}

const selectScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Basic controlled select with a list of options.',
    render: () => <DefaultSelect />,
  },
  {
    id: 'with-helper-text',
    label: 'With helper text',
    description: 'Helper text below the select for additional guidance.',
    render: () => <HelperTextSelect />,
  },
  {
    id: 'error-state',
    label: 'Error state',
    description: 'Error message replaces helper text; border changes to error color.',
    render: () => <ErrorSelect />,
    instructions: 'Error text has role="alert" and aria-invalid is set on the select.',
  },
  {
    id: 'disabled',
    label: 'Disabled',
    description: 'Disabled select using native disabled attribute.',
    render: () => <DisabledSelect />,
    instructions: 'Native disabled removes the select from the focus order.',
  },
  {
    id: 'with-disabled-option',
    label: 'With disabled option',
    description: 'One option has disabled: true — it appears greyed out in the native dropdown.',
    render: () => <DisabledOptionSelect />,
  },
];

export default selectScenarios;