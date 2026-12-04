/**
 * Token diagnostic fixture — development only.
 *
 * Renders representative design token values in three isolated theme containers.
 * Used to validate the three-theme comparison infrastructure.
 *
 * This is NOT a production catalog component.
 * Uses [data-theme="X"] on each container div so CSS custom properties cascade
 * correctly from the theme-scoped override blocks defined in the CSS files.
 *
 * The global themeStore and localStorage are NOT changed by this fixture.
 */

import React from 'react';

interface TokenRowProps {
  label: string;
  variable: string;
}

function TokenSwatch({ label, variable }: TokenRowProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
      <div
        aria-label={`${label} swatch`}
        style={{
          width: '1.5rem',
          height: '1.5rem',
          borderRadius: '0.25rem',
          background: `var(${variable})`,
          border: '1px solid rgba(128,128,128,0.3)',
          flexShrink: 0,
        }}
      />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
          {label}
        </div>
        <div style={{ fontSize: '0.625rem', color: 'var(--color-text-muted)', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {variable}
        </div>
      </div>
    </div>
  );
}

function TextSample({ label, style }: { label: string; style: React.CSSProperties }) {
  return (
    <div style={{ marginBottom: '0.375rem' }}>
      <span style={{ fontSize: '0.625rem', color: 'var(--color-text-muted)' }}>{label}: </span>
      <span style={{ ...style, fontSize: '0.875rem' }}>The quick brown fox</span>
    </div>
  );
}

function ThemePanel({ theme }: { theme: 'professional' | 'premium' | 'gaming' }) {
  const label = theme.charAt(0).toUpperCase() + theme.slice(1);

  return (
    <div
      data-theme={theme}
      data-testid={`theme-panel-${theme}`}
      style={{
        flex: '1 1 0',
        minWidth: '220px',
        background: 'var(--color-bg-page)',
        border: '1px solid var(--color-border-default)',
        borderRadius: '8px',
        padding: '1rem',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div
        style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--color-text-muted)',
          marginBottom: '0.75rem',
          paddingBottom: '0.5rem',
          borderBottom: '1px solid var(--color-border-default)',
        }}
      >
        {label}
      </div>

      <TokenSwatch label="bg-page" variable="--color-bg-page" />
      <TokenSwatch label="bg-elevated" variable="--color-bg-elevated" />
      <TokenSwatch label="bg-secondary" variable="--color-bg-secondary" />
      <TokenSwatch label="action-primary-bg" variable="--color-action-primary-bg" />
      <TokenSwatch label="border-default" variable="--color-border-default" />

      <div style={{ marginTop: '0.75rem', marginBottom: '0.5rem', borderTop: '1px solid var(--color-border-default)', paddingTop: '0.5rem' }}>
        <TextSample
          label="primary"
          style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-body)' }}
        />
        <TextSample
          label="muted"
          style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-body)' }}
        />
        <TextSample
          label="heading"
          style={{ color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)', fontWeight: 700 }}
        />
      </div>

      <div
        style={{
          marginTop: '0.75rem',
          padding: '0.5rem 0.875rem',
          background: theme === 'gaming'
            ? 'linear-gradient(135deg, var(--color-action-primary-bg), var(--color-action-primary-bg-end))'
            : 'var(--color-action-primary-bg)',
          color: 'var(--color-action-primary-fg)',
          borderRadius: 'var(--radius-button)',
          fontSize: '0.8125rem',
          fontWeight: 600,
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
        }}
      >
        Action button sample
      </div>
    </div>
  );
}

export function TokenDiagnosticFixture() {
  return (
    <div>
      <div
        style={{
          marginBottom: '0.75rem',
          padding: '0.5rem 0.75rem',
          background: 'rgba(255, 200, 0, 0.12)',
          border: '1px solid rgba(255, 200, 0, 0.3)',
          borderRadius: '4px',
          fontSize: '0.75rem',
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-body)',
        }}
      >
        <strong>Development-only diagnostic.</strong> Each panel renders inside{' '}
        <code>data-theme=&quot;X&quot;</code> — CSS custom properties resolve independently.
        The global theme and localStorage are NOT changed.
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'flex-start',
        }}
      >
        <ThemePanel theme="professional" />
        <ThemePanel theme="premium" />
        <ThemePanel theme="gaming" />
      </div>
    </div>
  );
}