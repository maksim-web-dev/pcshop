/**
 * SearchOverlay showcase scenarios.
 */

import React from 'react';
import { IconButton } from '../../components/ui/IconButton';
import { SearchIcon } from '../../components/ui/icons';
import { SearchOverlay } from '../../components/app-shell/SearchOverlay';
import type { ScenarioDef } from '../types';

// ── Scenario 1: Interactive open/close ────────────────────────────────────────

function InteractiveOverlay() {
  const [open, setOpen] = React.useState(false);
  const [submitted, setSubmitted] = React.useState('');

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      {submitted && (
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Search submitted: &ldquo;{submitted}&rdquo;
        </p>
      )}
      <IconButton
        aria-label="Open search"
        icon={<SearchIcon />}
        variant="ghost"
        onClick={() => setOpen(true)}
      />
      <SearchOverlay
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(q) => { setSubmitted(q); }}
      />
    </div>
  );
}

// ── Scenario 2: Pre-filled query ──────────────────────────────────────────────

function PrefilledOverlay() {
  const [open, setOpen] = React.useState(false);
  const [submitted, setSubmitted] = React.useState('');

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      {submitted && (
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Search submitted: &ldquo;{submitted}&rdquo;
        </p>
      )}
      <IconButton
        aria-label="Open search with pre-filled query"
        icon={<SearchIcon />}
        variant="ghost"
        onClick={() => setOpen(true)}
      />
      <SearchOverlay
        open={open}
        onClose={() => setOpen(false)}
        initialQuery="RTX 4090"
        onSubmit={(q) => { setSubmitted(q); }}
      />
    </div>
  );
}

// ── Scenario 3: Keyboard demo ─────────────────────────────────────────────────

function KeyboardOverlay() {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        Press Escape or click the backdrop to close.
      </p>
      <IconButton
        aria-label="Open keyboard demo search"
        icon={<SearchIcon />}
        variant="ghost"
        onClick={() => setOpen(true)}
      />
      <SearchOverlay
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={() => setOpen(false)}
      />
    </div>
  );
}

// ── Exports ───────────────────────────────────────────────────────────────────

export const searchOverlayScenarios: ScenarioDef[] = [
  {
    id: 'interactive',
    label: 'Interactive',
    description: 'Full open/close interaction with submit callback.',
    render: () => <InteractiveOverlay />,
    instructions: 'Click the search icon to open. Type a query and press Enter to submit. Dismiss via Escape, backdrop click, or the × button.',
  },
  {
    id: 'pre-filled',
    label: 'Pre-filled query',
    description: 'Overlay opens with an initialQuery pre-populated in the input.',
    render: () => <PrefilledOverlay />,
    instructions: 'Click the search icon. The input opens with "RTX 4090" pre-filled.',
  },
  {
    id: 'keyboard',
    label: 'Keyboard / Escape',
    description: 'Demonstrates Escape key and backdrop click dismissal.',
    render: () => <KeyboardOverlay />,
    instructions: 'Open the overlay, then press Escape or click the dark backdrop to close.',
  },
];

export default searchOverlayScenarios;