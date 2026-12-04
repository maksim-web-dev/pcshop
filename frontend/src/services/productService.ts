import { axiosClient } from './api';
import type { PaginatedProducts, ProductDetail, ProductListFilters } from '../types/api';
import { buildProductQueryString } from '../utils/catalogUrl';

export async function getProducts(
  filters: ProductListFilters,
  signal?: AbortSignal,
): Promise<PaginatedProducts> {
  const qs = buildProductQueryString(filters);
  const { data } = await axiosClient.get<PaginatedProducts>(`/products?${qs}`, { signal });
  return data;
}

export async function getProduct(id: string, signal?: AbortSignal): Promise<ProductDetail> {
  const { data } = await axiosClient.get<ProductDetail>(`/products/${encodeURIComponent(id)}`, { signal });
  return data;
}