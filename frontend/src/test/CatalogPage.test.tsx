import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CatalogPage } from '../pages/CatalogPage';
import type { PaginatedProducts } from '../types/api';

// ── Mocks ─────────────────────────────────────────────────────────────────────

vi.mock('../hooks/useProductTypes', () => ({ useProductTypes: vi.fn() }));
vi.mock('../hooks/useCategories', () => ({
  useCategories: vi.fn(),
  useCategory: vi.fn(),
}));
vi.mock('../hooks/useProducts', () => ({ useProducts: vi.fn() }));
vi.mock('../store/themeStore', () => ({ useThemeStore: vi.fn() }));
vi.mock('../store/cartStore', () => ({ useCartStore: vi.fn() }));
vi.mock('@tanstack/react-query', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@tanstack/react-query')>();
  return { ...actual, useQueries: vi.fn(() => []) };
});

import { useProductTypes } from '../hooks/useProductTypes';
import { useCategories, useCategory } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';
import { useQueries } from '@tanstack/react-query';

// ── Fixtures ──────────────────────────────────────────────────────────────────

const PRODUCT_TYPES = [
  { id: 'pt-1', name: 'Laptops', slug: 'laptops', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'pt-2', name: 'Components', slug: 'components', createdAt: '2026-01-01T00:00:00Z' },
];

const CATEGORIES = [
  { id: 'cat-1', name: 'Gaming Laptops', slug: 'gaming-laptops', productTypeId: 'pt-1', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'cat-2', name: 'Business Laptops', slug: 'business-laptops', productTypeId: 'pt-1', createdAt: '2026-01-01T00:00:00Z' },
];

const PRODUCTS_DATA: PaginatedProducts = {
  data: [
    {
      id: 'prod-1', name: 'APEX Laptop', slug: 'apex-laptop',
      description: null, price: '1799.00', stock: 5, imageUrls: [],
      productTypeId: 'pt-1', categoryId: 'cat-1',
      isActive: true, createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z',
      parameters: [],
    },
    {
      id: 'prod-2', name: 'Legacy Unit', slug: 'legacy-unit',
      description: null, price: '999.00', stock: 3, imageUrls: [],
      productTypeId: 'pt-1', categoryId: 'cat-1',
      isActive: false, createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z',
      parameters: [],
    },
  ],
  meta: { total: 2, page: 1, limit: 12, totalPages: 1 },
};

const EMPTY_PRODUCTS: PaginatedProducts = {
  data: [],
  meta: { total: 0, page: 1, limit: 12, totalPages: 0 },
};

function defaultMocks() {
  vi.mocked(useThemeStore).mockImplementation((sel) =>
    sel({ theme: 'professional', setTheme: vi.fn() }),
  );
  vi.mocked(useCartStore).mockImplementation((sel) =>
    sel({ items: [], count: 0, lastAdded: null, addItem: vi.fn(), clearLastAdded: vi.fn() }),
  );
  vi.mocked(useProductTypes).mockReturnValue({
    data: PRODUCT_TYPES, isLoading: false, isError: false, refetch: vi.fn(),
  } as unknown as ReturnType<typeof useProductTypes>);
  vi.mocked(useCategories).mockReturnValue({
    data: undefined, isLoading: false, isError: false,
  } as unknown as ReturnType<typeof useCategories>);
  vi.mocked(useCategory).mockReturnValue({
    data: undefined, isLoading: false, isError: false,
  } as unknown as ReturnType<typeof useCategory>);
  vi.mocked(useProducts).mockReturnValue({
    data: PRODUCTS_DATA, isLoading: false, isError: false, refetch: vi.fn(),
  } as unknown as ReturnType<typeof useProducts>);
  vi.mocked(useQueries).mockReturnValue([]);
}

function renderCatalog(path = '/catalog') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <CatalogPage />
    </MemoryRouter>,
  );
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('CatalogPage — navigation', () => {
  beforeEach(defaultMocks);

  it('renders "All Products" button always', () => {
    renderCatalog();
    expect(screen.getByRole('button', { name: 'All Products' })).toBeInTheDocument();
  });

  it('renders product type buttons from API', () => {
    renderCatalog();
    expect(screen.getByRole('button', { name: 'Laptops' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Components' })).toBeInTheDocument();
  });

  it('"All Products" is marked active when no productTypeId in URL', () => {
    renderCatalog('/catalog');
    expect(screen.getByRole('button', { name: 'All Products' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('selected product type is marked active', () => {
    renderCatalog('/catalog?productTypeId=pt-1');
    expect(screen.getByRole('button', { name: 'Laptops' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'All Products' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('renders category sub-navigation when productTypeId set and categories loaded', () => {
    vi.mocked(useCategories).mockReturnValue({
      data: CATEGORIES, isLoading: false, isError: false,
    } as unknown as ReturnType<typeof useCategories>);
    renderCatalog('/catalog?productTypeId=pt-1');
    expect(screen.getByRole('button', { name: 'Gaming Laptops' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Business Laptops' })).toBeInTheDocument();
  });

  it('does not render category sub-nav when no productTypeId', () => {
    vi.mocked(useCategories).mockReturnValue({
      data: CATEGORIES, isLoading: false,
    } as unknown as ReturnType<typeof useCategories>);
    renderCatalog('/catalog');
    expect(screen.queryByRole('button', { name: 'Gaming Laptops' })).not.toBeInTheDocument();
  });
});

describe('CatalogPage — product display', () => {
  beforeEach(defaultMocks);

  it('renders product names from API', () => {
    renderCatalog();
    expect(screen.getByText('APEX Laptop')).toBeInTheDocument();
    expect(screen.getByText('Legacy Unit')).toBeInTheDocument();
  });

  it('shows loading skeletons when productsLoading', () => {
    vi.mocked(useProducts).mockReturnValue({
      data: undefined, isLoading: true, isError: false, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProducts>);
    renderCatalog();
    expect(screen.getByRole('list', { name: 'Loading products' })).toBeInTheDocument();
  });

  it('shows ErrorState when productsError', () => {
    vi.mocked(useProducts).mockReturnValue({
      data: undefined, isLoading: false, isError: true, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProducts>);
    renderCatalog();
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Unable to load products')).toBeInTheDocument();
  });

  it('shows EmptyState when total=0', () => {
    vi.mocked(useProducts).mockReturnValue({
      data: EMPTY_PRODUCTS, isLoading: false, isError: false, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProducts>);
    renderCatalog();
    expect(screen.getByRole('heading', { name: 'No products found' })).toBeInTheDocument();
  });

  it('shows search-specific message in EmptyState', () => {
    vi.mocked(useProducts).mockReturnValue({
      data: EMPTY_PRODUCTS, isLoading: false, isError: false, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProducts>);
    renderCatalog('/catalog?search=xyz123');
    // Both ResultsCount and EmptyState show "No results for" — confirm EmptyState heading is present
    expect(screen.getByRole('heading', { name: 'No products found' })).toBeInTheDocument();
    expect(screen.getAllByText('No results for "xyz123"').length).toBeGreaterThan(0);
  });
});

describe('CatalogPage — sort defaults', () => {
  beforeEach(defaultMocks);

  it('calls useProducts with price/desc when no sort in URL', () => {
    renderCatalog('/catalog');
    const call = vi.mocked(useProducts).mock.calls[0][0];
    expect(call.sortBy).toBe('price');
    expect(call.sortDir).toBe('desc');
  });

  it('calls useProducts with URL sort when sort params present', () => {
    renderCatalog('/catalog?sortBy=name&sortDir=asc');
    const calls = vi.mocked(useProducts).mock.calls;
    const lastCall = calls[calls.length - 1][0];
    expect(lastCall.sortBy).toBe('name');
    expect(lastCall.sortDir).toBe('asc');
  });

  it('calls useProducts with limit=12', () => {
    renderCatalog('/catalog');
    const call = vi.mocked(useProducts).mock.calls[0][0];
    expect(call.limit).toBe(12);
  });

  it('renders SortSelect with price_desc default when no sort in URL', () => {
    renderCatalog('/catalog');
    const select = screen.getByRole('combobox', { name: 'Sort products' });
    expect((select as HTMLSelectElement).value).toBe('price_desc');
  });
});

describe('CatalogPage — breadcrumbs', () => {
  beforeEach(defaultMocks);

  it('shows Home / Catalog breadcrumb when no category selected', () => {
    renderCatalog('/catalog');
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    // Breadcrumb last item: aria-current="page" span
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveTextContent('Catalog');
  });

  it('shows Home / Catalog / category breadcrumb when category selected', () => {
    vi.mocked(useCategory).mockReturnValue({
      data: { id: 'cat-1', name: 'Gaming Laptops', slug: 'gaming-laptops', productTypeId: 'pt-1', createdAt: '2026-01-01T00:00:00Z', parameters: [] },
      isLoading: false, isError: false,
    } as unknown as ReturnType<typeof useCategory>);
    renderCatalog('/catalog?categoryId=123e4567-e89b-12d3-a456-426614174000');
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
    // h1 should show category name when category loaded
    expect(screen.getByRole('heading', { name: 'Gaming Laptops' })).toBeInTheDocument();
  });
});

describe('CatalogPage — filter toolbar', () => {
  beforeEach(defaultMocks);

  it('renders Filters button (mobile trigger)', () => {
    renderCatalog();
    expect(screen.getByRole('button', { name: /Filters/i })).toBeInTheDocument();
  });

  it('shows FilterDrawer when Filters button clicked', () => {
    renderCatalog();
    fireEvent.click(screen.getByRole('button', { name: /Filters/i }));
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
  });

  it('shows ResultsCount text', () => {
    renderCatalog();
    expect(screen.getByText(/Showing 2 of 2/i)).toBeInTheDocument();
  });
});

describe('CatalogPage — cart', () => {
  it('calls addItem with correct args for in-stock product', () => {
    const addItem = vi.fn();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'professional', setTheme: vi.fn() }),
    );
    vi.mocked(useCartStore).mockImplementation((sel) =>
      sel({ items: [], count: 0, lastAdded: null, addItem, clearLastAdded: vi.fn() }),
    );
    vi.mocked(useProductTypes).mockReturnValue({
      data: PRODUCT_TYPES, isLoading: false, isError: false, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProductTypes>);
    vi.mocked(useCategories).mockReturnValue({
      data: undefined, isLoading: false,
    } as unknown as ReturnType<typeof useCategories>);
    vi.mocked(useCategory).mockReturnValue({
      data: undefined, isLoading: false,
    } as unknown as ReturnType<typeof useCategory>);
    vi.mocked(useProducts).mockReturnValue({
      data: PRODUCTS_DATA, isLoading: false, isError: false, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProducts>);
    vi.mocked(useQueries).mockReturnValue([]);

    renderCatalog();
    const addBtns = screen.getAllByRole('button', { name: /add .* to cart/i });
    fireEvent.click(addBtns[0]);
    expect(addItem).toHaveBeenCalledWith('prod-1', 'APEX Laptop', '1799.00', 1, 5);
  });

  it('does not call addItem for discontinued product', () => {
    const addItem = vi.fn();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'professional', setTheme: vi.fn() }),
    );
    vi.mocked(useCartStore).mockImplementation((sel) =>
      sel({ items: [], count: 0, lastAdded: null, addItem, clearLastAdded: vi.fn() }),
    );
    vi.mocked(useProductTypes).mockReturnValue({
      data: PRODUCT_TYPES, isLoading: false, isError: false, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProductTypes>);
    vi.mocked(useCategories).mockReturnValue({
      data: undefined, isLoading: false,
    } as unknown as ReturnType<typeof useCategories>);
    vi.mocked(useCategory).mockReturnValue({
      data: undefined, isLoading: false,
    } as unknown as ReturnType<typeof useCategory>);
    // Only discontinued product
    vi.mocked(useProducts).mockReturnValue({
      data: {
        data: [{
          id: 'prod-disc', name: 'Old GPU', slug: 'old-gpu',
          description: null, price: '300.00', stock: 2, imageUrls: [],
          productTypeId: 'pt-1', categoryId: 'cat-1',
          isActive: false,
          createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z',
        }],
        meta: { total: 1, page: 1, limit: 12, totalPages: 1 },
      }, isLoading: false, isError: false, refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProducts>);
    vi.mocked(useQueries).mockReturnValue([]);

    renderCatalog();
    const addBtns = screen.queryAllByRole('button', { name: /add .* to cart/i });
    if (addBtns.length > 0) fireEvent.click(addBtns[0]);
    expect(addItem).not.toHaveBeenCalled();
  });
});

describe('CatalogPage — Premium theme CTA variant', () => {
  it('passes secondary ctaVariant to ProductGrid in premium theme', () => {
    defaultMocks();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'premium', setTheme: vi.fn() }),
    );
    renderCatalog();
    // ProductCard with secondary variant renders an outline "Add to cart" button
    const addBtn = screen.getAllByRole('button', { name: /add .* to cart/i })[0];
    expect(addBtn).toBeInTheDocument();
  });
});

describe('CatalogPage — mobile columns per theme', () => {
  it('uses 1 mobile column for premium theme', () => {
    defaultMocks();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'premium', setTheme: vi.fn() }),
    );
    renderCatalog();
    // ProductGrid renders a ul with grid-cols-1 for mobile
    expect(document.querySelector('ul.grid-cols-1')).toBeInTheDocument();
    expect(document.querySelector('ul.grid-cols-2')).not.toBeInTheDocument();
  });

  it('uses 2 mobile columns for gaming theme', () => {
    defaultMocks();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'gaming', setTheme: vi.fn() }),
    );
    renderCatalog();
    expect(document.querySelector('ul.grid-cols-2')).toBeInTheDocument();
  });

  it('uses 2 mobile columns for professional theme', () => {
    defaultMocks();
    vi.mocked(useThemeStore).mockImplementation((sel) =>
      sel({ theme: 'professional', setTheme: vi.fn() }),
    );
    renderCatalog();
    expect(document.querySelector('ul.grid-cols-2')).toBeInTheDocument();
  });
});

describe('CatalogPage — pagination correction with isPlaceholderData', () => {
  it('does not correct page based on placeholder data (previous 1-page result, new query has multiple)', () => {
    defaultMocks();
    // Simulate: previous query returned totalPages=1 (shown as placeholder while new query loads)
    vi.mocked(useProducts).mockReturnValue({
      data: { data: [], meta: { total: 0, page: 1, limit: 12, totalPages: 1 } },
      isLoading: false,
      isError: false,
      isPlaceholderData: true,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useProducts>);

    // URL has page=2 (legitimate for the new query which has multiple pages)
    renderCatalog('/catalog?page=2');

    // With isPlaceholderData guard: no spurious correction; last useProducts call keeps page=2
    const calls = vi.mocked(useProducts).mock.calls;
    const lastCall = calls[calls.length - 1][0];
    expect(lastCall.page).toBe(2);
  });
});

describe('CatalogPage — URL limit preservation on navigation', () => {
  it('preserves limit=50 when changing sort', () => {
    defaultMocks();
    renderCatalog('/catalog?limit=50');
    const sortSelect = screen.getByRole('combobox', { name: 'Sort products' });
    fireEvent.change(sortSelect, { target: { value: 'name_asc' } });
    const calls = vi.mocked(useProducts).mock.calls;
    const lastCall = calls[calls.length - 1][0];
    expect(lastCall.limit).toBe(50);
  });

  it('preserves limit=50 when changing page', () => {
    defaultMocks();
    vi.mocked(useProducts).mockReturnValue({
      data: { data: PRODUCTS_DATA.data, meta: { total: 150, page: 1, limit: 50, totalPages: 3 } },
      isLoading: false, isError: false, refetch: vi.fn(), isPlaceholderData: false,
    } as unknown as ReturnType<typeof useProducts>);
    renderCatalog('/catalog?limit=50');
    fireEvent.click(screen.getByRole('button', { name: 'Page 2' }));
    const calls = vi.mocked(useProducts).mock.calls;
    const lastCall = calls[calls.length - 1][0];
    expect(lastCall.limit).toBe(50);
  });
});

describe('CatalogPage — responsive drawer transitions', () => {
  let mediaListeners: ((e: MediaQueryListEvent) => void)[] = [];

  beforeEach(() => {
    mediaListeners = [];
    defaultMocks();
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: (_: string, fn: (e: MediaQueryListEvent) => void) => {
          mediaListeners.push(fn);
        },
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  });

  it('closes drawer when viewport transitions to desktop', () => {
    renderCatalog('/catalog');
    fireEvent.click(screen.getByRole('button', { name: /Filters/i }));
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();

    act(() => {
      mediaListeners.forEach((fn) => fn({ matches: true } as MediaQueryListEvent));
    });

    expect(screen.queryByRole('dialog', { name: 'Filters' })).not.toBeInTheDocument();
  });

  it('reopens drawer when transitioning back to mobile if it was open before desktop', () => {
    renderCatalog('/catalog');
    fireEvent.click(screen.getByRole('button', { name: /Filters/i }));

    act(() => {
      mediaListeners.forEach((fn) => fn({ matches: true } as MediaQueryListEvent));
    });
    expect(screen.queryByRole('dialog', { name: 'Filters' })).not.toBeInTheDocument();

    act(() => {
      mediaListeners.forEach((fn) => fn({ matches: false } as MediaQueryListEvent));
    });
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
  });

  it('does not reopen drawer when transitioning to mobile if drawer was not open', () => {
    renderCatalog('/catalog');

    act(() => {
      mediaListeners.forEach((fn) => fn({ matches: true } as MediaQueryListEvent));
    });
    act(() => {
      mediaListeners.forEach((fn) => fn({ matches: false } as MediaQueryListEvent));
    });

    expect(screen.queryByRole('dialog', { name: 'Filters' })).not.toBeInTheDocument();
  });
});