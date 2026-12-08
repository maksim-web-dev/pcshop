/**
 * Dialog showcase scenarios.
 */

import React from 'react';
import { Button } from '../../components/ui/Button';
import { Dialog } from '../../components/ui/Dialog';
import type { ScenarioDef } from '../types';

// ── Scenario 1: Basic dialog ──────────────────────────────────────────────────

function BasicDialog() {
  const [open, setOpen] = React.useState(false);
  const [closeCount, setCloseCount] = React.useState(0);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        Close count: {closeCount}
      </p>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog
        open={open}
        onClose={() => { setOpen(false); setCloseCount((c) => c + 1); }}
        title="Basic Dialog"
      >
        <p style={{ margin: 0 }}>
          This is a basic dialog with body content. Click the backdrop, press Escape, or use
          the close button to dismiss.
        </p>
      </Dialog>
    </div>
  );
}

// ── Scenario 2: Dialog with actions ──────────────────────────────────────────

function DialogWithActions() {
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
        Open confirmation
      </Button>
      <Dialog
        open={open}
        onClose={() => { setOpen(false); setResult('cancelled'); }}
        title="Confirm Action"
        actions={
          <>
            <Button
              variant="ghost"
              onClick={() => { setOpen(false); setResult('cancelled'); }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => { setOpen(false); setResult('confirmed'); }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Are you sure you want to proceed? This action cannot be undone.
        </p>
      </Dialog>
    </div>
  );
}

// ── Scenario 3: Size variants ─────────────────────────────────────────────────

function DialogSizes() {
  const [openSize, setOpenSize] = React.useState<'sm' | 'md' | 'lg' | null>(null);

  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <Button variant="secondary" size="sm" onClick={() => setOpenSize('sm')}>
        Small (320px)
      </Button>
      <Button variant="secondary" size="sm" onClick={() => setOpenSize('md')}>
        Medium (480px)
      </Button>
      <Button variant="secondary" size="sm" onClick={() => setOpenSize('lg')}>
        Large (640px)
      </Button>
      {openSize && (
        <Dialog
          open={true}
          onClose={() => setOpenSize(null)}
          title={`${openSize.toUpperCase()} Dialog`}
          size={openSize}
        >
          <p style={{ margin: 0 }}>
            This dialog uses the <strong>{openSize}</strong> size variant.
            Max-width:{' '}
            {openSize === 'sm' ? '320px' : openSize === 'md' ? '480px' : '640px'}.
          </p>
        </Dialog>
      )}
    </div>
  );
}

// ── Scenario 4: Long content (overflow/scroll) ────────────────────────────────

function LongContentDialog() {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open long content
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Terms and Conditions"
        size="md"
        actions={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Accept
          </Button>
        }
      >
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} style={{ margin: '0 0 1rem 0' }}>
            Section {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        ))}
      </Dialog>
    </div>
  );
}

// ── Scenario 5: Keyboard interaction (focus trap demo) ───────────────────────

function KeyboardDialog() {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        Open the dialog, then use Tab to cycle through focusable elements. Press Escape to close.
      </p>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open keyboard demo
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Keyboard Focus Trap"
        actions={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Submit
            </Button>
          </>
        }
      >
        <p style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Tab cycles: First button → Cancel → Submit → First button (focus is trapped).
          Shift+Tab cycles in reverse.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
            Focusable button inside body
          </button>
        </div>
      </Dialog>
    </div>
  );
}

// ── Exports ───────────────────────────────────────────────────────────────────

export const dialogScenarios: ScenarioDef[] = [
  {
    id: 'basic',
    label: 'Basic dialog',
    description: 'Open/close counter verifies dismissal via backdrop, Escape, and close button.',
    render: () => <BasicDialog />,
    instructions: 'Click "Open dialog". Dismiss via backdrop click, Escape key, or the × close button. Counter increments on each close.',
  },
  {
    id: 'with-actions',
    label: 'Dialog with actions',
    description: 'Footer action buttons (OK + Cancel) in a confirmation dialog.',
    render: () => <DialogWithActions />,
    instructions: 'Click "Open confirmation". Click Confirm or Cancel to dismiss. Result is shown above the trigger.',
  },
  {
    id: 'sizes',
    label: 'Size variants',
    description: 'sm (320px), md (480px), and lg (640px) maximum width variants.',
    render: () => <DialogSizes />,
    instructions: 'Click each size button to open a dialog at that maximum width.',
  },
  {
    id: 'long-content',
    label: 'Long content (scroll)',
    description: 'Body overflows and scrolls independently while header and footer remain fixed.',
    render: () => <LongContentDialog />,
    instructions: 'Open the dialog and scroll the body content.',
  },
  {
    id: 'keyboard-interaction',
    label: 'Keyboard interaction',
    description: 'Focus trap demo — Tab cycles through focusable elements within the dialog.',
    render: () => <KeyboardDialog />,
    instructions: 'Open the dialog. Tab through: body button → Cancel → Submit → loops back. Shift+Tab reverses. Escape closes.',
  },
];

export default dialogScenarios;