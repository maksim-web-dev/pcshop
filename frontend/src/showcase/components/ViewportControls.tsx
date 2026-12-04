import { VIEWPORT_PRESETS } from '../viewportPresets';

interface ViewportControlsProps {
  selected: number;
  onChange: (width: number) => void;
}

export function ViewportControls({ selected, onChange }: ViewportControlsProps) {
  return (
    <div>
      <p
        style={{
          fontSize: '0.6875rem',
          fontWeight: 600,
          color: 'var(--color-text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          marginBottom: '0.375rem',
        }}
      >
        Container width
      </p>
      <p
        style={{
          fontSize: '0.625rem',
          color: 'var(--color-text-muted)',
          marginBottom: '0.5rem',
          fontStyle: 'italic',
        }}
      >
        Note: sets container width, not browser viewport. Media queries are not affected.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
        {VIEWPORT_PRESETS.map((preset) => (
          <button
            key={preset.width}
            type="button"
            aria-pressed={selected === preset.width}
            onClick={() => onChange(preset.width)}
            style={{
              padding: '0.25rem 0.5rem',
              fontSize: '0.75rem',
              borderRadius: '4px',
              border: '1px solid var(--color-border-default)',
              cursor: 'pointer',
              background:
                selected === preset.width
                  ? 'var(--color-action-primary-bg)'
                  : 'var(--color-bg-elevated)',
              color:
                selected === preset.width
                  ? 'var(--color-action-primary-fg)'
                  : 'var(--color-text-primary)',
              fontFamily: 'var(--font-body)',
            }}
          >
            {preset.widthLabel}
          </button>
        ))}
      </div>
    </div>
  );
}