import axios, { type AxiosError } from 'axios';
import type { ApiErrorBody } from '../types/api';

const BASE_URL = `${import.meta.env.VITE_API_URL ?? 'http://localhost:4000'}/api`;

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