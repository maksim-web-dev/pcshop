import { useParams } from 'react-router-dom';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();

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
      <h1>Product</h1>
      <p>Product page — coming in Step 35</p>
      {id && <p>Product ID: {id}</p>}
    </main>
  );
}