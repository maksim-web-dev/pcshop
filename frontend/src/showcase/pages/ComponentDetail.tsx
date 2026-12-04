import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShowcaseShell } from '../components/ShowcaseShell';
import { ViewportControls } from '../components/ViewportControls';
import { ThemeControls } from '../components/ThemeControls';
import { ThemeComparison } from '../components/ThemeComparison';
import { findEntry, GROUP_LABELS } from '../registry';
import { DEFAULT_VIEWPORT_WIDTH } from '../viewportPresets';
import type { ComponentEntry, ComponentGroup, ScenarioDef } from '../types';

// ── Helpers ───────────────────────────────────────────────────────────────────

const STATUS_LABEL: Record<string, string> = {
  planned: 'Planned',
  implemented: 'Implemented',
  'partially-verified': 'Partially verified',
  verified: 'Verified',
};

const STATUS_COLOR: Record<string, string> = {
  planned: 'var(--color-text-muted)',
  implemented: 'var(--color-action-primary-bg)',
  'partially-verified': '#f59e0b',
  verified: '#22c55e',
};

function PlannedState({ name }: { name: string }) {
  return (
    <div
      aria-label={`${name} is a planned component`}
      style={{
        padding: '2rem',
        borderRadius: '8px',
        border: '2px dashed var(--color-border-default)',
        textAlign: 'center',
        color: 'var(--color-text-muted)',
      }}
    >
      <div
        style={{
          fontSize: '2rem',
          marginBottom: '0.5rem',
          fontFamily: 'var(--font-display)',
          color: 'var(--color-text-heading)',
        }}
      >
        {name}
      </div>
      <div style={{ fontSize: '0.9375rem', marginBottom: '0.25rem' }}>
        This component has not been implemented yet.
      </div>
      <div style={{ fontSize: '0.8125rem' }}>
        Status: <strong>planned</strong>
      </div>
    </div>
  );
}

function ScenarioPreview({
  scenario,
  viewportWidth,
  comparisonMode,
  comparisonAvailable,
}: {
  scenario: ScenarioDef;
  viewportWidth: number;
  comparisonMode: boolean;
  comparisonAvailable: boolean;
}) {
  const containerStyle: React.CSSProperties =
    viewportWidth > 0
      ? { width: viewportWidth, maxWidth: '100%', overflow: 'hidden', border: '1px dashed var(--color-border-default)', borderRadius: '4px' }
      : { width: '100%' };

  if (comparisonMode && comparisonAvailable) {
    return (
      <ThemeComparison
        label={`Scenario: ${scenario.label}`}
        renderContent={() => (
          <div style={viewportWidth > 0 ? { width: viewportWidth, overflow: 'hidden' } : {}}>
            {scenario.render?.()}
          </div>
        )}
      />
    );
  }

  return (
    <div style={containerStyle}>
      {scenario.render ? (
        scenario.render()
      ) : (
        <div style={{ padding: '1rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
          No render defined for this scenario.
        </div>
      )}
    </div>
  );
}

// ── Stateful content — receives key={splat} from parent so state resets on nav ─

function ComponentDetailContent({
  entry,
  group,
}: {
  entry: ComponentEntry;
  group: ComponentGroup;
}) {
  const [viewportWidth, setViewportWidth] = useState(DEFAULT_VIEWPORT_WIDTH);
  const [comparisonMode, setComparisonMode] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);

  const comparisonAvailable = !entry.storeConnected;
  const scenarios = entry.scenarios ?? [];
  const activeScenario: ScenarioDef | undefined =
    activeScenarioId != null
      ? scenarios.find((s) => s.id === activeScenarioId)
      : scenarios[0];

  return (
    <div className="showcase-detail-layout" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
      {/* Main content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Component header */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
            {GROUP_LABELS[group]} · #{entry.catalogNumber}
          </div>
          <h1
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              fontFamily: 'var(--font-display)',
              color: 'var(--color-text-heading)',
              marginBottom: '0.25rem',
            }}
          >
            {entry.name}
          </h1>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: STATUS_COLOR[entry.status],
                padding: '0.125rem 0.5rem',
                borderRadius: '3px',
                border: `1px solid ${STATUS_COLOR[entry.status]}`,
              }}
            >
              {STATUS_LABEL[entry.status]}
            </span>
            {entry.storeConnected && (
              <span
                title="This component reads from Zustand store. Isolated theme comparison is not available."
                style={{
                  fontSize: '0.6875rem',
                  color: 'var(--color-text-muted)',
                  padding: '0.125rem 0.5rem',
                  borderRadius: '3px',
                  border: '1px solid var(--color-border-default)',
                }}
              >
                store-connected
              </span>
            )}
            <span
              style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}
            >
              Spec: <code style={{ fontSize: '0.6875rem' }}>{entry.specRef}</code>
            </span>
          </div>
        </div>

        {/* Planned state */}
        {entry.status === 'planned' && (
          <PlannedState name={entry.name} />
        )}

        {/* Scenario selector — plain buttons; avoids incomplete ARIA tab contract */}
        {scenarios.length > 0 && (
          <>
            <div
              aria-label={`${entry.name} scenarios`}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '1rem' }}
            >
              {scenarios.map((scenario) => {
                const isActive = activeScenario?.id === scenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveScenarioId(scenario.id)}
                    style={{
                      padding: '0.375rem 0.75rem',
                      fontSize: '0.8125rem',
                      borderRadius: '4px',
                      border: '1px solid var(--color-border-default)',
                      cursor: 'pointer',
                      background: isActive ? 'var(--color-action-primary-bg)' : 'var(--color-bg-elevated)',
                      color: isActive ? 'var(--color-action-primary-fg)' : 'var(--color-text-primary)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>

            {activeScenario && (
              <>
                {activeScenario.description && (
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                    {activeScenario.description}
                  </p>
                )}
                {activeScenario.instructions && (
                  <div
                    style={{
                      padding: '0.5rem 0.75rem',
                      marginBottom: '0.75rem',
                      background: 'var(--color-bg-secondary)',
                      borderRadius: '4px',
                      fontSize: '0.8125rem',
                      color: 'var(--color-text-primary)',
                      borderLeft: '3px solid var(--color-action-primary-bg)',
                    }}
                  >
                    <strong>Interaction: </strong>{activeScenario.instructions}
                  </div>
                )}

                <div
                  aria-label={activeScenario.label}
                  style={{
                    border: '1px solid var(--color-border-default)',
                    borderRadius: '6px',
                    background: 'var(--color-bg-page)',
                    overflow: 'auto',
                  }}
                >
                  <ScenarioPreview
                    scenario={activeScenario}
                    viewportWidth={viewportWidth}
                    comparisonMode={comparisonMode}
                    comparisonAvailable={comparisonAvailable}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* Right-hand controls panel */}
      <div
        className="showcase-controls-panel"
        style={{
          width: '200px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <ThemeControls
          comparisonMode={comparisonMode}
          onToggleComparison={() => setComparisonMode((v) => !v)}
          comparisonAvailable={comparisonAvailable}
        />
        {scenarios.length > 0 && (
          <ViewportControls selected={viewportWidth} onChange={setViewportWidth} />
        )}
      </div>
    </div>
  );
}

// ── Route component ───────────────────────────────────────────────────────────

export function ComponentDetail() {
  const { '*': splat } = useParams<{ '*': string }>();
  const parts = (splat ?? '').split('/').filter(Boolean);
  const group = parts[0] as ComponentGroup | undefined;
  const componentId = parts[1];

  if (!group || !componentId) {
    return (
      <ShowcaseShell>
        <div style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
          Unknown showcase route. Select a component from the sidebar.
        </div>
      </ShowcaseShell>
    );
  }

  const validGroups = ['primitives', 'shell', 'product', 'sections'];
  if (!validGroups.includes(group)) {
    return (
      <ShowcaseShell>
        <div style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
          Unknown component group: <code>{group}</code>.
        </div>
      </ShowcaseShell>
    );
  }

  const entry = findEntry(group, componentId);

  if (!entry) {
    return (
      <ShowcaseShell>
        <div style={{ padding: '2rem', color: 'var(--color-text-muted)' }} role="alert">
          Component <code>{componentId}</code> not found in group{' '}
          <code>{GROUP_LABELS[group]}</code>.
        </div>
      </ShowcaseShell>
    );
  }

  return (
    <ShowcaseShell>
      {/* key={splat} remounts ComponentDetailContent on navigation, resetting all state */}
      <ComponentDetailContent key={splat} entry={entry} group={group} />
    </ShowcaseShell>
  );
}
