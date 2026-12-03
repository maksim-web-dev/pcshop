import { useSearchParams } from 'react-router-dom';
import { parseCatalogUrl } from '../utils/catalogUrl';

export function CatalogPage() {
  const [searchParams] = useSearchParams();
  const state = parseCatalogUrl(searchParams);

  return (
    <main
      id="main-content"
      style={{
        padding: '2rem',
        background: 'var(--color-bg-page)',
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-body)',
        minHeight: '100vh',
      }}
    >
      <h1>Catalog</h1>
      <p>Catalog page — coming in Step 35</p>
      {state.search && <p>Search: {state.search}</p>}
      {state.productTypeId && <p>Product type: {state.productTypeId}</p>}
      {state.categoryId && <p>Category: {state.categoryId}</p>}
    </main>
  );
}