import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import type { PaginatedProducts } from '../types/api';
import type { ThemeName } from '../types/theme';

// ── Mocks ─────────────────────────────────────────────────────────────────────

vi.mock('../hooks/useProductTypes', () => ({
  useProductTypes: vi.fn(),
}));
vi.mock('../hooks/useProducts', () => ({
  useProducts: vi.fn(),
}));
vi.mock('../store/themeStore', () => ({
  useThemeStore: vi.fn(),
}));
vi.mock('../store/cartStore', () => ({
  useCartStore: vi.fn(),
}));

import { useProductTypes } from '../hooks/useProductTypes';
import { useProducts } from '../hooks/useProducts';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';

const SAMPLE_PRODUCT_TYPES = [
  { id: 'pt-1', name: 'Laptops', slug: 'laptops', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'pt-2', name: 'Desktop PCs', slug: 'desktop-pcs', createdAt: '2026-01-01T00:00:00Z' },
];

const SAMPLE_PRODUCTS_DATA: PaginatedProducts = {
  data: [
    {
      id: 'prod-1',
      name: 'APEX Laptop',
      slug: 'apex-laptop',
      description: null,
      price: '1799.00',
      stock: 5,
      imageUrls: [],
      productTypeId: 'pt-1',
      categoryId: 'cat-1',
      isActive: true,
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
      parameters: [],
    },
    {
      id: 'prod-2',
      name: 'TITAN Tower',
      slug: 'titan-tower',
      description: null,
      price: '2499.00',
      stock: 0,
      imageUrls: [],
      productTypeId: 'pt-2',
      categoryId: 'cat-2',
      isActive: true,
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
      parameters: [],
    },
    {
      id: 'prod-3',
      name: 'OLD Model',
      slug: 'old-model',
      description: null,
      price: '999.00',
      stock: 2,
      imageUrls: [],
      productTypeId: 'pt-1',
      categoryId: 'cat-1',
      isActive: false,
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
      parameters: [],
    },
  ],
  meta: { total: 3, page: 1, limit: 6, totalPages: 1 },
};

const mockRefetch = vi.fn();

function setupDefaultMocks(theme: ThemeName = 'professional') {
  vi.mocked(useThemeStore).mockImplementation((selector) =>
    selector({ theme, setTheme: vi.fn() }),
  );
  vi.mocked(useCartStore).mockImplementation((selector) =>
    selector({ items: [], count: 0, lastAdded: null, addItem: vi.fn(), clearLastAdded: vi.fn() }),
  );
  vi.mocked(useProductTypes).mockReturnValue({
    data: SAMPLE_PRODUCT_TYPES,
    isLoading: false,
    isError: false,
    refetch: vi.fn(),
  } as unknown as ReturnType<typeof useProductTypes>);
  vi.mocked(useProducts).mockReturnValue({
    data: SAMPLE_PRODUCTS_DATA,
    isLoading: false,
    isError: false,
    refetch: mockRefetch,
  } as unknown as ReturnType<typeof useProducts>);
}

function renderPage() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setupDefaultMocks();
  });

  it('renders a main landmark', () => {
    renderPage();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('main has id="main-content" for skip link', () => {
    renderPage();
    expect(document.getElementById('main-content')).toBeInTheDocument();
  });

  it('renders professional hero heading by default', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'Build Your Perfect PC' }),
    ).toBeInTheDocument();
  });

  it('renders gaming hero heading when theme is gaming', () => {
    setupDefaultMocks('gaming');
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'DOMINATE YOUR BUILD' }),
    ).toBeInTheDocument();
  });

  it('renders premium hero heading when theme is premium', () => {
    setupDefaultMocks('premium');
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'Crafted for Performance' }),
    ).toBeInTheDocument();
  });

  it('renders professional category section heading', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'Shop by Category' }),
    ).toBeInTheDocument();
  });

  it('renders gaming category section heading when gaming theme', () => {
    setupDefaultMocks('gaming');
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'SHOP BY CATEGORY' }),
    ).toBeInTheDocument();
  });

  it('renders premium category section heading when premium theme', () => {
    setupDefaultMocks('premium');
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'Explore by Category' }),
    ).toBeInTheDocument();
  });

  it('renders featured products section heading', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'Featured Products' }),
    ).toBeInTheDocument();
  });

  it('renders FEATURED HARDWARE heading for gaming theme', () => {
    setupDefaultMocks('gaming');
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'FEATURED HARDWARE' }),
    ).toBeInTheDocument();
  });

  it('renders category tiles for each product type', () => {
    renderPage();
    expect(screen.getAllByText('Laptops').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Desktop PCs').length).toBeGreaterThan(0);
  });

  it('category tile links to /catalog with productTypeId', () => {
    renderPage();
    const laptopLink = screen.getByRole('link', { name: /laptops/i });
    expect(laptopLink).toHaveAttribute('href', '/catalog?productTypeId=pt-1');
  });

  it('renders product names from API data', () => {
    renderPage();
    expect(screen.getByText('APEX Laptop')).toBeInTheDocument();
    expect(screen.getByText('TITAN Tower')).toBeInTheDocument();
  });

  it('shows loading skeletons for categories when types are loading', () => {
    vi.mocked(useProductTypes).mockReturnValue({
      data: undefined,
      isLoading: true,
    } as ReturnType<typeof useProductTypes>);
    renderPage();
    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });

  it('shows loading skeletons for products when products are loading', () => {
    vi.mocked(useProducts).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      refetch: mockRefetch,
    } as unknown as ReturnType<typeof useProducts>);
    renderPage();
    const busyElements = document.querySelectorAll('[aria-busy="true"]');
    expect(busyElements.length).toBeGreaterThan(0);
  });

  it('renders ErrorState when products query fails', () => {
    vi.mocked(useProducts).mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      refetch: mockRefetch,
    } as unknown as ReturnType<typeof useProducts>);
    renderPage();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Unable to load products')).toBeInTheDocument();
  });

  it('maps in_stock correctly (stock > 0, isActive true)', () => {
    renderPage();
    const inStockIndicators = screen.getAllByText(/in stock/i);
    expect(inStockIndicators.length).toBeGreaterThan(0);
  });

  it('maps out_of_stock correctly (stock = 0, isActive true)', () => {
    renderPage();
    expect(screen.getByText(/out of stock/i)).toBeInTheDocument();
  });

  it('maps discontinued correctly (isActive false)', () => {
    renderPage();
    expect(screen.getByText(/discontinued/i)).toBeInTheDocument();
  });

  it('professional hero shows secondary CTA', () => {
    renderPage();
    expect(screen.getByRole('link', { name: 'Browse All Products' })).toBeInTheDocument();
  });

  it('gaming hero has no secondary CTA', () => {
    setupDefaultMocks('gaming');
    renderPage();
    expect(
      screen.queryByRole('link', { name: /browse all products/i }),
    ).not.toBeInTheDocument();
  });

  it('gaming hero CTA links to catalog with laptop productTypeId', () => {
    setupDefaultMocks('gaming');
    renderPage();
    const cta = screen.getByRole('link', { name: 'SHOP LAPTOPS' });
    expect(cta).toHaveAttribute('href', '/catalog?productTypeId=pt-1');
  });

  it('premium hero CTA links to catalog with laptop productTypeId', () => {
    setupDefaultMocks('premium');
    renderPage();
    const cta = screen.getByRole('link', { name: 'Shop Laptops' });
    expect(cta).toHaveAttribute('href', '/catalog?productTypeId=pt-1');
  });

  it('professional hero CTA links to /catalog without productTypeId', () => {
    renderPage();
    const cta = screen.getByRole('link', { name: 'Shop Now' });
    expect(cta).toHaveAttribute('href', '/catalog');
  });

  it('shows EmptyState when total is 0 and not loading', () => {
    vi.mocked(useProducts).mockReturnValue({
      data: { data: [], meta: { total: 0, page: 1, limit: 6, totalPages: 0 } },
      isLoading: false,
      isError: false,
      refetch: mockRefetch,
    } as unknown as ReturnType<typeof useProducts>);
    renderPage();
    expect(screen.getByText(/no products found/i)).toBeInTheDocument();
  });

  it('shows ErrorState when typesError is true', () => {
    vi.mocked(useProductTypes).mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProductTypes>);
    renderPage();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Unable to load categories')).toBeInTheDocument();
  });
});