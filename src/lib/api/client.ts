/**
 * API Client - ky-based HTTP client with Zod validation, retry logic, and error handling
 * Now uses JWT Authorization header instead of cookies/CSRF
 */

import ky, { type KyInstance, type Options } from 'ky';
import { v4 as uuidv4 } from 'uuid';

import type { ApiHttpError } from './errors';
import {
  ApiRetryError,
  ApiValidationError as ApiValidationErrorClass,
  isApiValidationError,
  isApiHttpError,
} from './errors';
import { createBeforeErrorHook } from './beforeError';
import * as schemas from '../schemas';
import type { z } from 'zod';

// ============================================================================
// Types
// ============================================================================

export interface ApiClientConfig {
  baseUrl: string;
  timeout?: number;
  defaultHeaders?: Record<string, string>;
  retryAttempts?: number;
  retryDelay?: (attempt: number) => number;
}

export interface RequestOptions extends Options {
  validateWith?: z.ZodSchema<unknown>;
  validateBodyWith?: z.ZodSchema<unknown>;
}

export type ApiResponse<T> = T;

// ============================================================================
// Utility Functions (exported for testing)
// ============================================================================

export function generateRequestId(): string {
  return uuidv4();
}

export function isRetryableError(error: Error, statusCode: number): boolean {
  // Network errors are retryable
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return true;
  }
  // 5xx errors are retryable
  if (statusCode >= 500 && statusCode < 600) {
    return true;
  }
  // 408 timeout is retryable
  if (statusCode === 408) {
    return true;
  }
  // 429 rate limit - we'll handle separately
  if (statusCode === 429) {
    return true;
  }
  return false;
}

export function isNonRetryableStatus(statusCode: number): boolean {
  return [400, 401, 403, 404].includes(statusCode);
}

export function calculateRetryDelay(attempt: number, baseDelay = 100): number {
  // Exponential backoff with jitter: 100ms, 200ms, 400ms + random jitter
  const exponentialDelay = baseDelay * Math.pow(2, attempt - 1);
  const jitter = Math.random() * 0.3 * exponentialDelay; // 0-30% jitter
  return Math.floor(exponentialDelay + jitter);
}

export function extractRequestId(headers: Headers): string {
  return headers.get('x-request-id') ?? headers.get('request-id') ?? generateRequestId();
}

// ============================================================================
// Token Management
// ============================================================================

const ACCESS_TOKEN_KEY = 'quini6_access_token';

function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

function setAccessToken(token: string): void {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
}

// ============================================================================
// API Client Class
// ============================================================================

export class ApiClient {
  private client: KyInstance;
  private config: Required<ApiClientConfig>;
  private refreshPromise: Promise<void> | null = null;

  private async handleTokenRefresh(): Promise<void> {
    if (this.refreshPromise) return this.refreshPromise;

    this.refreshPromise = (async () => {
      try {
        // The AuthProvider will handle refresh via its own logic
        // This is just a placeholder for API-level handling if needed
        await Promise.resolve();
      } catch {
        // Refresh failed - will be handled by auth context
      } finally {
        this.refreshPromise = null;
      }
    })();

    return this.refreshPromise;
  }

  constructor(config: ApiClientConfig) {
    this.config = {
      baseUrl: config.baseUrl,
      timeout: config.timeout ?? 30000,
      defaultHeaders: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...config.defaultHeaders,
      },
      retryAttempts: config.retryAttempts ?? 3,
      retryDelay: config.retryDelay ?? calculateRetryDelay,
    };

    this.client = ky.create({
      prefixUrl: this.config.baseUrl,
      timeout: this.config.timeout,
      headers: this.config.defaultHeaders,
      // No credentials: 'include' - we use Authorization header
      hooks: {
        beforeRequest: [
          (request) => {
            // Add request ID to all requests
            request.headers.set('X-Request-ID', generateRequestId());

            // Inject Authorization header with access token
            const accessToken = getAccessToken();
            if (accessToken) {
              request.headers.set('Authorization', `Bearer ${accessToken}`);
            }
          },
        ],
        afterResponse: [
          async (request, _options, response) => {
            // Handle 401 - trigger token refresh and retry once
            if (response.status === 401 && !request.headers.get('x-retry-after-401')) {
              request.headers.set('x-retry-after-401', 'true');
              
              await this.handleTokenRefresh();
              
              // Retry the request with new token
              const newAccessToken = getAccessToken();
              if (newAccessToken) {
                request.headers.set('Authorization', `Bearer ${newAccessToken}`);
                // Re-fetch with new token
                return ky(request);
              }
            }
            return response;
          },
        ],
        beforeError: [createBeforeErrorHook({ timeout: this.config.timeout })],
      },
    });
  }

  // ============================================================================
  // Private Methods
  // ============================================================================

  private async request<T>(method: string, url: string, options: RequestOptions = {}): Promise<T> {
    const { validateWith, validateBodyWith, ...kyOptions } = options;
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= this.config.retryAttempts; attempt++) {
      try {
        // Validate request body if schema provided
        if (validateBodyWith && kyOptions.json) {
          const validationResult = validateBodyWith.safeParse(kyOptions.json);
          if (!validationResult.success) {
            throw new ApiValidationErrorClass(
              'Request body validation failed',
              generateRequestId(),
              400,
              new Date().toISOString(),
              url,
              validationResult.error.errors.map((e: z.ZodIssue) => e.message)
            );
          }
        }

        const response = await this.client[method as 'get' | 'post' | 'put' | 'patch' | 'delete'](
          url,
          kyOptions
        );

        const data = await response.json();

        // Validate response if schema provided
        if (validateWith) {
          const validationResult = validateWith.safeParse(data);
          if (!validationResult.success) {
            const requestId = extractRequestId(response.headers);
            throw new ApiValidationErrorClass(
              'Response validation failed',
              requestId,
              500,
              new Date().toISOString(),
              url,
              validationResult.error.errors.map((e: z.ZodIssue) => e.message)
            );
          }
          return validationResult.data as T;
        }

        return data as T;
      } catch (error: unknown) {
        lastError = error as Error;

        // Don't retry on non-retryable errors
        if (isApiValidationError(error) || isApiHttpError(error)) {
          const httpError = error as ApiHttpError;
          if (isNonRetryableStatus(httpError.statusCode)) {
            throw error;
          }
        }

        // Don't retry on last attempt
        if (attempt === this.config.retryAttempts) {
          break;
        }

        // Check if error is retryable
        const statusCode = isApiHttpError(error) ? error.statusCode : 0;
        if (!isRetryableError(error as Error, statusCode)) {
          throw error;
        }

        // Wait before retry
        const delay = this.config.retryDelay(attempt);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }

    // All retries exhausted
    const requestId = generateRequestId();
    throw new ApiRetryError(
      `Request failed after ${this.config.retryAttempts} attempts`,
      requestId,
      isApiHttpError(lastError) ? lastError.statusCode : 0,
      new Date().toISOString(),
      url,
      this.config.retryAttempts,
      lastError!
    );
  }

  // ============================================================================
  // Public API Methods
  // ============================================================================

  async getLatestDraw(): Promise<schemas.DrawResponse> {
    return this.request('get', 'draws/latest', {
      validateWith: schemas.DrawResponseSchema,
    });
  }

  async getDraw(officialNumber: number): Promise<schemas.DrawResponse> {
    return this.request('get', `draws/${officialNumber}`, {
      validateWith: schemas.DrawResponseSchema,
    });
  }

  async getDrawByNumber(officialNumber: number): Promise<schemas.DrawResponse> {
    return this.request('get', `draws/${officialNumber}`, {
      validateWith: schemas.DrawResponseSchema,
    });
  }

  async getDrawHistory(
    params: {
      page?: number;
      limit?: number;
      year?: number;
    } = {}
  ): Promise<schemas.PaginatedDrawsResponse> {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.set('page', String(params.page));
    if (params.limit) searchParams.set('limit', String(params.limit));
    if (params.year) searchParams.set('year', String(params.year));

    const url = `draws${searchParams.toString() ? `?${searchParams}` : ''}`;
    return this.request('get', url, {
      validateWith: schemas.PaginatedDrawsResponseSchema,
    });
  }

  async searchExactCombination(
    numbers: schemas.SixUniqueNumbers,
    dateRange?: { fromDate?: string; toDate?: string }
  ): Promise<schemas.ExactSearchResponse> {
    const body = { numbers };
    const searchParams = new URLSearchParams();
    if (dateRange?.fromDate) searchParams.set('fromDate', dateRange.fromDate);
    if (dateRange?.toDate) searchParams.set('toDate', dateRange.toDate);

    const url = `search/exact${searchParams.toString() ? `?${searchParams}` : ''}`;
    return this.request('post', url, {
      json: body,
      validateBodyWith: schemas.ExactSearchRequestSchema,
      validateWith: schemas.ExactSearchResponseSchema,
    });
  }

  async getNumberFrequency(
    params: schemas.FrequencyParams = {}
  ): Promise<schemas.FrequencyResponse> {
    const searchParams = new URLSearchParams();
    if (params.fromDate) searchParams.set('fromDate', params.fromDate);
    if (params.toDate) searchParams.set('toDate', params.toDate);
    if (params.modality) searchParams.set('modality', params.modality);

    const url = `frequency${searchParams.toString() ? `?${searchParams}` : ''}`;
    return this.request('get', url, {
      validateWith: schemas.FrequencyResponseSchema,
    });
  }

  async healthCheck(): Promise<schemas.HealthCheck> {
    return this.request('get', 'health', {
      validateWith: schemas.HealthCheckSchema,
    });
  }

  async healthDbCheck(): Promise<schemas.HealthDb> {
    return this.request('get', 'health/db', {
      validateWith: schemas.HealthDbSchema,
    });
  }

  // ============================================================================
  // Admin Methods (require authentication)
  // ============================================================================

  async adminLogin(credentials: schemas.LoginInput): Promise<schemas.LoginResponse> {
    return this.request('post', 'admin/auth/login', {
      json: credentials,
      validateBodyWith: schemas.LoginSchema,
    });
  }

  async adminMe(): Promise<schemas.AdminMeResponse> {
    return this.request('get', 'admin/auth/me');
  }

  async adminLogout(refreshToken: string): Promise<void> {
    await this.request('post', 'admin/auth/logout', {
      json: { refreshToken },
    });
  }

  async adminLogoutAll(refreshToken: string): Promise<void> {
    await this.request('post', 'admin/auth/logout-all', {
      json: { refreshToken },
    });
  }

  async adminChangePassword(data: schemas.ChangePasswordInput): Promise<void> {
    return this.request('post', 'admin/auth/change-password', {
      json: data,
      validateBodyWith: schemas.ChangePasswordSchema,
    });
  }

  async adminCreateDraw(data: schemas.CreateDrawInput): Promise<schemas.DrawResponse> {
    return this.request('post', 'admin/draws', {
      json: data,
      validateBodyWith: schemas.CreateDrawSchema,
      validateWith: schemas.DrawResponseSchema,
    });
  }

  async adminUpdateDraw(id: string, data: schemas.UpdateDrawInput): Promise<schemas.DrawResponse> {
    return this.request('patch', `admin/draws/${id}`, {
      json: data,
      validateBodyWith: schemas.UpdateDrawSchema,
      validateWith: schemas.DrawResponseSchema,
    });
  }

  async adminDeleteDraw(id: string): Promise<void> {
    await this.request('delete', `admin/draws/${id}`);
  }

  async adminImportPreview(file: File): Promise<unknown> {
    const formData = new FormData();
    formData.append('file', file);
    return this.request('post', 'admin/import/preview', {
      body: formData,
      headers: {},
    });
  }

  async adminImportCommit(data: schemas.CommitImportInput): Promise<unknown> {
    return this.request('post', 'admin/import/commit', {
      json: data,
      validateBodyWith: schemas.CommitImportSchema,
    });
  }

  async adminListImports(
    params: schemas.ImportListParams = { page: 1, limit: 20 }
  ): Promise<unknown> {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.set(key, String(value));
      }
    });
    const url = `admin/import${searchParams.toString() ? `?${searchParams}` : ''}`;
    return this.request('get', url);
  }

  async adminGetImport(id: string): Promise<unknown> {
    return this.request('get', `admin/import/${id}`);
  }

  // ============================================================================
  // Import Methods (Phase 3 Bulk Import)
  // ============================================================================

  /**
   * Submit parsed rows for import preview
   * POST /admin/imports/preview
   */
  async importPreview(rows: schemas.DrawRowInput[]): Promise<schemas.ImportPreviewResponse> {
    return this.request('post', 'admin/imports/preview', {
      json: { rows },
      validateBodyWith: schemas.ImportPreviewRequestSchema,
      validateWith: schemas.ImportPreviewResponseSchema,
    });
  }

  /**
   * Commit a previewed import with conflict resolution policy
   * POST /admin/imports/{importId}/commit?policy={policy}
   */
  async importCommit(
    importId: string,
    policy: schemas.ImportPolicy,
    _options?: { onProgress?: (progress: schemas.ImportProgress) => void }
  ): Promise<schemas.ImportCommitResponse> {
    // Note: import commit is non-retryable (POST with side effects)
    // The polling for progress is handled at a higher level if needed
    const url = `admin/imports/${importId}/commit?policy=${policy}`;
    return this.request('post', url, {
      validateWith: schemas.ImportCommitResponseSchema,
    });
  }

  /**
   * Get paginated import history
   * GET /admin/imports
   */
  async getImportHistory(
    params: schemas.ImportHistoryParams = { page: 1, limit: 10 }
  ): Promise<schemas.ImportHistoryResponse> {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.set(key, String(value));
      }
    });
    const url = `admin/imports${searchParams.toString() ? `?${searchParams}` : ''}`;
    return this.request('get', url, {
      validateWith: schemas.ImportHistoryResponseSchema,
    });
  }

  /**
   * Get detailed errors for a specific import
   * GET /admin/imports/{importId}/errors
   */
  async getImportErrors(importId: string): Promise<schemas.ImportErrorsResponse> {
    return this.request('get', `admin/imports/${importId}/errors`, {
      validateWith: schemas.ImportErrorsResponseSchema,
    });
  }
}

// ============================================================================
// Factory Function
// ============================================================================

let apiClientInstance: ApiClient | null = null;
let apiClientInstanceDevFallback: ApiClient | null = null;

export function createApiClient(config: ApiClientConfig): ApiClient {
  return new ApiClient(config);
}

function isNetworkOrServerError(error: unknown): boolean {
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return true;
  }
  if (error && typeof error === 'object' && 'statusCode' in error) {
    const statusCode = (error as { statusCode: number }).statusCode;
    // In dev, also fallback on 404 since mock API has different data
    if (import.meta.env.DEV && statusCode === 404) {
      return true;
    }
    return statusCode >= 500 && statusCode < 600;
  }
  return false;
}

class ApiClientWithFallback {
  private primary: ApiClient;
  private fallback: ApiClient;

  constructor(primary: ApiClient, fallback: ApiClient) {
    this.primary = primary;
    this.fallback = fallback;
  }

  private async requestWithFallback<T>(method: string, url: string, options: RequestOptions = {}): Promise<T> {
    try {
      return await this.primary.request<T>(method, url, options);
    } catch (error) {
      if (import.meta.env.DEV && isNetworkOrServerError(error)) {
        console.warn(`[API Fallback] Primary failed, trying mock API: ${url}`, error);
        return this.fallback.request<T>(method, url, options);
      }
      throw error;
    }
  }

  async request<T>(method: string, url: string, options: RequestOptions = {}): Promise<T> {
    return this.requestWithFallback<T>(method, url, options);
  }

  async get<T>(url: string, options: RequestOptions = {}): Promise<T> {
    return this.requestWithFallback('get', url, options);
  }

  async post<T>(url: string, options: RequestOptions = {}): Promise<T> {
    return this.requestWithFallback('post', url, options);
  }

  async put<T>(url: string, options: RequestOptions = {}): Promise<T> {
    return this.requestWithFallback('put', url, options);
  }

  async patch<T>(url: string, options: RequestOptions = {}): Promise<T> {
    return this.requestWithFallback('patch', url, options);
  }

  async delete<T>(url: string, options: RequestOptions = {}): Promise<T> {
    return this.requestWithFallback('delete', url, options);
  }

  // Expose primary client properties
  get client() {
    return this.primary.client;
  }

  get config() {
    return this.primary.config;
  }
}

// Create a Proxy that delegates unknown methods to primary with fallback
function createApiClientWithFallbackProxy(primary: ApiClient, fallback: ApiClient): ApiClient {
  const wrapper = new ApiClientWithFallback(primary, fallback);
  
  return new Proxy(wrapper, {
    get(target, prop, receiver) {
      // First check if it's on the wrapper
      const wrapperValue = Reflect.get(target, prop, receiver);
      if (wrapperValue !== undefined) {
        if (typeof wrapperValue === 'function') {
          return wrapperValue.bind(target);
        }
        return wrapperValue;
      }
      
      // Then check primary client
      const primaryValue = Reflect.get(primary, prop);
      if (typeof primaryValue === 'function') {
        // Wrap method calls with fallback
        return async (...args: unknown[]) => {
          try {
            return await primaryValue.apply(primary, args);
          } catch (error) {
            if (import.meta.env.DEV && isNetworkOrServerError(error)) {
              console.warn(`[API Fallback] Primary failed, trying mock API: ${prop}`, error);
              const fallbackMethod = Reflect.get(fallback, prop);
              if (typeof fallbackMethod === 'function') {
                return fallbackMethod.apply(fallback, args);
              }
            }
            throw error;
          }
        };
      }
      
      return primaryValue;
    },
  }) as unknown as ApiClient;
}

export function getApiClient(): ApiClient {
  if (!apiClientInstance) {
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    if (!baseUrl) {
      throw new Error('VITE_API_BASE_URL is not configured');
    }
    apiClientInstance = createApiClient({ baseUrl });
  }
  return apiClientInstance;
}

export function getApiClientWithFallback(): ApiClient {
  const primary = getApiClient();
  
  if (!import.meta.env.DEV) {
    return primary;
  }

  if (!apiClientInstanceDevFallback) {
    const fallbackUrl = import.meta.env.VITE_API_PROXY_TARGET 
      ? `${import.meta.env.VITE_API_PROXY_TARGET}/api`
      : 'http://localhost:3001/api';
    apiClientInstanceDevFallback = createApiClient({ baseUrl: fallbackUrl });
  }

  return createApiClientWithFallbackProxy(primary, apiClientInstanceDevFallback);
}

export function setApiClient(client: ApiClient): void {
  apiClientInstance = client;
}

// ============================================================================
// Export everything
// ============================================================================

export * from './errors';
// Note: Schemas are exported via index.ts to avoid ApiErrorResponse conflict
