/**
 * Drawer showcase scenarios.
 */

import React from 'react';
import { Button } from '../../components/ui/Button';
import { Drawer } from '../../components/ui/Drawer';
import type { ScenarioDef } from '../types';

// ── Scenario 1: Right drawer (default) ───────────────────────────────────────

function RightDrawer() {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open right drawer
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side="right"
        title="Right Drawer"
      >
        <p style={{ margin: 0 }}>
          This drawer slides in from the right side. Click the backdrop, press Escape, or use
          the close button to dismiss.
        </p>
      </Drawer>
    </div>
  );
}

// ── Scenario 2: Left drawer ───────────────────────────────────────────────────

function LeftDrawer() {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open left drawer
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side="left"
        title="Left Drawer"
      >
        <p style={{ margin: 0 }}>
          This drawer slides in from the left side. Useful for navigation drawers and filter
          panels on mobile.
        </p>
      </Drawer>
    </div>
  );
}

// ── Scenario 3: Drawer with actions ──────────────────────────────────────────

function DrawerWithActions() {
  const [open, setOpen] = React.useState(false);
  const [result, setResult] = React.useState<string>('');

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      {result && (
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Result: {result}
        </p>
      )}
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open filter drawer
      </Button>
      <Drawer
        open={open}
        onClose={() => { setOpen(false); setResult('dismissed'); }}
        side="right"
        title="Filter Options"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
            Filter content goes here (checkboxes, ranges, etc.).
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <Button
              variant="ghost"
              onClick={() => { setOpen(false); setResult('cleared'); }}
            >
              Clear all
            </Button>
            <Button
              variant="primary"
              onClick={() => { setOpen(false); setResult('applied'); }}
            >
              Apply filters
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}

// ── Scenario 4: Full-size drawer ──────────────────────────────────────────────

function FullDrawer() {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open full-width drawer
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side="right"
        title="Full-Width Drawer"
        size="full"
      >
        <p style={{ margin: 0 }}>
          This drawer uses <code>size="full"</code> — no max-width constraint. On desktop it
          spans the full viewport width.
        </p>
      </Drawer>
    </div>
  );
}

// ── Scenario 5: Keyboard interaction ─────────────────────────────────────────

function KeyboardDrawer() {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        Open the drawer, then use Tab to cycle through focusable elements. Press Escape to close.
      </p>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open keyboard demo
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Keyboard Focus Trap"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
            Tab cycles: First button → Second button → Close → First button. Focus is trapped
            within the drawer. Shift+Tab reverses direction.
          </p>
          <button
            style={{
              padding: '0.5rem 1rem',
              background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border-default)',
              borderRadius: 'var(--radius-button)',
              color: 'var(--color-text-primary)',
              cursor: 'pointer',
            }}
          >
            First focusable button
          </button>
          <button
            style={{
              padding: '0.5rem 1rem',
              background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border-default)',
              borderRadius: 'var(--radius-button)',
              color: 'var(--color-text-primary)',
              cursor: 'pointer',
            }}
          >
            Second focusable button
          </button>
        </div>
      </Drawer>
    </div>
  );
}

// ── Exports ───────────────────────────────────────────────────────────────────

export const drawerScenarios: ScenarioDef[] = [
  {
    id: 'right-default',
    label: 'Right drawer (default)',
    description: 'Standard right-side drawer. Dismiss via backdrop, Escape, or close button.',
    render: () => <RightDrawer />,
    instructions: 'Click "Open right drawer". Dismiss via backdrop click, Escape key, or the × close button.',
  },
  {
    id: 'left',
    label: 'Left drawer',
    description: 'Drawer slides in from the left side.',
    render: () => <LeftDrawer />,
    instructions: 'Click "Open left drawer". Panel appears from the left edge.',
  },
  {
    id: 'with-actions',
    label: 'Drawer with actions',
    description: 'Drawer containing filter-like content with action buttons.',
    render: () => <DrawerWithActions />,
    instructions: 'Open the drawer. Click "Apply filters" or "Clear all". Result is shown above the trigger.',
  },
  {
    id: 'full-size',
    label: 'Full-size drawer',
    description: 'size="full" — no max-width constraint; spans full viewport width.',
    render: () => <FullDrawer />,
    instructions: 'The drawer panel covers the full viewport width at all screen sizes.',
  },
  {
    id: 'keyboard-interaction',
    label: 'Keyboard interaction',
    description: 'Focus trap demo — Tab cycles through focusable elements within the drawer.',
    render: () => <KeyboardDrawer />,
    instructions: 'Open the drawer. Tab through elements — focus is trapped. Shift+Tab reverses. Escape closes.',
  },
];

export default drawerScenarios;