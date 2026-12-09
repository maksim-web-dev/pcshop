import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotFoundContent } from '../components/domain/NotFoundContent';

function renderNotFound(props: React.ComponentProps<typeof NotFoundContent> = {}) {
  return render(
    <MemoryRouter>
      <NotFoundContent {...props} />
    </MemoryRouter>,
  );
}

// ── Default rendering ─────────────────────────────────────────────────────────

describe('NotFoundContent — default rendering', () => {
  it('renders h1 with default title "Page Not Found"', () => {
    renderNotFound();
    expect(screen.getByRole('heading', { level: 1, name: 'Page Not Found' })).toBeInTheDocument();
  });

  it('renders default message', () => {
    renderNotFound();
    expect(screen.getByText(/The page you are looking for does not exist/)).toBeInTheDocument();
  });

  it('renders decorative 404 indicator as aria-hidden', () => {
    const { container } = renderNotFound();
    const indicator = container.querySelector('[aria-hidden="true"]');
    expect(indicator).toBeInTheDocument();
    expect(indicator?.textContent).toBe('404');
  });
});

// ── Navigation CTAs ───────────────────────────────────────────────────────────

describe('NotFoundContent — CTAs', () => {
  it('renders "Browse all products" link to /catalog', () => {
    renderNotFound();
    const link = screen.getByRole('link', { name: 'Browse all products' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/catalog');
  });

  it('renders "Go to Home" link to /', () => {
    renderNotFound();
    const link = screen.getByRole('link', { name: 'Go to Home' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/');
  });

  it('uses custom homeHref when provided', () => {
    renderNotFound({ homeHref: '/home' });
    expect(screen.getByRole('link', { name: 'Go to Home' })).toHaveAttribute('href', '/home');
  });
});

// ── Custom content ────────────────────────────────────────────────────────────

describe('NotFoundContent — custom content', () => {
  it('renders custom title', () => {
    renderNotFound({ title: 'Product Not Found' });
    expect(screen.getByRole('heading', { level: 1, name: 'Product Not Found' })).toBeInTheDocument();
  });

  it('renders custom message', () => {
    renderNotFound({ message: 'This product is not available.' });
    expect(screen.getByText('This product is not available.')).toBeInTheDocument();
  });

  it('renders both custom title and message', () => {
    renderNotFound({
      title: 'Product Not Available',
      message: 'This product is no longer available.',
    });
    expect(screen.getByRole('heading', { level: 1, name: 'Product Not Available' })).toBeInTheDocument();
    expect(screen.getByText('This product is no longer available.')).toBeInTheDocument();
  });
});
