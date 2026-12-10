import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FeaturedProducts } from '../components/domain/FeaturedProducts';
import type { ProductCardData } from '../components/domain/ProductCard';

const SAMPLE_PRODUCTS: ProductCardData[] = [
  { id: 'p1', name: 'APEX Laptop', slug: 'apex-laptop', price: 1799, categoryName: 'Laptops', stockStatus: 'in_stock' },
  { id: 'p2', name: 'NOVA Ultrabook', slug: 'nova-ultrabook', price: 1199, categoryName: 'Laptops', stockStatus: 'in_stock' },
  { id: 'p3', name: 'TITAN Tower', slug: 'titan-tower', price: 2499, categoryName: 'Desktop PCs', stockStatus: 'in_stock' },
];

function renderSection(props: Parameters<typeof FeaturedProducts>[0]) {
  return render(
    <MemoryRouter>
      <FeaturedProducts {...props} />
    </MemoryRouter>,
  );
}

describe('FeaturedProducts', () => {
  it('renders a section landmark when products present', () => {
    renderSection({ products: SAMPLE_PRODUCTS });
    expect(document.querySelector('section')).toBeInTheDocument();
  });

  it('renders default heading "Featured Products"', () => {
    renderSection({ products: SAMPLE_PRODUCTS });
    expect(screen.getByRole('heading', { name: 'Featured Products' })).toBeInTheDocument();
  });

  it('renders custom heading when title prop provided', () => {
    renderSection({ products: SAMPLE_PRODUCTS, title: 'FEATURED HARDWARE' });
    expect(screen.getByRole('heading', { name: 'FEATURED HARDWARE' })).toBeInTheDocument();
  });

  it('renders a product list', () => {
    renderSection({ products: SAMPLE_PRODUCTS });
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders one list item per product', () => {
    renderSection({ products: SAMPLE_PRODUCTS });
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('renders section with loading skeleton when loading=true', () => {
    renderSection({ products: [], loading: true });
    expect(document.querySelector('section')).toBeInTheDocument();
    expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'true');
  });

  it('loading state renders 6 skeletons by default', () => {
    renderSection({ products: [], loading: true });
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
  });

  it('returns null when empty and not loading', () => {
    const { container } = renderSection({ products: [] });
    expect(container.firstChild).toBeNull();
  });

  it('calls onAddToCart when product CTA clicked', async () => {
    const onAddToCart = vi.fn();
    renderSection({ products: SAMPLE_PRODUCTS, onAddToCart });
    const buttons = screen.getAllByRole('button', { name: /add.*to cart/i });
    buttons[0].click();
    expect(onAddToCart).toHaveBeenCalledWith('p1');
  });

  it('heading uses aria-labelledby on section', () => {
    renderSection({ products: SAMPLE_PRODUCTS });
    const section = document.querySelector('section');
    const headingId = section?.getAttribute('aria-labelledby');
    expect(headingId).toBeTruthy();
    const heading = document.getElementById(headingId!);
    expect(heading).toHaveTextContent('Featured Products');
  });

  it('passes columns prop through to the product grid', () => {
    renderSection({ products: SAMPLE_PRODUCTS, columns: { mobile: 2, tablet: 2, desktop: 3 } });
    const list = screen.getByRole('list');
    expect(list.className).toContain('grid-cols-2');
    expect(list.className).toContain('md:grid-cols-2');
    expect(list.className).toContain('lg:grid-cols-3');
  });
});
