import axios, { type AxiosError } from 'axios';
import type { ApiErrorBody } from '../types/api';

/**
 * Accepted VITE_API_URL formats:
 *   http://localhost:4000          → base = http://localhost:4000/api
 *   http://localhost:4000/         → base = http://localhost:4000/api
 *   http://localhost:4000/api      → base = http://localhost:4000/api  (no double /api)
 *   http://localhost:4000/api/     → base = http://localhost:4000/api
 *
 * When VITE_API_URL is unset the default http://localhost:4000 is used (local dev + Docker).
 */
export function buildBaseUrl(raw: string | undefined): string {
  const origin = (raw ?? 'http://localhost:4000').replace(/\/+$/, '');
  return origin.endsWith('/api') ? origin : `${origin}/api`;
}

const BASE_URL = buildBaseUrl(import.meta.env.VITE_API_URL);

export const axiosClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

export interface AppApiError {
  message: string;
  statusCode: number;
  isNetworkError: boolean;
  isCancelled: boolean;
  details?: unknown;
}

export function normalizeError(err: unknown): AppApiError {
  if (axios.isCancel(err)) {
    return { message: 'Request cancelled', statusCode: 0, isNetworkError: false, isCancelled: true };
  }
  if (axios.isAxiosError(err)) {
    const axErr = err as AxiosError<ApiErrorBody>;
    if (!axErr.response) {
      return {
        message: axErr.code === 'ECONNABORTED' ? 'Request timed out' : 'Network error',
        statusCode: 0,
        isNetworkError: true,
        isCancelled: false,
      };
    }
    return {
      message: axErr.response.data?.error ?? axErr.message,
      statusCode: axErr.response.status,
      isNetworkError: false,
      isCancelled: false,
      details: axErr.response.data?.details,
    };
  }
  return { message: 'Unknown error', statusCode: 0, isNetworkError: false, isCancelled: false };
}

export function isNotFound(err: AppApiError): boolean {
  return err.statusCode === 404;
}

export function isClientError(err: AppApiError): boolean {
  return err.statusCode >= 400 && err.statusCode < 500;
}