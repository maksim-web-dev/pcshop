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

describe('App', () => {
  it('renders the token preview heading in dev mode at /dev/tokens', async () => {
    renderAt('/dev/tokens');
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'PCShop — Token Preview' }),
      ).toBeInTheDocument();
    });
  });

  it('renders theme switcher with all three themes (capitalized labels) at /dev/tokens', async () => {
    renderAt('/dev/tokens');
    await waitFor(() => {
      expect(screen.getByRole('listbox', { name: 'Select theme' })).toBeInTheDocument();
    });
    expect(screen.getByRole('option', { name: 'Professional' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Premium' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Gaming' })).toBeInTheDocument();
  });

  it('renders home page hero heading at /', async () => {
    renderAt('/');
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /build your perfect pc/i }),
      ).toBeInTheDocument();
    });
  });

  it('renders 404 page for unknown route', async () => {
    renderAt('/does-not-exist');
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    });
  });
});