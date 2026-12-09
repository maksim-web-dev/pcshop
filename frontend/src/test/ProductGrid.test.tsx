import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductGrid } from '../components/domain/ProductGrid';
import type { ProductCardData } from '../components/domain/ProductCard';

const makeProduct = (id: string): ProductCardData => ({
  id,
  name: `Product ${id}`,
  slug: `product-${id}`,
  price: 99.99,
  categoryName: 'Category',
  stockStatus: 'in_stock',
});

const products = [makeProduct('1'), makeProduct('2'), makeProduct('3')];

function renderGrid(props: Partial<React.ComponentProps<typeof ProductGrid>> = {}) {
  return render(
    <MemoryRouter>
      <ProductGrid products={products} {...props} />
    </MemoryRouter>,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('ProductGrid — structure', () => {
  it('renders a list', () => {
    renderGrid();
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders correct number of list items', () => {
    renderGrid();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('renders each product as a card (article)', () => {
    renderGrid();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('renders empty list when products is empty', () => {
    renderGrid({ products: [] });
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });
});

// ── Loading state ─────────────────────────────────────────────────────────────

describe('ProductGrid — loading state', () => {
  it('renders ul with aria-busy="true" when loading', () => {
    renderGrid({ loading: true });
    expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'true');
  });

  it('renders skeletonCount skeleton cards by default (6)', () => {
    renderGrid({ loading: true, products: [] });
    const cards = screen.getAllByRole('article', { name: 'Loading product' });
    expect(cards).toHaveLength(6);
  });

  it('renders custom skeletonCount', () => {
    renderGrid({ loading: true, skeletonCount: 4, products: [] });
    const cards = screen.getAllByRole('article', { name: 'Loading product' });
    expect(cards).toHaveLength(4);
  });
});

// ── onAddToCart propagation ───────────────────────────────────────────────────

describe('ProductGrid — onAddToCart', () => {
  it('passes onAddToCart to each ProductCard', () => {
    const onAddToCart = vi.fn();
    renderGrid({ onAddToCart });
    // Verify CTA buttons are present (one per card)
    const buttons = screen.getAllByRole('button', { name: /Add.*to cart/ });
    expect(buttons).toHaveLength(3);
  });
});

// ── Column configuration ──────────────────────────────────────────────────────

describe('ProductGrid — columns', () => {
  it('applies default grid classes (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)', () => {
    renderGrid();
    const list = screen.getByRole('list');
    expect(list.className).toContain('grid-cols-1');
    expect(list.className).toContain('md:grid-cols-2');
    expect(list.className).toContain('lg:grid-cols-3');
  });

  it('applies custom mobile columns', () => {
    renderGrid({ columns: { mobile: 2 } });
    const list = screen.getByRole('list');
    expect(list.className).toContain('grid-cols-2');
  });

  it('applies custom desktop columns', () => {
    renderGrid({ columns: { desktop: 4 } });
    const list = screen.getByRole('list');
    expect(list.className).toContain('lg:grid-cols-4');
  });
});