import { ThemeSwitcher } from '../../components/app-shell/ThemeSwitcher';
import { useThemeStore } from '../../store/themeStore';

interface ThemeControlsProps {
  comparisonMode: boolean;
  onToggleComparison: () => void;
  comparisonAvailable: boolean;
}

export function ThemeControls({
  comparisonMode,
  onToggleComparison,
  comparisonAvailable,
}: ThemeControlsProps) {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div>
      <p
        style={{
          fontSize: '0.6875rem',
          fontWeight: 600,
          color: 'var(--color-text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          marginBottom: '0.5rem',
        }}
      >
        Theme
      </p>

      <div style={{ marginBottom: '0.75rem' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.375rem' }}>
          Global: <strong style={{ color: 'var(--color-text-primary)' }}>{theme}</strong>
        </p>
        <ThemeSwitcher variant="list" />
      </div>

      <div style={{ borderTop: '1px solid var(--color-border-default)', paddingTop: '0.75rem' }}>
        <button
          type="button"
          disabled={!comparisonAvailable}
          aria-pressed={comparisonMode}
          onClick={onToggleComparison}
          style={{
            width: '100%',
            padding: '0.375rem 0.75rem',
            fontSize: '0.75rem',
            borderRadius: '4px',
            border: '1px solid var(--color-border-default)',
            cursor: comparisonAvailable ? 'pointer' : 'not-allowed',
            background: comparisonMode
              ? 'var(--color-action-primary-bg)'
              : 'var(--color-bg-elevated)',
            color: comparisonMode
              ? 'var(--color-action-primary-fg)'
              : comparisonAvailable
                ? 'var(--color-text-primary)'
                : 'var(--color-text-muted)',
            fontFamily: 'var(--font-body)',
            opacity: comparisonAvailable ? 1 : 0.5,
          }}
        >
          {comparisonMode ? 'Comparison ON' : 'Three-theme comparison'}
        </button>
        {!comparisonAvailable && (
          <p
            style={{
              fontSize: '0.625rem',
              color: 'var(--color-text-muted)',
              marginTop: '0.375rem',
              fontStyle: 'italic',
            }}
          >
            Not available for store-connected components. Use global theme mode.
          </p>
        )}
        {comparisonMode && (
          <p
            style={{
              fontSize: '0.625rem',
              color: 'var(--color-text-muted)',
              marginTop: '0.375rem',
            }}
          >
            Global theme and localStorage are unchanged.
          </p>
        )}
      </div>
    </div>
  );
}