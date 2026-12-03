import { axiosClient } from './api';
import type { Category, CategoryDetail } from '../types/api';

export async function getCategories(
  productTypeId?: string,
  signal?: AbortSignal,
): Promise<Category[]> {
  const params = productTypeId ? { productTypeId } : undefined;
  const { data } = await axiosClient.get<Category[]>('/categories', { params, signal });
  return data;
}

export async function getCategory(id: string, signal?: AbortSignal): Promise<CategoryDetail> {
  const { data } = await axiosClient.get<CategoryDetail>(`/categories/${id}`, { signal });
  return data;
}

export async function getCategoryParameterValues(
  categoryId: string,
  key: string,
  signal?: AbortSignal,
): Promise<string[]> {
  const { data } = await axiosClient.get<string[]>(
    `/categories/${categoryId}/parameters/${key}/values`,
    { signal },
  );
  return data;
}