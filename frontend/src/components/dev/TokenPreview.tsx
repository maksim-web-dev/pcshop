import { useState } from 'react';
import { type ThemeName, THEME_NAMES } from '../../types/theme';

const COLOR_TOKENS = [
  { label: 'bg-page',         token: '--color-bg-page' },
  { label: 'bg-card',         token: '--color-bg-card' },
  { label: 'bg-elevated',     token: '--color-bg-elevated' },
  { label: 'bg-secondary',    token: '--color-bg-secondary' },
  { label: 'bg-footer',       token: '--color-bg-footer' },
  { label: 'text-primary',    token: '--color-text-primary' },
  { label: 'text-secondary',  token: '--color-text-secondary' },
  { label: 'text-muted',      token: '--color-text-muted' },
  { label: 'text-link',       token: '--color-text-link' },
  { label: 'text-disabled',   token: '--color-text-disabled' },
  { label: 'action-primary',  token: '--color-action-primary-bg' },
  { label: 'action-fg',       token: '--color-action-primary-fg' },
  { label: 'action-hover',    token: '--color-action-primary-hover' },
  { label: 'border-default',  token: '--color-border-default' },
  { label: 'border-interactive', token: '--color-border-interactive' },
  { label: 'border-active',   token: '--color-border-active' },
  { label: 'focus-ring',      token: '--color-focus-ring' },
  { label: 'instock-fg',      token: '--color-status-instock-fg' },
  { label: 'error-fg',        token: '--color-status-error-fg' },
  { label: 'warning-fg',      token: '--color-status-warning-fg' },
];

function getTokenValue(token: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

function ColorSwatch({ label, token }: { label: string; token: string }) {
  const value = getTokenValue(token);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 0' }}>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 4,
          background: `var(${token})`,
          border: '1px solid rgba(128,128,128,0.3)',
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--color-text-primary)' }}>
        <strong>{label}</strong>
        {value ? ` = ${value}` : ''}
      </span>
    </div>
  );
}

export function TokenPreview() {
  const [theme, setTheme] = useState<ThemeName>(() => {
    const stored = localStorage.getItem('pcshop-theme');
    return (stored === 'premium' || stored === 'gaming' || stored === 'professional')
      ? stored
      : 'professional';
  });

  function applyTheme(next: ThemeName) {
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('pcshop-theme', next);
    setTheme(next);
  }

  return (
    <div
      style={{
        fontFamily: 'var(--font-body)',
        background: 'var(--color-bg-page)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
        padding: '32px',
      }}
    >
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-lg)', marginBottom: 8 }}>
        PCShop — Token Preview
      </h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--size-body-sm)', marginBottom: 24 }}>
        Development tool. Not a production page. Active theme: <strong>{theme}</strong>
      </p>

      {/* Theme switcher */}
      <div
        role="listbox"
        aria-label="Select theme"
        style={{ display: 'flex', gap: 8, marginBottom: 32 }}
      >
        {THEME_NAMES.map((t) => (
          <button
            key={t}
            role="option"
            aria-selected={theme === t}
            onClick={() => applyTheme(t)}
            style={{
              padding: '8px 16px',
              borderRadius: 'var(--radius-button)',
              border: `2px solid ${theme === t ? 'var(--color-border-active)' : 'var(--color-border-interactive)'}`,
              background: theme === t ? 'var(--color-action-primary-bg)' : 'var(--color-bg-card)',
              color: theme === t ? 'var(--color-action-primary-fg)' : 'var(--color-text-primary)',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--size-body-sm)',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Color tokens */}
      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-sm)', marginBottom: 16 }}>
          Color Tokens
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 4,
            background: 'var(--color-bg-card)',
            padding: 16,
            borderRadius: 'var(--radius-card)',
            boxShadow: 'var(--shadow-card)',
            border: '1px solid var(--color-border-default)',
          }}
        >
          {COLOR_TOKENS.map(({ label, token }) => (
            <ColorSwatch key={token} label={label} token={token} />
          ))}
        </div>
      </section>

      {/* Typography */}
      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-sm)', marginBottom: 16 }}>
          Typography
        </h2>
        <div
          style={{
            background: 'var(--color-bg-card)',
            padding: 24,
            borderRadius: 'var(--radius-card)',
            boxShadow: 'var(--shadow-card)',
            border: '1px solid var(--color-border-default)',
          }}
        >
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-xl)', lineHeight: 'var(--leading-heading)', marginBottom: 8 }}>
            Heading XL — display font
          </p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-lg)', lineHeight: 'var(--leading-heading)', marginBottom: 8 }}>
            Heading LG — display font
          </p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-md)', lineHeight: 'var(--leading-heading)', marginBottom: 8 }}>
            Heading MD — display font
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--size-body-lg)', lineHeight: 'var(--leading-body)', marginBottom: 4 }}>
            Body LG — body font
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--size-body-base)', lineHeight: 'var(--leading-body)', marginBottom: 4 }}>
            Body Base — body font
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--size-body-sm)', lineHeight: 'var(--leading-body)', color: 'var(--color-text-muted)' }}>
            Body SM muted — body font
          </p>
        </div>
      </section>

      {/* CTA sample */}
      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-sm)', marginBottom: 16 }}>
          Action Tokens
        </h2>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            style={{
              padding: '12px 24px',
              borderRadius: 'var(--radius-button)',
              background: 'var(--color-action-primary-bg)',
              color: 'var(--color-action-primary-fg)',
              border: 'none',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--size-body-base)',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Primary CTA
          </button>
          <button
            style={{
              padding: '12px 24px',
              borderRadius: 'var(--radius-button)',
              background: 'transparent',
              color: 'var(--color-action-secondary-fg)',
              border: `2px solid var(--color-action-secondary-border)`,
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--size-body-base)',
              cursor: 'pointer',
            }}
          >
            Secondary CTA
          </button>
          <button
            style={{
              padding: '12px 24px',
              borderRadius: 'var(--radius-button)',
              background: 'var(--color-action-disabled-bg)',
              color: 'var(--color-action-disabled-fg)',
              border: 'none',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--size-body-base)',
              cursor: 'not-allowed',
            }}
            disabled
          >
            Disabled
          </button>
        </div>
      </section>

      {/* Status */}
      <section>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--size-heading-sm)', marginBottom: 16 }}>
          Status Tokens
        </h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['success', 'warning', 'error', 'info'] as const).map((s) => (
            <span
              key={s}
              style={{
                padding: '4px 12px',
                borderRadius: 'var(--radius-badge)',
                background: `var(--color-status-${s}-bg)`,
                color: `var(--color-status-${s}-fg)`,
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--size-caption)',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
