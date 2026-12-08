/**
 * Button showcase scenarios.
 */

import React from 'react';
import { Button } from '../../components/ui/Button';
import type { ScenarioDef } from '../types';

// Simple inline SVG icons for showcase use
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 10L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Stateful counter component for keyboard-interaction scenario
function ClickCounter() {
  const [count, setCount] = React.useState(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        Tab to the button, then press Space or Enter to increment.
      </p>
      <Button variant="primary" onClick={() => setCount((c) => c + 1)}>
        Clicked {count} {count === 1 ? 'time' : 'times'}
      </Button>
      <Button variant="secondary" disabled onClick={() => setCount((c) => c + 1)}>
        Disabled (blocked)
      </Button>
    </div>
  );
}

export const buttonScenarios: ScenarioDef[] = [
  {
    id: 'all-variants',
    label: 'All variants',
    description: 'Primary, secondary, and ghost variants at md size.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    ),
  },
  {
    id: 'all-sizes',
    label: 'All sizes',
    description: 'sm, md, lg sizes for the primary variant.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="primary" size="sm">Small</Button>
        <Button variant="primary" size="md">Medium</Button>
        <Button variant="primary" size="lg">Large</Button>
      </div>
    ),
  },
  {
    id: 'with-icons',
    label: 'With icons',
    description: 'Leading icon, trailing icon, and both.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="primary" leadingIcon={<SearchIcon />}>Search</Button>
        <Button variant="secondary" trailingIcon={<ChevronRightIcon />}>Next</Button>
        <Button variant="ghost" leadingIcon={<PlusIcon />} trailingIcon={<ChevronRightIcon />}>Add item</Button>
      </div>
    ),
  },
  {
    id: 'loading-state',
    label: 'Loading state',
    description: 'Loading spinner replaces leading icon; children remain visible for screen readers.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="primary" loading size="sm">Saving</Button>
        <Button variant="primary" loading size="md">Processing</Button>
        <Button variant="primary" loading size="lg">Submitting</Button>
        <Button variant="secondary" loading>Loading</Button>
      </div>
    ),
    instructions: 'Button aria-busy="true" and aria-disabled="true" are set during loading.',
  },
  {
    id: 'disabled-state',
    label: 'Disabled state',
    description: 'All variants in disabled state. Focus ring is still visible (retains focusability).',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="primary" disabled>Primary disabled</Button>
        <Button variant="secondary" disabled>Secondary disabled</Button>
        <Button variant="ghost" disabled>Ghost disabled</Button>
      </div>
    ),
    instructions: 'Tab to the disabled button — it remains focusable. Space/Enter are blocked. aria-disabled="true" is set.',
  },
  {
    id: 'keyboard-interaction',
    label: 'Keyboard interaction',
    description: 'Click counter verifies Space/Enter activation. Disabled button blocks activation.',
    render: () => <ClickCounter />,
    instructions: 'Tab to the first button. Press Space or Enter to increment the counter. Tab to the second (disabled) button — click and keyboard activation are both blocked.',
  },
];