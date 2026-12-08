/**
 * IconButton showcase scenarios.
 */

import React from 'react';
import { IconButton } from '../../components/ui/IconButton';
import type { ScenarioDef } from '../types';

// Simple inline SVG icons for showcase use
const CloseIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
    <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ChevronIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
    <path d="M5 8L10 13L15 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
    <path
      d="M10 16s-7-4.5-7-9a4 4 0 0 1 7-2.65A4 4 0 0 1 17 7c0 4.5-7 9-7 9z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
    <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M13 13L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const MenuIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
    <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Stateful toggle for aria-expanded scenario
function ExpandToggle() {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        aria-expanded is currently: <strong>{String(expanded)}</strong>
      </p>
      <IconButton
        aria-label={expanded ? 'Collapse section' : 'Expand section'}
        icon={<ChevronIcon />}
        aria-expanded={expanded}
        aria-controls="expandable-panel"
        onClick={() => setExpanded((v) => !v)}
      />
      <div
        id="expandable-panel"
        style={{
          padding: '1rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-card)',
          display: expanded ? 'block' : 'none',
        }}
      >
        Expanded content is now visible.
      </div>
    </div>
  );
}

export const iconButtonScenarios: ScenarioDef[] = [
  {
    id: 'default-variant',
    label: 'Both variants — all sizes',
    description: 'default and ghost variants at sm, md, lg sizes.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>default variant</p>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <IconButton aria-label="Close (small)" icon={<CloseIcon />} size="sm" variant="default" />
            <IconButton aria-label="Close (medium)" icon={<CloseIcon />} size="md" variant="default" />
            <IconButton aria-label="Close (large)" icon={<CloseIcon />} size="lg" variant="default" />
          </div>
        </div>
        <div>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>ghost variant</p>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <IconButton aria-label="Close (small)" icon={<CloseIcon />} size="sm" variant="ghost" />
            <IconButton aria-label="Close (medium)" icon={<CloseIcon />} size="md" variant="ghost" />
            <IconButton aria-label="Close (large)" icon={<CloseIcon />} size="lg" variant="ghost" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'with-icons',
    label: 'Representative icons',
    description: 'Common icon usage: close, chevron, heart, search, menu.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <IconButton aria-label="Close" icon={<CloseIcon />} />
        <IconButton aria-label="Expand" icon={<ChevronIcon />} />
        <IconButton aria-label="Wishlist" icon={<HeartIcon />} />
        <IconButton aria-label="Search" icon={<SearchIcon />} />
        <IconButton aria-label="Open menu" icon={<MenuIcon />} />
      </div>
    ),
  },
  {
    id: 'toggle-expanded',
    label: 'aria-expanded toggle',
    description: 'Demonstrates aria-expanded toggling with aria-controls.',
    render: () => <ExpandToggle />,
    instructions: 'Click the chevron button to toggle expanded state. aria-expanded attribute updates accordingly.',
  },
  {
    id: 'disabled-state',
    label: 'Disabled state',
    description: 'HTML disabled attribute is set — button is removed from focus order.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <IconButton aria-label="Close (disabled)" icon={<CloseIcon />} disabled />
        <IconButton aria-label="Search (disabled)" icon={<SearchIcon />} disabled variant="ghost" />
        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Tab skips disabled buttons (HTML disabled)
        </span>
      </div>
    ),
    instructions: 'Tab through — disabled buttons are skipped entirely.',
  },
];