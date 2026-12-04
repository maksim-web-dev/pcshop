import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <main
      id="main-content"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'var(--color-bg-page)',
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-body)',
        gap: '1rem',
      }}
    >
      <h1 style={{ fontSize: 'var(--size-heading-lg)', fontFamily: 'var(--font-display)' }}>
        PCShop
      </h1>
      <nav aria-label="Main navigation">
        <Link
          to="/catalog"
          style={{
            color: 'var(--color-action-primary-bg)',
            textDecoration: 'underline',
          }}
        >
          Browse Catalog
        </Link>
      </nav>
    </main>
  );
}