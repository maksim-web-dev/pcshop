/**
 * TokenPreview — development-only token verification page.
 *
 * NOT a production component. Rendered only in development mode.
 * Uses themeStore (shared with ThemeSwitcher) instead of independent useState.
 * DOM mutation is handled by main.tsx subscription — this component does not
 * directly manipulate document.documentElement or localStorage.
 */

import { useThemeStore } from '../../store/themeStore';
import { ThemeSwitcher } from '../app-shell/ThemeSwitcher';

// ── Color swatch data ─────────────────────────────────────────────────────────

const COLOR_TOKENS = [
  { label: 'bg-page',          token: '--color-bg-page' },
  { label: 'bg-card',          token: '--color-bg-card' },
  { label: 'bg-elevated',      token: '--color-bg-elevated' },
  { label: 'bg-secondary',     token: '--color-bg-secondary' },
  { label: 'bg-footer',        token: '--color-bg-footer' },
  { label: 'text-primary',     token: '--color-text-primary' },
  { label: 'text-secondary',   token: '--color-text-secondary' },
  { label: 'text-muted',       token: '--color-text-muted' },
  { label: 'text-link',        token: '--color-text-link' },
  { label: 'text-disabled',    token: '--color-text-disabled' },
  { label: 'action-primary',   token: '--color-action-primary-bg' },
  { label: 'action-fg',        token: '--color-action-primary-fg' },
  { label: 'action-hover',     token: '--color-action-primary-hover' },
  { label: 'border-default',   token: '--color-border-default' },
  { label: 'border-interactive', token: '--color-border-interactive' },
  { label: 'border-active',    token: '--color-border-active' },
  { label: 'focus-ring',       token: '--color-focus-ring' },
  { label: 'instock-fg',       token: '--color-status-instock-fg' },
  { label: 'error-fg',         token: '--color-status-error-fg' },
  { label: 'warning-fg',       token: '--color-status-warning-fg' },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function getTokenValue(token: string): string {
  if (typeof document === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

// ── Sub-components ────────────────────────────────────────────────────────────

function ColorSwatch({ label, token }: { label: string; token: string }) {
  const value = getTokenValue(token);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0' }}>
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

function GamingGradientCTA({ isGaming }: { isGaming: boolean }) {
  if (!isGaming) {
    return (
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
    );
  }

  // Gaming-only gradient uses --color-action-primary-bg (start) and --color-action-primary-bg-end
  return (
    <button
      style={{
        padding: '12px 24px',
        borderRadius: 'var(--radius-button)',
        background: 'linear-gradient(135deg, var(--color-action-primary-bg), var(--color-action-primary-bg-end))',
        color: 'var(--color-action-primary-fg)',
        border: 'none',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--size-body-base)',
        fontWeight: 600,
        cursor: 'pointer',
      }}
    >
      Primary CTA (gradient)
    </button>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function TokenPreview() {
  const theme = useThemeStore((s) => s.theme);
  const isGaming = theme === 'gaming';

  return (
    <div
      style={{
        fontFamily: 'var(--font-body)',
        background: 'var(--color-bg-page)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
        padding: '32px 24px',
      }}
    >
      {/* Development infrastructure header */}
      <div
        style={{
          background: 'var(--color-status-warning-bg)',
          color: 'var(--color-status-warning-fg)',
          padding: '8px 12px',
          borderRadius: 'var(--radius-badge)',
          fontSize: 'var(--size-body-sm)',
          marginBottom: 24,
          border: '1px solid var(--color-status-warning-fg)',
        }}
        role="note"
      >
        ⚠ Development tool — not a production page
      </div>

      <h1
        className="font-display text-heading-lg"
        style={{ marginBottom: 8 }}
      >
        PCShop — Token Preview
      </h1>
      <p
        className="text-body-sm"
        style={{ color: 'var(--color-text-muted)', marginBottom: 24 }}
      >
        Active theme: <strong>{theme}</strong>
      </p>

      {/* Theme switcher — uses shared themeStore */}
      <div style={{ marginBottom: 32 }}>
        <label
          id="theme-switcher-label"
          style={{
            display: 'block',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--size-body-sm)',
            color: 'var(--color-text-muted)',
            marginBottom: 8,
          }}
        >
          Theme controls:
        </label>
        <ThemeSwitcher variant="list" />
      </div>

      {/* Color tokens */}
      <section style={{ marginBottom: 40 }}>
        <h2
          className="font-display text-heading-sm"
          style={{ marginBottom: 16 }}
        >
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
        <h2
          className="font-display text-heading-sm"
          style={{ marginBottom: 16 }}
        >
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
          <p className="font-display text-heading-xl" style={{ lineHeight: 'var(--leading-heading)', marginBottom: 8 }}>
            Heading XL — display font
          </p>
          <p className="font-display text-heading-lg" style={{ lineHeight: 'var(--leading-heading)', marginBottom: 8 }}>
            Heading LG — display font
          </p>
          <p className="font-display text-heading-md" style={{ lineHeight: 'var(--leading-heading)', marginBottom: 8 }}>
            Heading MD — display font
          </p>
          <p className="font-body text-body-lg" style={{ lineHeight: 'var(--leading-body)', marginBottom: 4 }}>
            Body LG — body font
          </p>
          <p className="font-body text-body-base" style={{ lineHeight: 'var(--leading-body)', marginBottom: 4 }}>
            Body Base — body font
          </p>
          <p
            className="font-body text-body-sm"
            style={{ lineHeight: 'var(--leading-body)', color: 'var(--color-text-muted)' }}
          >
            Body SM muted — body font
          </p>
        </div>
      </section>

      {/* Action tokens */}
      <section style={{ marginBottom: 40 }}>
        <h2
          className="font-display text-heading-sm"
          style={{ marginBottom: 16 }}
        >
          Action Tokens
          {isGaming && (
            <span
              style={{
                marginLeft: 8,
                fontSize: 'var(--size-body-sm)',
                color: 'var(--color-text-muted)',
              }}
            >
              (gradient CTA — gaming only)
            </span>
          )}
        </h2>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <GamingGradientCTA isGaming={isGaming} />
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
            disabled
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
          >
            Disabled
          </button>
        </div>
      </section>

      {/* Status tokens */}
      <section>
        <h2
          className="font-display text-heading-sm"
          style={{ marginBottom: 16 }}
        >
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