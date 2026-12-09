import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/app-shell/Header';
import { Footer } from './components/app-shell/Footer';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage })),
);
const ProductPage = lazy(() =>
  import('./pages/ProductPage').then((m) => ({ default: m.ProductPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
// import() inside the ternary — Rollup eliminates the false branch in production builds,
// so all dev modules are excluded from the production bundle.
const DevTokenPreview = import.meta.env.DEV
  ? lazy(() =>
      import('./components/dev/TokenPreview').then((m) => ({ default: m.TokenPreview })),
    )
  : null;

const DevApiInspector = import.meta.env.DEV
  ? lazy(() =>
      import('./components/dev/ApiInspector').then((m) => ({ default: m.ApiInspector })),
    )
  : null;

const DevShowcaseIndex = import.meta.env.DEV
  ? lazy(() =>
      import('./showcase').then((m) => ({ default: m.ShowcaseIndex })),
    )
  : null;

const DevComponentDetail = import.meta.env.DEV
  ? lazy(() =>
      import('./showcase').then((m) => ({ default: m.ComponentDetail })),
    )
  : null;

function LoadingFallback() {
  return (
    <div
      aria-busy="true"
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
      Loading…
    </div>
  );
}

// App shell (Header + Footer) is excluded from /dev/* and /showcase/* routes
// to prevent ARIA landmark duplication when showcase fixtures render these components.
function AppShell() {
  const { pathname } = useLocation();
  const showShell = !pathname.startsWith('/dev') && !pathname.startsWith('/showcase');

  const mainClass = [
    'min-h-screen',
    showShell
      ? 'pt-[var(--header-height-mobile)] lg:pt-[var(--header-height-desktop)]'
      : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Pages already provide <main id="main-content"> — AppShell uses a neutral div
  // so there is exactly one main landmark per page (the page component's own <main>).
  return (
    <>
      {showShell && <Header />}
      <div className={mainClass}>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            {DevTokenPreview ? <Route path="/dev/tokens" element={<DevTokenPreview />} /> : null}
            {DevApiInspector ? <Route path="/dev/api" element={<DevApiInspector />} /> : null}
            {DevShowcaseIndex ? <Route path="/showcase" element={<DevShowcaseIndex />} /> : null}
            {DevComponentDetail ? <Route path="/showcase/*" element={<DevComponentDetail />} /> : null}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>
      {showShell && <Footer />}
    </>
  );
}

function App() {
  return <AppShell />;
}

export default App;