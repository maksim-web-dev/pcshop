import { axiosClient } from './api';
import type { ProductType } from '../types/api';

export async function getProductTypes(signal?: AbortSignal): Promise<ProductType[]> {
  const { data } = await axiosClient.get<ProductType[]>('/product-types', { signal });
  return data;
}