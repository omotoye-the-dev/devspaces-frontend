import type { InternalAxiosRequestConfig } from "axios";

export interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export interface ApiErrorResponseBody {
  message?: string;
  Message?: string;
  msg?: string;
  title?: string;
  Title?: string;
  error?: string | { message?: string; error?: string; msg?: string } | string[];
  Error?: string | { message?: string; error?: string; msg?: string } | string[];
  errors?: string[] | Record<string, string[] | string | unknown>;
  Errors?: string[] | Record<string, string[] | string | unknown>;
  detail?: string | { msg?: string; message?: string }[] | Record<string, unknown>;
  Detail?: string;
  description?: string;
  Description?: string;
  [key: string]: unknown;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: string[] | string | null;
}

export interface PaginationMeta {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination: PaginationMeta;
}
