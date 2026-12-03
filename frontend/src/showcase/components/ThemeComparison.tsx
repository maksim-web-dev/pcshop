/**
 * ThemeComparison — isolated three-theme comparison container.
 *
 * Renders the same presentational content (children factory) inside three
 * separate <div data-theme="X"> containers. CSS custom properties resolve
 * independently in each container because the browser recalculates
 * custom property inheritance from the [data-theme] attribute.
 *
 * IMPORTANT: This only works for PRESENTATIONAL components that do not read
 * from the Zustand themeStore. For store-connected components (ThemeSwitcher,
 * CartBadge, etc.), the global theme applies regardless of the container
 * data-theme — use global theme mode instead.
 *
 * The global themeStore and localStorage are NOT changed by this component.
 */

import type { ReactNode } from 'react';

type ThemeName = 'professional' | 'premium' | 'gaming';

const THEME_NAMES: ThemeName[] = ['professional', 'premium', 'gaming'];
const THEME_LABELS: Record<ThemeName, string> = {
  professional: 'Professional',
  premium: 'Premium',
  gaming: 'Gaming',
};

interface ThemeComparisonProps {
  renderContent: (theme: ThemeName) => ReactNode;
  label?: string;
}

export function ThemeComparison({ renderContent, label }: ThemeComparisonProps) {
  return (
    <div>
      {label && (
        <p
          style={{
            fontSize: '0.75rem',
            color: 'var(--color-text-muted)',
            marginBottom: '0.75rem',
          }}
        >
          {label}
        </p>
      )}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'flex-start',
        }}
      >
        {THEME_NAMES.map((theme) => (
          <div
            key={theme}
            data-theme={theme}
            data-testid={`comparison-panel-${theme}`}
            style={{
              flex: '1 1 240px',
              minWidth: '200px',
              background: 'var(--color-bg-page)',
              border: '1px solid var(--color-border-default)',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '0.5rem 0.75rem',
                borderBottom: '1px solid var(--color-border-default)',
                fontSize: '0.6875rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                background: 'var(--color-bg-elevated)',
              }}
            >
              {THEME_LABELS[theme]}
            </div>
            <div style={{ padding: '1rem' }}>
              {renderContent(theme)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}