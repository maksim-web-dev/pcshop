import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  REGISTRY_BY_GROUP,
  GROUP_LABELS,
  ALL_GROUPS,
  filterRegistry,
} from '../registry';
import type { ComponentGroup } from '../types';

const STATUS_BADGE: Record<string, { label: string; color: string }> = {
  planned: { label: 'planned', color: 'var(--color-text-muted)' },
  implemented: { label: 'impl', color: 'var(--color-action-primary-bg)' },
  'partially-verified': { label: 'partial', color: '#f59e0b' },
  verified: { label: 'verified', color: '#22c55e' },
};

export function ShowcaseNav() {
  const { pathname } = useLocation();
  const showcaseParts = pathname.startsWith('/showcase/')
    ? pathname.slice('/showcase/'.length).split('/')
    : [];
  const activeComponentId = showcaseParts.length >= 2 ? showcaseParts[1] : undefined;
  const [search, setSearch] = useState('');

  const filteredEntries = filterRegistry(search);
  const filteredIds = new Set(filteredEntries.map((e) => e.id));

  return (
    <nav
      aria-label="Component showcase navigation"
      className="showcase-nav"
      style={{
        width: '220px',
        flexShrink: 0,
        height: '100%',
        overflowY: 'auto',
        borderRight: '1px solid var(--color-border-default)',
        background: 'var(--color-bg-elevated)',
        padding: '0.75rem 0',
      }}
    >
      <div style={{ padding: '0 0.75rem 0.75rem' }}>
        <input
          type="search"
          placeholder="Search components…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search components"
          style={{
            width: '100%',
            padding: '0.375rem 0.5rem',
            fontSize: '0.8125rem',
            borderRadius: '4px',
            border: '1px solid var(--color-border-interactive)',
            background: 'var(--color-bg-page)',
            color: 'var(--color-text-primary)',
            fontFamily: 'var(--font-body)',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {ALL_GROUPS.map((group: ComponentGroup) => {
        const entries = REGISTRY_BY_GROUP[group].filter((e) => filteredIds.has(e.id));
        if (entries.length === 0) return null;

        return (
          <div key={group}>
            <div
              style={{
                padding: '0.5rem 0.75rem 0.25rem',
                fontSize: '0.6875rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
              }}
            >
              {GROUP_LABELS[group]}
            </div>
            {entries.map((entry) => {
              const isActive = activeComponentId === entry.id;
              const badge = STATUS_BADGE[entry.status];
              return (
                <Link
                  key={entry.id}
                  to={`/showcase/${group}/${entry.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.3125rem 0.75rem',
                    textDecoration: 'none',
                    fontSize: '0.8125rem',
                    color: isActive ? 'var(--color-action-primary-fg)' : 'var(--color-text-primary)',
                    background: isActive ? 'var(--color-action-primary-bg)' : 'transparent',
                    borderRadius: '0 4px 4px 0',
                    marginRight: '0.5rem',
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {entry.name}
                  </span>
                  {entry.status !== 'planned' && (
                    <span
                      style={{
                        fontSize: '0.5625rem',
                        fontWeight: 700,
                        color: isActive ? 'var(--color-action-primary-fg)' : badge.color,
                        flexShrink: 0,
                        marginLeft: '0.25rem',
                      }}
                    >
                      {badge.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        );
      })}

      {filteredEntries.length === 0 && (
        <p
          style={{
            padding: '1rem 0.75rem',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
          }}
        >
          No components match "{search}".
        </p>
      )}
    </nav>
  );
}