import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { createQueryClient } from '../services/queryClientConfig';
import type { ReactNode } from 'react';

// ── Mocks ─────────────────────────────────────────────────────────────────────

vi.mock('../services/productTypeService');
vi.mock('../services/categoryService');
vi.mock('../services/productService');

// ── Wrapper ───────────────────────────────────────────────────────────────────
// QueryClient is created once per test in beforeEach so each test gets an
// isolated cache. The wrapper references the outer-scoped variable; creating
// it inside the wrapper function would produce a new client on every render.

let queryClient: ReturnType<typeof createQueryClient>;

function wrapper({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

// ── Reset mocks and query cache between tests ─────────────────────────────────

beforeEach(() => {
  queryClient = createQueryClient();
  vi.resetAllMocks();
});

// ── useProductTypes ───────────────────────────────────────────────────────────

describe('useProductTypes', () => {
  it('returns loading then data on success', async () => {
    const mockData = [{ id: 'pt-1', name: 'Computers', slug: 'computers', createdAt: '2024-01-01' }];
    const { getProductTypes } = await import('../services/productTypeService');
    vi.mocked(getProductTypes).mockResolvedValueOnce(mockData);

    const { useProductTypes } = await import('../hooks/useProductTypes');
    const { result } = renderHook(() => useProductTypes(), { wrapper });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockData);
  });
});

// ── useCategories ─────────────────────────────────────────────────────────────

describe('useCategories', () => {
  it('with no productTypeId calls getCategories with no args', async () => {
    const mockData = [{ id: 'cat-1', name: 'Laptops', slug: 'laptops', productTypeId: 'pt-1', createdAt: '2024-01-01' }];
    const { getCategories } = await import('../services/categoryService');
    vi.mocked(getCategories).mockResolvedValueOnce(mockData);

    const { useCategories } = await import('../hooks/useCategories');
    const { result } = renderHook(() => useCategories(), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(vi.mocked(getCategories)).toHaveBeenCalledWith(undefined, expect.anything());
    expect(result.current.data).toEqual(mockData);
  });
});

// ── useCategory ───────────────────────────────────────────────────────────────

describe('useCategory', () => {
  it('with undefined id: enabled is false, queryFn never called', async () => {
    const { getCategory } = await import('../services/categoryService');

    const { useCategory } = await import('../hooks/useCategories');
    const { result } = renderHook(() => useCategory(undefined), { wrapper });

    // Should not be loading and not fetching since disabled
    expect(result.current.isLoading).toBe(false);
    expect(result.current.fetchStatus).toBe('idle');
    expect(vi.mocked(getCategory)).not.toHaveBeenCalled();
  });

  it('with id: data is returned', async () => {
    const mockData = {
      id: 'cat-1',
      name: 'Laptops',
      slug: 'laptops',
      productTypeId: 'pt-1',
      createdAt: '2024-01-01',
      parameters: [],
    };
    const { getCategory } = await import('../services/categoryService');
    vi.mocked(getCategory).mockResolvedValueOnce(mockData);

    const { useCategory } = await import('../hooks/useCategories');
    const { result } = renderHook(() => useCategory('cat-1'), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockData);
  });
});

// ── useCategoryParameterValues ────────────────────────────────────────────────

describe('useCategoryParameterValues', () => {
  it('disabled when categoryId is undefined', async () => {
    const { getCategoryParameterValues } = await import('../services/categoryService');

    const { useCategoryParameterValues } = await import('../hooks/useParameterValues');
    const { result } = renderHook(() => useCategoryParameterValues(undefined, 'ram'), { wrapper });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.fetchStatus).toBe('idle');
    expect(vi.mocked(getCategoryParameterValues)).not.toHaveBeenCalled();
  });

  it('disabled when key is undefined', async () => {
    const { getCategoryParameterValues } = await import('../services/categoryService');

    const { useCategoryParameterValues } = await import('../hooks/useParameterValues');
    const { result } = renderHook(() => useCategoryParameterValues('cat-1', undefined), { wrapper });

    expect(result.current.fetchStatus).toBe('idle');
    expect(vi.mocked(getCategoryParameterValues)).not.toHaveBeenCalled();
  });

  it('enabled when both args provided', async () => {
    const mockData = ['8GB', '16GB', '32GB'];
    const { getCategoryParameterValues } = await import('../services/categoryService');
    vi.mocked(getCategoryParameterValues).mockResolvedValueOnce(mockData);

    const { useCategoryParameterValues } = await import('../hooks/useParameterValues');
    const { result } = renderHook(() => useCategoryParameterValues('cat-1', 'ram'), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockData);
  });
});

// ── useProducts ───────────────────────────────────────────────────────────────

describe('useProducts', () => {
  it('returns paginated data', async () => {
    const mockData = {
      data: [
        {
          id: 'prod-1',
          name: 'Test GPU',
          slug: 'test-gpu',
          description: null,
          price: '999.99',
          stock: 5,
          imageUrls: [],
          productTypeId: 'pt-1',
          categoryId: 'cat-1',
          isActive: true,
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ],
      meta: { total: 1, page: 1, limit: 20, totalPages: 1 },
    };
    const { getProducts } = await import('../services/productService');
    vi.mocked(getProducts).mockResolvedValueOnce(mockData);

    const { useProducts } = await import('../hooks/useProducts');
    const { result } = renderHook(() => useProducts({ page: 1, limit: 20 }), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockData);
    expect(result.current.data?.meta.total).toBe(1);
  });
});

// ── useProduct ────────────────────────────────────────────────────────────────

describe('useProduct', () => {
  it('disabled when no id provided', async () => {
    const { getProduct } = await import('../services/productService');

    const { useProduct } = await import('../hooks/useProducts');
    const { result } = renderHook(() => useProduct(undefined), { wrapper });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.fetchStatus).toBe('idle');
    expect(vi.mocked(getProduct)).not.toHaveBeenCalled();
  });
});