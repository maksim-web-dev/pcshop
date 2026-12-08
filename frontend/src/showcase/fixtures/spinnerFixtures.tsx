/**
 * Spinner showcase scenarios.
 */

import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import type { ScenarioDef } from '../types';

export const spinnerScenarios: ScenarioDef[] = [
  {
    id: 'default-inline',
    label: 'Inline — all sizes',
    description: 'sm (16px), md (24px), lg (32px) spinners side-by-side.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Spinner size="sm" aria-label="Loading small" />
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>sm — 16px</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Spinner size="md" aria-label="Loading medium" />
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>md — 24px</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Spinner size="lg" aria-label="Loading large" />
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>lg — 32px</span>
        </div>
      </div>
    ),
  },
  {
    id: 'in-button-loading',
    label: 'Inside Button (loading state)',
    description: 'Spinner is aria-hidden inside a Button loading state — the button uses aria-busy instead.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button variant="primary" loading={true}>Save</Button>
        <Button variant="secondary" loading={true}>Processing</Button>
        <Button variant="ghost" loading={true}>Loading</Button>
      </div>
    ),
    instructions: 'Spinner inside button is aria-hidden; aria-busy="true" is set on the button for screen readers.',
  },
  {
    id: 'overlay-variant',
    label: 'Overlay variant (contained)',
    description: 'The overlay variant uses position:fixed in production. This demo shows it contained in a relative wrapper.',
    render: () => (
      <div style={{ padding: '2rem' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          Note: In production, overlay variant is position:fixed (full viewport). Shown here in a relative container for showcase purposes.
        </p>
        <div
          style={{
            position: 'relative',
            height: '200px',
            border: '1px dashed var(--color-border-default)',
            borderRadius: 'var(--radius-card)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--color-bg-overlay)',
            }}
          >
            <div style={{ width: '32px', height: '32px' }}>
              <Spinner size="lg" aria-label="Loading content" />
            </div>
          </div>
          <div style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
            Content behind overlay
          </div>
        </div>
      </div>
    ),
  },
];