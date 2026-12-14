import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CategoryGrid } from '../components/domain/CategoryGrid';

const SAMPLE_CATEGORIES = [
  { id: 'cat-1', name: 'Laptops', slug: 'laptops' },
  { id: 'cat-2', name: 'Desktop PCs', slug: 'desktop-pcs' },
  { id: 'cat-3', name: 'Monitors', slug: 'monitors' },
  { id: 'cat-4', name: 'Peripherals', slug: 'peripherals' },
];

function renderGrid(props: Parameters<typeof CategoryGrid>[0]) {
  return render(
    <MemoryRouter>
      <CategoryGrid {...props} />
    </MemoryRouter>,
  );
}

describe('CategoryGrid', () => {
  it('renders a section landmark', () => {
    renderGrid({ categories: SAMPLE_CATEGORIES });
    expect(document.querySelector('section')).toBeInTheDocument();
  });

  it('renders default section heading', () => {
    renderGrid({ categories: SAMPLE_CATEGORIES });
    expect(screen.getByRole('heading', { name: 'Shop by Category' })).toBeInTheDocument();
  });

  it('renders custom section heading', () => {
    renderGrid({ categories: SAMPLE_CATEGORIES, title: 'Explore by Category' });
    expect(screen.getByRole('heading', { name: 'Explore by Category' })).toBeInTheDocument();
  });

  it('renders a list with one item per category', () => {
    renderGrid({ categories: SAMPLE_CATEGORIES });
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('each tile is a link to the correct catalog URL', () => {
    renderGrid({ categories: SAMPLE_CATEGORIES });
    const laptopsLink = screen.getByRole('link', { name: /Laptops/ });
    expect(laptopsLink).toHaveAttribute('href', '/catalog?productTypeId=cat-1');
  });

  it('renders category name in each tile', () => {
    renderGrid({ categories: SAMPLE_CATEGORIES });
    expect(screen.getByText('Laptops')).toBeInTheDocument();
    expect(screen.getByText('Monitors')).toBeInTheDocument();
  });

  it('renders Browse → affordance in each tile', () => {
    renderGrid({ categories: SAMPLE_CATEGORIES });
    const browseLinks = screen.getAllByText('Browse →');
    expect(browseLinks).toHaveLength(4);
  });

  it('renders an img when imageUrl is provided', () => {
    renderGrid({
      categories: [
        { id: 'cat-1', name: 'Laptops', slug: 'laptops', imageUrl: '/img/laptops.jpg' },
      ],
    });
    expect(screen.getByRole('img', { name: 'Laptops products' })).toBeInTheDocument();
  });

  it('uses imageAlt when provided', () => {
    renderGrid({
      categories: [
        { id: 'cat-1', name: 'Laptops', slug: 'laptops', imageUrl: '/img/laptops.jpg', imageAlt: 'Custom alt' },
      ],
    });
    expect(screen.getByRole('img', { name: 'Custom alt' })).toBeInTheDocument();
  });

  it('renders placeholder when no imageUrl', () => {
    renderGrid({ categories: [{ id: 'cat-1', name: 'Laptops', slug: 'laptops' }] });
    expect(document.querySelector('img')).not.toBeInTheDocument();
  });

  it('img has loading lazy, width and height attributes', () => {
    renderGrid({
      categories: [
        { id: 'cat-1', name: 'Laptops', slug: 'laptops', imageUrl: '/img/laptops.webp' },
      ],
    });
    const img = document.querySelector('img');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('width', '800');
    expect(img).toHaveAttribute('height', '450');
  });

  it('shows letter fallback when image errors', () => {
    renderGrid({
      categories: [
        { id: 'cat-1', name: 'Laptops', slug: 'laptops', imageUrl: '/img/laptops.webp' },
      ],
    });
    const img = document.querySelector('img');
    expect(img).toBeInTheDocument();
    fireEvent.error(img!);
    expect(document.querySelector('img')).not.toBeInTheDocument();
    expect(screen.getByText('L')).toBeInTheDocument();
  });

  it('loading state renders aria-busy container', () => {
    renderGrid({ categories: [], loading: true });
    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });

  it('loading state renders 4 skeleton tiles', () => {
    const { container } = renderGrid({ categories: [], loading: true });
    const skeletons = container.querySelectorAll('[aria-hidden="true"]');
    expect(skeletons.length).toBeGreaterThanOrEqual(4);
  });

  it('renders empty list when categories is empty and not loading', () => {
    renderGrid({ categories: [] });
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });
});
