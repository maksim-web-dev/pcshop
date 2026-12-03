import { Link } from 'react-router-dom';
import { ShowcaseShell } from '../components/ShowcaseShell';
import { TokenDiagnosticFixture } from '../fixtures/tokenDiagnostic';
import { REGISTRY, GROUP_LABELS, ALL_GROUPS, REGISTRY_BY_GROUP } from '../registry';
import type { ComponentGroup } from '../types';

const TOTAL = REGISTRY.length;
const IMPLEMENTED = REGISTRY.filter((e) => e.status !== 'planned').length;

export function ShowcaseIndex() {
  return (
    <ShowcaseShell>
      <div style={{ maxWidth: '900px' }}>
        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-text-heading)',
            marginBottom: '0.25rem',
          }}
        >
          Component Showcase
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
          {IMPLEMENTED} of {TOTAL} components implemented. Select a component from the sidebar.
        </p>

        {/* Summary table */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '2rem',
          }}
        >
          {ALL_GROUPS.map((group: ComponentGroup) => {
            const entries = REGISTRY_BY_GROUP[group];
            const impl = entries.filter((e) => e.status !== 'planned').length;
            return (
              <div
                key={group}
                style={{
                  flex: '1 1 180px',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--color-border-default)',
                  borderRadius: '6px',
                  background: 'var(--color-bg-elevated)',
                }}
              >
                <div
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-muted)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {GROUP_LABELS[group]}
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-text-heading)', fontFamily: 'var(--font-heading)' }}>
                  {impl}/{entries.length}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>implemented</div>
                <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
                  {entries
                    .filter((e) => e.status !== 'planned')
                    .map((e) => (
                      <Link
                        key={e.id}
                        to={`/showcase/${group}/${e.id}`}
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--color-action-primary)',
                          textDecoration: 'none',
                        }}
                      >
                        {e.name}
                      </Link>
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Token diagnostic */}
        <section aria-labelledby="diagnostic-heading">
          <h2
            id="diagnostic-heading"
            style={{
              fontSize: '1.125rem',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-text-heading)',
              marginBottom: '0.75rem',
            }}
          >
            Three-theme token diagnostic
          </h2>
          <TokenDiagnosticFixture />
        </section>
      </div>
    </ShowcaseShell>
  );
}