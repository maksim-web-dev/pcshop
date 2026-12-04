import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShowcaseNav } from './ShowcaseNav';

interface ShowcaseShellProps {
  children: ReactNode;
}

export function ShowcaseShell({ children }: ShowcaseShellProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: 'var(--color-bg-page)',
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Development-mode header — not the production Header component */}
      <header
        role="banner"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '0.5rem 1rem',
          borderBottom: '1px solid var(--color-border-default)',
          background: 'var(--color-bg-elevated)',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: '0.625rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '0.1875rem 0.5rem',
            borderRadius: '3px',
            background: '#f59e0b',
            color: '#000',
            flexShrink: 0,
          }}
        >
          DEV TOOL
        </span>
        <Link
          to="/showcase"
          style={{
            fontWeight: 700,
            fontSize: '0.9375rem',
            color: 'var(--color-text-primary)',
            textDecoration: 'none',
            fontFamily: 'var(--font-display)',
          }}
        >
          PCShop Component Showcase
        </Link>
        <div style={{ flex: 1 }} />
        <nav aria-label="Dev tools" style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8125rem' }}>
          <Link
            to="/dev/tokens"
            style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}
          >
            /dev/tokens
          </Link>
          <Link
            to="/dev/api"
            style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}
          >
            /dev/api
          </Link>
        </nav>
      </header>

      {/* Body: sidebar nav + content (stacks vertically on narrow screens) */}
      <div className="showcase-body" style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <ShowcaseNav />
        <main
          id="showcase-main"
          role="main"
          aria-label="Component preview"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.5rem',
            minWidth: 0,
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}