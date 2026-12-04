import { Link } from 'react-router-dom';

export function NotFoundPage() {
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
      <h1>404 — Page Not Found</h1>
      <Link
        to="/"
        style={{ color: 'var(--color-action-primary-bg)', textDecoration: 'underline' }}
      >
        Go to Home
      </Link>
    </main>
  );
}