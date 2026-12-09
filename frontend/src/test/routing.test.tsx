import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { createQueryClient } from '../services/queryClientConfig';
import App from '../App';

function renderAt(path: string) {
  const queryClient = createQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('Routing', () => {
  it('route / renders HomePage hero heading', async () => {
    renderAt('/');
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /build your perfect pc/i }),
      ).toBeInTheDocument();
    });
  });

  it('route /catalog renders heading Catalog', async () => {
    renderAt('/catalog');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Catalog' })).toBeInTheDocument();
    });
  });

  it('route /product/:id renders heading Product and shows the ID', async () => {
    renderAt('/product/some-uuid-123');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Product' })).toBeInTheDocument();
    });
    expect(screen.getByText(/some-uuid-123/)).toBeInTheDocument();
  });

  it('unknown route shows 404 heading', async () => {
    renderAt('/unknown-path');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    });
  });

  it('route /dev/tokens renders TokenPreview heading', async () => {
    renderAt('/dev/tokens');
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'PCShop — Token Preview' }),
      ).toBeInTheDocument();
    });
  });
});