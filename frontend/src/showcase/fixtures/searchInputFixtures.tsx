/**
 * SearchInput showcase scenarios.
 */

import React from 'react';
import { SearchInput } from '../../components/app-shell/SearchInput';
import type { ScenarioDef } from '../types';

// ── Scenario 1: Default (empty) ───────────────────────────────────────────────

function DefaultSearchInput() {
  const [value, setValue] = React.useState('');
  const [submitted, setSubmitted] = React.useState('');

  return (
    <div style={{ padding: '1.5rem', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {submitted && (
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Submitted: &ldquo;{submitted}&rdquo;
        </p>
      )}
      <SearchInput
        value={value}
        onChange={setValue}
        onSubmit={(q) => setSubmitted(q)}
      />
    </div>
  );
}

// ── Scenario 2: With value and clear button ───────────────────────────────────

function SearchInputWithClear() {
  const [value, setValue] = React.useState('graphics card');
  const [submitted, setSubmitted] = React.useState('');

  return (
    <div style={{ padding: '1.5rem', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {submitted && (
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Submitted: &ldquo;{submitted}&rdquo;
        </p>
      )}
      <SearchInput
        value={value}
        onChange={setValue}
        onSubmit={(q) => setSubmitted(q)}
        onClear={() => setValue('')}
      />
    </div>
  );
}

// ── Scenario 3: Loading state ─────────────────────────────────────────────────

function SearchInputLoading() {
  return (
    <div style={{ padding: '1.5rem', maxWidth: '400px' }}>
      <SearchInput
        value="gaming monitor"
        onChange={() => { /* controlled */ }}
        onSubmit={() => { /* controlled */ }}
        isLoading={true}
      />
    </div>
  );
}

// ── Exports ───────────────────────────────────────────────────────────────────

export const searchInputScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Empty controlled input. Type and press Enter or click the search icon to submit.',
    render: () => <DefaultSearchInput />,
    instructions: 'Type a query and press Enter or click the magnifier button to submit.',
  },
  {
    id: 'with-clear',
    label: 'With value and clear button',
    description: 'Pre-filled value with clear (×) button when onClear is provided.',
    render: () => <SearchInputWithClear />,
    instructions: 'Click × to clear the value. The clear button disappears when the field is empty.',
  },
  {
    id: 'loading',
    label: 'Loading state',
    description: 'isLoading=true: spinner replaces clear button, input disabled.',
    render: () => <SearchInputLoading />,
    instructions: 'Input is disabled; spinner is shown on the right.',
  },
];

export default searchInputScenarios;