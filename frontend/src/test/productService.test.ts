import { vi, describe, it, expect, beforeEach } from 'vitest';
import { axiosClient } from '../services/api';

vi.mock('../services/api', () => ({
  axiosClient: { get: vi.fn() },
  normalizeError: vi.fn((e: unknown) => ({ message: String(e), statusCode: 0, isNetworkError: false, isCancelled: false })),
  isNotFound: vi.fn(),
  isClientError: vi.fn(),
}));

const mockedGet = vi.mocked(axiosClient.get);

beforeEach(() => {
  mockedGet.mockReset();
});

// ── productTypeService ────────────────────────────────────────────────────────

describe('getProductTypes', () => {
  it('calls GET /product-types and returns data', async () => {
    const mockData = [{ id: 'pt-1', name: 'Computers', slug: 'computers', createdAt: '2024-01-01' }];
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getProductTypes } = await import('../services/productTypeService');
    const result = await getProductTypes();

    expect(mockedGet).toHaveBeenCalledWith('/product-types', expect.objectContaining({}));
    expect(result).toEqual(mockData);
  });

  it('propagates errors from axiosClient.get', async () => {
    const error = new Error('Network failure');
    mockedGet.mockRejectedValueOnce(error);

    const { getProductTypes } = await import('../services/productTypeService');
    await expect(getProductTypes()).rejects.toThrow('Network failure');
  });
});

// ── categoryService ───────────────────────────────────────────────────────────

describe('getCategories', () => {
  it('calls GET /categories with no params when productTypeId is undefined', async () => {
    const mockData = [{ id: 'cat-1', name: 'Laptops', slug: 'laptops', productTypeId: 'pt-1', createdAt: '2024-01-01' }];
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getCategories } = await import('../services/categoryService');
    const result = await getCategories();

    expect(mockedGet).toHaveBeenCalledWith('/categories', expect.objectContaining({ params: undefined }));
    expect(result).toEqual(mockData);
  });

  it('calls GET /categories with productTypeId param when provided', async () => {
    const mockData = [{ id: 'cat-1', name: 'Laptops', slug: 'laptops', productTypeId: 'pt-1', createdAt: '2024-01-01' }];
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getCategories } = await import('../services/categoryService');
    await getCategories('uuid-123');

    expect(mockedGet).toHaveBeenCalledWith(
      '/categories',
      expect.objectContaining({ params: { productTypeId: 'uuid-123' } }),
    );
  });

  it('propagates errors', async () => {
    mockedGet.mockRejectedValueOnce(new Error('fail'));
    const { getCategories } = await import('../services/categoryService');
    await expect(getCategories()).rejects.toThrow('fail');
  });
});

describe('getCategory', () => {
  it('calls GET /categories/:id', async () => {
    const mockData = { id: 'cat-1', name: 'Laptops', slug: 'laptops', productTypeId: 'pt-1', createdAt: '2024-01-01', parameters: [] };
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getCategory } = await import('../services/categoryService');
    const result = await getCategory('cat-1');

    expect(mockedGet).toHaveBeenCalledWith('/categories/cat-1', expect.objectContaining({}));
    expect(result).toEqual(mockData);
  });
});

describe('getCategoryParameterValues', () => {
  it('calls GET /categories/:categoryId/parameters/:key/values', async () => {
    const mockData = ['8GB', '16GB', '32GB'];
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getCategoryParameterValues } = await import('../services/categoryService');
    const result = await getCategoryParameterValues('cat-1', 'ram');

    expect(mockedGet).toHaveBeenCalledWith(
      '/categories/cat-1/parameters/ram/values',
      expect.objectContaining({}),
    );
    expect(result).toEqual(mockData);
  });
});

// ── productService ────────────────────────────────────────────────────────────

describe('getProducts', () => {
  it('URL contains page=1&limit=20 for default filters', async () => {
    const mockData = { data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 0 } };
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getProducts } = await import('../services/productService');
    await getProducts({ page: 1, limit: 20 });

    const url = mockedGet.mock.calls[0][0] as string;
    expect(url).toContain('page=1');
    expect(url).toContain('limit=20');
    expect(url).not.toContain('params.');
  });

  it('URL contains params.ram=16 when dynamic params provided', async () => {
    const mockData = { data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 0 } };
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getProducts } = await import('../services/productService');
    await getProducts({ page: 1, limit: 20, params: { ram: '16' } });

    const url = mockedGet.mock.calls[0][0] as string;
    expect(url).toContain('params.ram=16');
  });

  it('URL contains encoded search when special chars in search', async () => {
    const mockData = { data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 0 } };
    mockedGet.mockResolvedValueOnce({ data: mockData });

    const { getProducts } = await import('../services/productService');
    await getProducts({ search: 'hello world', page: 1, limit: 20 });

    const url = mockedGet.mock.calls[0][0] as string;
    expect(url).toMatch(/search=hello[+%20]world/);
  });

  it('propagates errors', async () => {
    mockedGet.mockRejectedValueOnce(new Error('server error'));
    const { getProducts } = await import('../services/productService');
    await expect(getProducts({ page: 1, limit: 20 })).rejects.toThrow('server error');
  });
});

describe('getProduct', () => {
  it('calls GET /products/:id', async () => {
    const mockProduct = {
      id: 'prod-1',
      name: 'Test GPU',
      slug: 'test-gpu',
      description: null,
      price: '999.99',
      stock: 10,
      imageUrls: [],
      productTypeId: 'pt-1',
      categoryId: 'cat-1',
      isActive: true,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      parameters: [],
    };
    mockedGet.mockResolvedValueOnce({ data: mockProduct });

    const { getProduct } = await import('../services/productService');
    const result = await getProduct('prod-1');

    expect(mockedGet).toHaveBeenCalledWith('/products/prod-1', expect.objectContaining({}));
    expect(result).toEqual(mockProduct);
  });

  it('propagates errors from axiosClient.get', async () => {
    mockedGet.mockRejectedValueOnce(new Error('not found'));
    const { getProduct } = await import('../services/productService');
    await expect(getProduct('nonexistent')).rejects.toThrow('not found');
  });
});