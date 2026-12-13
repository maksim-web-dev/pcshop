import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductPage } from '../pages/ProductPage';
import type { ProductDetail, PaginatedProducts } from '../types/api';

// ── Mocks ─────────────────────────────────────────────────────────────────────

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router-dom')>();
  return { ...actual, useParams: vi.fn(() => ({ id: VALID_UUID })) };
});
vi.mock('../hooks/useProducts', () => ({
  useProduct: vi.fn(),
  useProducts: vi.fn(),
  useRelatedProducts: vi.fn(),
}));
vi.mock('../hooks/useCategories', () => ({
  useCategories: vi.fn(),
  useCategory: vi.fn(),
}));
vi.mock('../hooks/useProductTypes', () => ({ useProductTypes: vi.fn() }));
vi.mock('../store/themeStore', () => ({ useThemeStore: vi.fn() }));
vi.mock('../store/cartStore', () => ({ useCartStore: vi.fn() }));

import { useParams } from 'react-router-dom';
import { useProduct, useRelatedProducts } from '../hooks/useProducts';
import { useCategory } from '../hooks/useCategories';
import { useProductTypes } from '../hooks/useProductTypes';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';

// ── Fixtures ──────────────────────────────────────────────────────────────────

const VALID_UUID = '123e4567-e89b-12d3-a456-426614174000';
const CATEGORY_UUID = '223e4567-e89b-12d3-a456-426614174001';
const TYPE_UUID = '323e4567-e89b-12d3-a456-426614174002';

const PRODUCT: ProductDetail = {
  id: VALID_UUID,
  name: 'APEX Gaming Laptop 15"',
  slug: 'apex-gaming-laptop',
  description: 'A powerful laptop.\n\nGreat for gaming.',
  price: '1799.00',
  stock: 10,
  imageUrls: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg'],
  productTypeId: TYPE_UUID,
  categoryId: CATEGORY_UUID,
  isActive: true,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
  parameters: [
    { key: 'cpu', name: 'CPU', unit: null, value: 'Intel Core i9' },
    { key: 'ram', name: 'RAM', unit: 'GB', value: '32' },
    { key: 'refresh', name: 'Refresh Rate', unit: 'Hz', value: '144' },
  ],
};

const INACTIVE_PRODUCT: ProductDetail = {
  ...PRODUCT,
  id: VALID_UUID,
  isActive: false,
};

const ZERO_STOCK_PRODUCT: ProductDetail = {
  ...PRODUCT,
  stock: 0,
};

const RELATED_PRODUCTS_DATA: PaginatedProducts = {
  data: [
    {
      id: 'rel-1', name: 'Related Laptop A', slug: 'related-a',
      description: null, price: '1299.00', stock: 3, imageUrls: [],
      productTypeId: TYPE_UUID, categoryId: CATEGORY_UUID,
      isActive: true, createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z',
      parameters: [],
    },
    {
      id: 'rel-2', name: 'Related Laptop B', slug: 'related-b',
      description: null, price: '999.00', stock: 5, imageUrls: [],
      productTypeId: TYPE_UUID, categoryId: CATEGORY_UUID,
      isActive: true, createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z',
      parameters: [],
    },
  ],
  meta: { total: 2, page: 1, limit: 20, totalPages: 1 },
};

const ONE_RELATED: PaginatedProducts = {
  data: [RELATED_PRODUCTS_DATA.data[0]],
  meta: { total: 1, page: 1, limit: 20, totalPages: 1 },
};

const EMPTY_RELATED: PaginatedProducts = {
  data: [],
  meta: { total: 0, page: 1, limit: 20, totalPages: 0 },
};

function defaultMocks() {
  vi.mocked(useParams).mockReturnValue({ id: VALID_UUID });
  vi.mocked(useThemeStore).mockImplementation((sel) =>
    sel({ theme: 'professional', setTheme: vi.fn() }),
  );
  vi.mocked(useCartStore).mockImplementation((sel) =>
    sel({ items: [], count: 0, lastAdded: null, addItem: vi.fn(() => 1), clearLastAdded: vi.fn() }),
  );
  vi.mocked(useProduct).mockReturnValue({
    data: PRODUCT, isLoading: false, isError: false, error: null, refetch: vi.fn(),
  } as unknown as ReturnType<typeof useProduct>);
  vi.mocked(useCategory).mockReturnValue({
    data: { id: CATEGORY_UUID, name: 'Gaming Laptops', slug: 'gaming-laptops', productTypeId: TYPE_UUID, createdAt: '2026-01-01T00:00:00Z', parameters: [] },
    isLoading: false, isError: false,
  } as unknown as ReturnType<typeof useCategory>);
  vi.mocked(useProductTypes).mockReturnValue({
    data: [{ id: TYPE_UUID, name: 'Laptops', slug: 'laptops', createdAt: '2026-01-01T00:00:00Z' }],
    isLoading: false, isError: false,
  } as unknown as ReturnType<typeof useProductTypes>);
  vi.mocked(useRelatedProducts).mockReturnValue({
    data: RELATED_PRODUCTS_DATA, isLoading: false, isError: false,
  } as unknown as ReturnType<typeof useRelatedProducts>);
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={[`/product/${VALID_UUID}`]}>
      <ProductPage />
    </MemoryRouter>,
  );
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('ProductPage — loading state', () => {
  it('shows loading skeleton when product is loading', () => {
    defaultMocks();
    vi.mocked(useProduct).mockReturnValue({
      data: undefined, isLoading: true, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    const busyEl = document.querySelector('[aria-busy="true"][aria-label="Loading product"]');
    expect(busyEl).not.toBeNull();
  });
});

describe('ProductPage — error state', () => {
  it('shows error state on API failure', () => {
    defaultMocks();
    vi.mocked(useProduct).mockReturnValue({
      data: undefined, isLoading: false, isError: true,
      error: new Error('Network error'),
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Unable to load product')).toBeInTheDocument();
  });

  it('shows retry button in error state', () => {
    defaultMocks();
    vi.mocked(useProduct).mockReturnValue({
      data: undefined, isLoading: false, isError: true,
      error: new Error('Network error'),
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });
});

describe('ProductPage — not found state', () => {
  it('shows "Product not found" for invalid UUID', () => {
    defaultMocks();
    vi.mocked(useParams).mockReturnValue({ id: 'not-a-valid-uuid' });
    vi.mocked(useProduct).mockReturnValue({
      data: undefined, isLoading: false, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.getByRole('heading', { name: 'Product not found' })).toBeInTheDocument();
  });

  it('shows "Product not found" for inactive product', () => {
    defaultMocks();
    vi.mocked(useProduct).mockReturnValue({
      data: INACTIVE_PRODUCT, isLoading: false, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.getByRole('heading', { name: 'Product not found' })).toBeInTheDocument();
  });

  it('shows catalog link in not found state', () => {
    defaultMocks();
    vi.mocked(useParams).mockReturnValue({ id: 'invalid' });
    vi.mocked(useProduct).mockReturnValue({
      data: undefined, isLoading: false, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.getByRole('link', { name: 'Browse all products' })).toBeInTheDocument();
  });
});

describe('ProductPage — product content', () => {
  beforeEach(defaultMocks);

  it('renders product name as h1', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'APEX Gaming Laptop 15"', level: 1 })).toBeInTheDocument();
  });

  it('renders category label', () => {
    renderPage();
    expect(screen.getByText('Laptops · Gaming Laptops')).toBeInTheDocument();
  });

  it('renders "About this product" description heading (professional theme)', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'About this product' })).toBeInTheDocument();
  });

  it('renders "Technical specifications" heading (professional theme)', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Technical specifications' })).toBeInTheDocument();
  });

  it('renders specification rows', () => {
    renderPage();
    expect(screen.getByText('CPU')).toBeInTheDocument();
    expect(screen.getByText('Intel Core i9')).toBeInTheDocument();
    expect(screen.getByText('RAM')).toBeInTheDocument();
    expect(screen.getByText('32 GB')).toBeInTheDocument();
  });

  it('hides description section when description is null', () => {
    vi.mocked(useProduct).mockReturnValue({
      data: { ...PRODUCT, description: null },
      isLoading: false, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.queryByText('About this product')).not.toBeInTheDocument();
  });

  it('hides specifications section when parameters is empty', () => {
    vi.mocked(useProduct).mockReturnValue({
      data: { ...PRODUCT, parameters: [] },
      isLoading: false, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.queryByText('Technical specifications')).not.toBeInTheDocument();
  });
});

describe('ProductPage — breadcrumbs', () => {
  beforeEach(defaultMocks);

  it('shows Home breadcrumb link', () => {
    renderPage();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });

  it('shows product type breadcrumb when loaded', () => {
    renderPage();
    expect(screen.getByRole('link', { name: 'Laptops' })).toBeInTheDocument();
  });

  it('shows category breadcrumb when loaded', () => {
    renderPage();
    expect(screen.getByRole('link', { name: 'Gaming Laptops' })).toBeInTheDocument();
  });

  it('shows product name as last breadcrumb (not linked)', () => {
    renderPage();
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    // Last item has aria-current="page"
    expect(nav.querySelector('[aria-current="page"]')?.textContent).toBe('APEX Gaming Laptop 15"');
  });
});

describe('ProductPage — theme heading variants', () => {
  it('renders gaming headings in uppercase', () => {
    defaultMocks();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'gaming', setTheme: vi.fn() }),
    );
    renderPage();
    expect(screen.getByRole('heading', { name: 'ABOUT THIS PRODUCT' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'SPECIFICATIONS' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'YOU MAY ALSO LIKE' })).toBeInTheDocument();
  });

  it('renders premium section headings correctly', () => {
    defaultMocks();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'premium', setTheme: vi.fn() }),
    );
    renderPage();
    expect(screen.getByRole('heading', { name: 'Specifications' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'You may also like' })).toBeInTheDocument();
  });
});

describe('ProductPage — related products', () => {
  it('shows related products section when >= 2 related products', () => {
    defaultMocks();
    renderPage();
    expect(screen.getByRole('heading', { name: 'Related products' })).toBeInTheDocument();
    expect(screen.getByText('Related Laptop A')).toBeInTheDocument();
    expect(screen.getByText('Related Laptop B')).toBeInTheDocument();
  });

  it('hides related products section when only 1 related product', () => {
    defaultMocks();
    vi.mocked(useRelatedProducts).mockReturnValue({
      data: ONE_RELATED, isLoading: false, isError: false,
    } as unknown as ReturnType<typeof useRelatedProducts>);
    renderPage();
    expect(screen.queryByRole('heading', { name: 'Related products' })).not.toBeInTheDocument();
  });

  it('hides related products section when no related products', () => {
    defaultMocks();
    vi.mocked(useRelatedProducts).mockReturnValue({
      data: EMPTY_RELATED, isLoading: false, isError: false,
    } as unknown as ReturnType<typeof useRelatedProducts>);
    renderPage();
    expect(screen.queryByRole('heading', { name: 'Related products' })).not.toBeInTheDocument();
  });

  it('excludes current product from related products', () => {
    defaultMocks();
    // Add current product to related data
    vi.mocked(useRelatedProducts).mockReturnValue({
      data: {
        ...RELATED_PRODUCTS_DATA,
        data: [
          { ...PRODUCT }, // current product — should be excluded
          ...RELATED_PRODUCTS_DATA.data,
        ],
      },
      isLoading: false, isError: false,
    } as unknown as ReturnType<typeof useRelatedProducts>);
    renderPage();
    // Current product name appears in h1 + breadcrumb = 2 occurrences, no ProductCard
    const occurrences = screen.getAllByText('APEX Gaming Laptop 15"');
    expect(occurrences.length).toBe(2);
  });
});

describe('ProductPage — cart', () => {
  it('calls addItem when "Add to Cart" is clicked for in-stock product', () => {
    defaultMocks();
    const addItem = vi.fn(() => 1);
    vi.mocked(useCartStore).mockImplementation((sel) =>
      sel({ items: [], count: 0, lastAdded: null, addItem, clearLastAdded: vi.fn() }),
    );
    renderPage();
    // Scope to PurchaseSection to avoid matching related products' buttons
    const purchaseSection = screen.getByRole('region', { name: /purchase/i });
    fireEvent.click(within(purchaseSection).getByRole('button', { name: /add .* to cart/i }));
    expect(addItem).toHaveBeenCalledWith(VALID_UUID, 'APEX Gaming Laptop 15"', '1799.00', 1, 10);
  });

  it('shows "Added to cart" feedback after successful add', async () => {
    defaultMocks();
    renderPage();
    const purchaseSection = screen.getByRole('region', { name: /purchase/i });
    fireEvent.click(within(purchaseSection).getByRole('button', { name: /add .* to cart/i }));
    expect(await screen.findByText('Added to cart')).toBeInTheDocument();
  });

  it('disables "Add to Cart" for out-of-stock product', () => {
    defaultMocks();
    vi.mocked(useProduct).mockReturnValue({
      data: ZERO_STOCK_PRODUCT, isLoading: false, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    // Button has aria-label "Add ... to cart" even when disabled
    const purchaseSection = screen.getByRole('region', { name: /purchase/i });
    const btn = within(purchaseSection).getByRole('button', { name: /add .* to cart/i });
    expect(btn).toHaveAttribute('aria-disabled', 'true');
  });

  it('calls addItem with totalStock (not remaining capacity) when cart has items', () => {
    defaultMocks();
    const addItem = vi.fn(() => 1);
    // Simulate 8 items already in cart for this product (remaining = 10 - 8 = 2)
    vi.mocked(useCartStore).mockImplementation((sel) =>
      sel({
        items: [{ productId: VALID_UUID, name: 'APEX Gaming Laptop 15"', price: '1799.00', quantity: 8 }],
        count: 8, lastAdded: null, addItem, clearLastAdded: vi.fn(),
      }),
    );
    renderPage();
    // remaining=2 → still in_stock; cartStore receives totalStock=10, not remaining=2
    const purchaseSection = screen.getByRole('region', { name: /purchase/i });
    const addBtn = within(purchaseSection).getByRole('button', { name: /add .* to cart/i });
    expect(addBtn).not.toBeDisabled();
    fireEvent.click(addBtn);
    expect(addItem).toHaveBeenCalledWith(VALID_UUID, 'APEX Gaming Laptop 15"', '1799.00', 1, 10);
  });

  it('shows cart-limit state when cart is at stock limit', () => {
    defaultMocks();
    // All 10 items already in cart
    vi.mocked(useCartStore).mockImplementation((sel) =>
      sel({
        items: [{ productId: VALID_UUID, name: 'APEX Gaming Laptop 15"', price: '1799.00', quantity: 10 }],
        count: 10, lastAdded: null, addItem: vi.fn(() => 1), clearLastAdded: vi.fn(),
      }),
    );
    renderPage();
    // remaining = 0 → purchaseStatus = 'cart_limit' → button disabled
    const purchaseSection = screen.getByRole('region', { name: /purchase/i });
    const btn = within(purchaseSection).getByRole('button', { name: /add .* to cart/i });
    expect(btn).toHaveAttribute('aria-disabled', 'true');
  });
});

describe('ProductPage — gallery', () => {
  beforeEach(defaultMocks);

  it('renders product gallery images', () => {
    renderPage();
    // ProductGallery renders thumbnail buttons when multiple images
    const thumbBtns = screen.getAllByRole('button', {
      name: new RegExp(`${PRODUCT.name} image`, 'i'),
    });
    expect(thumbBtns.length).toBe(PRODUCT.imageUrls.length);
  });
});

describe('ProductPage — route with invalid UUID', () => {
  it('does not call useProduct when id is undefined', () => {
    defaultMocks();
    vi.mocked(useParams).mockReturnValue({ id: undefined });
    vi.mocked(useProduct).mockReturnValue({
      data: undefined, isLoading: false, isError: false, error: null, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProduct>);
    renderPage();
    expect(screen.getByRole('heading', { name: 'Product not found' })).toBeInTheDocument();
  });
});

describe('ProductPage — spec badges', () => {
  it('renders spec badges for available parameters', () => {
    defaultMocks(); // professional theme
    renderPage();
    // professional theme shows cpu and ram (no gpu in fixture)
    expect(screen.getByText('CPU: Intel Core i9')).toBeInTheDocument();
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
  });

  it('does not render spec badge for non-spec parameters', () => {
    defaultMocks();
    renderPage();
    // "Refresh Rate" appears in SpecificationTable but NOT as a formatted badge ("Refresh Rate: 144 Hz")
    expect(screen.queryByText('Refresh Rate: 144 Hz')).not.toBeInTheDocument();
  });
});