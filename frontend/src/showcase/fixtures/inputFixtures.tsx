/**
 * Input showcase scenarios.
 */

import React from 'react';
import { Input } from '../../components/ui/Input';
import type { ScenarioDef } from '../types';

// Simple inline SVG icons for showcase use
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 10L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

function DefaultInput() {
  const [value, setValue] = React.useState('');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Input
        id="default-input"
        label="Username"
        value={value}
        onChange={setValue}
        placeholder="Enter your username"
      />
    </div>
  );
}

function HelperTextInput() {
  const [value, setValue] = React.useState('');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Input
        id="helper-input"
        label="Email address"
        type="email"
        value={value}
        onChange={setValue}
        placeholder="you@example.com"
        helperText="We will never share your email with anyone."
      />
    </div>
  );
}

function ErrorInput() {
  const [value, setValue] = React.useState('invalid-email');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Input
        id="error-input"
        label="Email address"
        type="email"
        value={value}
        onChange={setValue}
        error="Please enter a valid email address."
      />
    </div>
  );
}

function DisabledInput() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Input
        id="disabled-input"
        label="Account ID"
        value="ACC-00123"
        onChange={() => undefined}
        disabled
      />
    </div>
  );
}

function RequiredInput() {
  const [value, setValue] = React.useState('');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Input
        id="required-input"
        label="Full name"
        value={value}
        onChange={setValue}
        placeholder="Jane Smith"
        required
        helperText="Required for account creation."
      />
    </div>
  );
}

function LeadingIconInput() {
  const [value, setValue] = React.useState('');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Input
        id="leading-icon-input"
        label="Search products"
        type="search"
        value={value}
        onChange={setValue}
        placeholder="Search…"
        leadingIcon={<SearchIcon />}
      />
    </div>
  );
}

function TrailingIconInput() {
  const [value, setValue] = React.useState('Sample text');
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Input
        id="trailing-icon-input"
        label="Search query"
        value={value}
        onChange={setValue}
        placeholder="Type to search"
        trailingIcon={<CloseIcon />}
      />
    </div>
  );
}

const inputScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Basic controlled text input with label and placeholder.',
    render: () => <DefaultInput />,
  },
  {
    id: 'with-helper-text',
    label: 'With helper text',
    description: 'Helper text below the input for additional guidance.',
    render: () => <HelperTextInput />,
  },
  {
    id: 'error-state',
    label: 'Error state',
    description: 'Error message replaces helper text and border changes to error color.',
    render: () => <ErrorInput />,
    instructions: 'Error text has role="alert" and aria-invalid is set on the input.',
  },
  {
    id: 'disabled',
    label: 'Disabled',
    description: 'Disabled input using native disabled attribute.',
    render: () => <DisabledInput />,
    instructions: 'Native disabled removes the input from the focus order.',
  },
  {
    id: 'required-field',
    label: 'Required field',
    description: 'Required field with visual asterisk (aria-hidden) and helper text.',
    render: () => <RequiredInput />,
  },
  {
    id: 'with-leading-icon',
    label: 'With leading icon',
    description: 'Search input with a leading search icon.',
    render: () => <LeadingIconInput />,
  },
  {
    id: 'with-trailing-icon',
    label: 'With trailing icon',
    description: 'Input with a trailing clear icon.',
    render: () => <TrailingIconInput />,
  },
];

export default inputScenarios;