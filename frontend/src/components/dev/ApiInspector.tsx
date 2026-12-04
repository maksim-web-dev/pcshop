import { useState } from 'react';
import { ThemeSwitcher } from '../app-shell/ThemeSwitcher';
import { useThemeStore } from '../../store/themeStore';
import { useProductTypes } from '../../hooks/useProductTypes';
import { useCategories } from '../../hooks/useCategories';
import { useProducts, useProduct } from '../../hooks/useProducts';
import { normalizeError } from '../../services/api';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '2rem', borderTop: '1px solid var(--color-border-default)', paddingTop: '1rem' }}>
      <h2 style={{ fontSize: 'var(--size-heading-sm)', marginBottom: '0.5rem' }}>{title}</h2>
      {children}
    </section>
  );
}

export function ApiInspector() {
  const theme = useThemeStore((s) => s.theme);
  const [counter, setCounter] = useState(0);
  const [selectedId, setSelectedId] = useState('');

  const ptResult = useProductTypes();
  const catResult = useCategories();
  const prodResult = useProducts({ page: 1, limit: 6, sortBy: 'createdAt', sortDir: 'desc' });
  const singleResult = useProduct(selectedId || undefined);

  return (
    <div
      style={{
        padding: '1.5rem',
        background: 'var(--color-bg-page)',
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--font-body)',
        minHeight: '100vh',
      }}
    >
      <h1 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
        PCShop — API Inspector
      </h1>
      <p role="note" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
        Development-only tool — not included in production build
      </p>

      <Section title="Theme">
        <p>Current: <strong>{theme}</strong></p>
        <ThemeSwitcher variant="list" />
      </Section>

      <Section title="Counter (persists across theme switches)">
        <button
          onClick={() => setCounter((c) => c + 1)}
          style={{
            padding: '0.25rem 0.75rem',
            marginRight: '0.5rem',
            background: 'var(--color-action-primary-bg)',
            color: 'var(--color-action-primary-fg)',
            border: 'none',
            borderRadius: 'var(--radius-button)',
            cursor: 'pointer',
          }}
        >
          Increment
        </button>
        <button
          onClick={() => setCounter(0)}
          style={{
            padding: '0.25rem 0.75rem',
            background: 'var(--color-bg-elevated)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border-default)',
            borderRadius: 'var(--radius-button)',
            cursor: 'pointer',
          }}
        >
          Reset
        </button>
        <span style={{ marginLeft: '1rem' }}>Value: <strong>{counter}</strong></span>
      </Section>

      <Section title="Product Types">
        {ptResult.isLoading && <p aria-busy="true">Loading...</p>}
        {ptResult.error && <p>Error: {normalizeError(ptResult.error).message}</p>}
        {ptResult.data && ptResult.data.length === 0 && <p>No product types found</p>}
        {ptResult.data && ptResult.data.length > 0 && (
          <ul>
            {ptResult.data.map((pt) => (
              <li key={pt.id}>{pt.name} — {pt.id}</li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Categories">
        {catResult.isLoading && <p aria-busy="true">Loading...</p>}
        {catResult.error && <p>Error: {normalizeError(catResult.error).message}</p>}
        {catResult.data && catResult.data.length === 0 && <p>No categories found</p>}
        {catResult.data && catResult.data.length > 0 && (
          <ul>
            {catResult.data.map((cat) => (
              <li key={cat.id}>{cat.name} — {cat.id}</li>
            ))}
          </ul>
        )}
      </Section>

      <Section title={`Products (page 1, limit 6, sorted by newest)`}>
        {prodResult.isLoading && <p aria-busy="true">Loading...</p>}
        {prodResult.error && <p>Error: {normalizeError(prodResult.error).message}</p>}
        {prodResult.data && prodResult.data.data.length === 0 && <p>No products found</p>}
        {prodResult.data && (
          <>
            <p>Total: {prodResult.data.meta.total} | Pages: {prodResult.data.meta.totalPages}</p>
            <ul>
              {prodResult.data.data.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => setSelectedId(p.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-action-primary-bg)', textDecoration: 'underline', padding: 0 }}
                  >
                    {p.name}
                  </button>
                  {' '}— {p.price} — stock: {p.stock}
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>

      <Section title="Product Detail">
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Product UUID:
          <input
            type="text"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            placeholder="Enter product UUID"
            style={{
              marginLeft: '0.5rem',
              padding: '0.25rem 0.5rem',
              background: 'var(--color-bg-elevated)',
              color: 'var(--color-text-primary)',
              border: '1px solid var(--color-border-interactive)',
              borderRadius: 'var(--radius-input)',
              width: '20rem',
            }}
          />
        </label>
        {singleResult.isLoading && selectedId && <p aria-busy="true">Loading...</p>}
        {singleResult.error && <p>Error: {normalizeError(singleResult.error).message}</p>}
        {singleResult.data && (
          <div>
            <p><strong>{singleResult.data.name}</strong></p>
            <p>Price: {singleResult.data.price} | Active: {String(singleResult.data.isActive)}</p>
            {singleResult.data.description && <p>{singleResult.data.description}</p>}
            {singleResult.data.parameters.length > 0 && (
              <ul>
                {singleResult.data.parameters.map((param) => (
                  <li key={param.key}>{param.name}: {param.value}{param.unit ? ` ${param.unit}` : ''}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Section>

      <Section title="Current Query Parameters">
        <pre style={{ fontSize: '0.75rem', overflow: 'auto' }}>
          {JSON.stringify({ selectedId, theme }, null, 2)}
        </pre>
      </Section>
    </div>
  );
}