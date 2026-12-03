import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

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

function App() {
  return (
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
  );
}

export default App;