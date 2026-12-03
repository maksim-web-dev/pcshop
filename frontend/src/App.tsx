import { TokenPreview } from './components/dev/TokenPreview';

// TokenPreview is rendered in development mode only.
// In production builds, a minimal foundation screen is shown instead.
// This avoids shipping the development inspection tool to production.
const isDev = import.meta.env.DEV;

function ProductionFoundation() {
  return (
    <main
      id="main-content"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'var(--color-bg-page)',
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <h1 style={{ fontSize: 'var(--size-heading-md)', fontFamily: 'var(--font-display)' }}>
        PCShop
      </h1>
    </main>
  );
}

function App() {
  if (isDev) {
    return <TokenPreview />;
  }
  return <ProductionFoundation />;
}

export default App;