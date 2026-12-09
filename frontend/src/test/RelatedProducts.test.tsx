import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { RelatedProducts } from '../components/domain/RelatedProducts';
import type { ProductCardData } from '../components/domain/ProductCard';

const PRODUCTS: ProductCardData[] = [
  {
    id: 'prod-1',
    name: 'Corsair DDR5 32GB',
    slug: 'corsair-ddr5-32gb',
    price: '159.99',
    categoryName: 'RAM',
    stockStatus: 'in_stock',
    stockCount: 10,
  },
  {
    id: 'prod-2',
    name: 'Kingston DDR5 16GB',
    slug: 'kingston-ddr5-16gb',
    price: '89.99',
    categoryName: 'RAM',
    stockStatus: 'in_stock',
    stockCount: 5,
  },
  {
    id: 'prod-3',
    name: 'G.Skill DDR5 64GB',
    slug: 'gskill-ddr5-64gb',
    price: '299.99',
    categoryName: 'RAM',
    stockStatus: 'out_of_stock',
  },
  {
    id: 'prod-4',
    name: 'Extra Product',
    slug: 'extra-product',
    price: '49.99',
    categoryName: 'RAM',
    stockStatus: 'in_stock',
    stockCount: 2,
  },
];

function renderRelated(props: React.ComponentProps<typeof RelatedProducts>) {
  return render(
    <MemoryRouter>
      <RelatedProducts {...props} />
    </MemoryRouter>,
  );
}

// ── Rendering ─────────────────────────────────────────────────────────────────

describe('RelatedProducts — rendering', () => {
  it('renders a section landmark', () => {
    renderRelated({ products: PRODUCTS.slice(0, 3) });
    expect(screen.getByRole('region')).toBeInTheDocument();
  });

  it('section has accessible name from title prop', () => {
    renderRelated({ products: PRODUCTS.slice(0, 3) });
    expect(screen.getByRole('region', { name: 'Related Products' })).toBeInTheDocument();
  });

  it('renders default heading "Related Products"', () => {
    renderRelated({ products: PRODUCTS.slice(0, 3) });
    expect(screen.getByRole('heading', { name: 'Related Products' })).toBeInTheDocument();
  });

  it('renders custom title when provided', () => {
    renderRelated({ products: PRODUCTS.slice(0, 1), title: 'You may also like' });
    expect(screen.getByRole('heading', { name: 'You may also like' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'You may also like' })).toBeInTheDocument();
  });

  it('renders a product list', () => {
    renderRelated({ products: PRODUCTS.slice(0, 3) });
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
});

// ── MAX_RELATED constraint ────────────────────────────────────────────────────

describe('RelatedProducts — MAX_RELATED = 3', () => {
  it('renders at most 3 products when 4 are provided', () => {
    renderRelated({ products: PRODUCTS });
    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(3);
  });

  it('renders exactly 3 products when 3 are provided', () => {
    renderRelated({ products: PRODUCTS.slice(0, 3) });
    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(3);
  });

  it('renders 1 product when 1 is provided', () => {
    renderRelated({ products: PRODUCTS.slice(0, 1) });
    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(1);
  });
});

// ── Empty state ───────────────────────────────────────────────────────────────

describe('RelatedProducts — empty state', () => {
  it('renders nothing when products is empty and not loading', () => {
    const { container } = renderRelated({ products: [] });
    expect(container.firstChild).toBeNull();
  });
});

// ── Loading state ─────────────────────────────────────────────────────────────

describe('RelatedProducts — loading state', () => {
  it('renders section when loading=true even with no products', () => {
    renderRelated({ products: [], loading: true });
    expect(screen.getByRole('region')).toBeInTheDocument();
  });

  it('renders heading when loading=true', () => {
    renderRelated({ products: [], loading: true });
    expect(screen.getByRole('heading', { name: 'Related Products' })).toBeInTheDocument();
  });

  it('renders aria-busy list when loading=true', () => {
    renderRelated({ products: [], loading: true });
    expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'true');
  });
});
