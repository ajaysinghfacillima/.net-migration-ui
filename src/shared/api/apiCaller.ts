// TR: LLD-API-CALLER
// Central API caller for the Autonomous .NET 10 Migration Tool
// All network requests MUST go through this module.

import { apiConfig, configurationError, runtimeConfiguration } from './config';
import { mockTransport } from './mockTransport';
import type { ApiRequestPolicy } from './config';
import type { RootState } from '@/app/store';
import { reportClientError } from '@/shared/observability/errorTracker';
import { sanitizeErrorMessage } from '@/shared/utils/sanitizeMessage';
import { ensureFreshSession, saveSession, clearSession } from '@/shared/auth/authService';

/** Structured API error */
export interface ApiError {
  code: string;
  message: string;
  details: Record<string, unknown> | null;
  validationErrors?: Record<string, string[]> | null;
  traceId: string | null;
  status: number;
  retryable?: boolean;
}

/** Normalized API response */
export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: ApiError | null;
  status: number;
  traceId: string | null;
}

const isTransientStatus = (status: number): boolean => status === 408 || status === 429 || status >= 500;
const unsupportedApiVersion = (status: number, traceId: string | null): ApiResponse<never> => ({
  success: false,
  data: null,
  error: { code: 'UNSUPPORTED_API_VERSION', message: 'The service returned an unsupported API version.', details: null, validationErrors: null, traceId, status, retryable: false },
  status,
  traceId,
});
const getRetryAfterMs = (headers: Headers): number | null => {
  const value = headers.get('retry-after');
  if (!value) return null;
  const seconds = Number(value);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.min(seconds * 1000, 30000);
  const date = Date.parse(value);
  return Number.isFinite(date) ? Math.max(0, Math.min(date - Date.now(), 30000)) : null;
};

/** Keep structured diagnostics safe before they can enter Redux or UI state. */
const sanitizeDetails = (value: unknown, depth = 0): unknown => {
  if (depth > 3) return '[TRUNCATED]';
  if (typeof value === 'string') return sanitizeErrorMessage(value).slice(0, 512);
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return value;
  if (Array.isArray(value)) return value.slice(0, 20).map((item) => sanitizeDetails(item, depth + 1));
  if (typeof value === 'object') return Object.fromEntries(Object.entries(value as Record<string, unknown>).slice(0, 50).map(([key, item]) => [key.slice(0, 100), sanitizeDetails(item, depth + 1)]));
  return undefined;
};

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface ApiTransportRequest { url: string; method: HttpMethod; headers: Record<string, string>; body?: unknown; signal: AbortSignal; }
export interface ApiTransportResponse { status: number; headers: Record<string, string>; body: unknown; }
export type ApiTransport = (request: ApiTransportRequest) => Promise<ApiTransportResponse>;
let transport: ApiTransport | null = (runtimeConfiguration as { mode?: string } | undefined)?.mode === 'mock' ? mockTransport : null;
export const setApiTransport = (next: ApiTransport | null): void => { transport = next; };

/**
 * Retrieves the auth token from the Redux store.
 * The store reference is injected via setStoreRef to avoid circular imports.
 */
type StoreReference = { getState: () => Pick<RootState, 'auth'>; dispatch?: (action: unknown) => unknown };

let storeRef: StoreReference | null = null;
const activeControllers = new Set<AbortController>();
const cancelledControllers = new WeakSet<AbortController>();
let requestEpoch = 0;
export const abortAllApiRequests = (): void => {
  requestEpoch += 1;
  activeControllers.forEach((controller) => {
    cancelledControllers.add(controller);
    controller.abort();
  });
};

export const setStoreRef = (store: StoreReference | null): void => {
  storeRef = store;
};

const getAuthToken = (): string | null => {
  if (!storeRef) {
    return null;
  }
  const state = storeRef.getState();
  return state?.auth?.token ?? null;
};

/** Moves a stale protected session back to the public navigation state. */
const triggerAuthenticationRecovery = (): void => {
  void clearSession().catch(() => undefined);
  storeRef?.dispatch?.({ type: 'auth/clearAuth' });
  storeRef?.dispatch?.({ type: 'auth/setAuthStatus', payload: { status: 'unauthenticated' } });
};

/**
 * Extracts a trace ID from the response headers or error body.
 */
const extractTraceId = (
  headers: Headers | null,
  errorBody: Record<string, unknown> | null,
): string | null => {
  if (headers) {
    const headerTraceId = headers.get('x-trace-id') || headers.get('X-Trace-Id');
    if (headerTraceId) return headerTraceId;
  }
  if (errorBody && typeof errorBody.traceId === 'string') {
    return errorBody.traceId;
  }
  return null;
};

/**
 * Normalizes error responses from the API into a consistent ApiError shape.
 */
const normalizeError = (
  status: number,
  body: unknown,
  headers: Headers | null,
): { error: ApiError; traceId: string | null } => {
  const errorBody = body && typeof body === 'object' ? (body as Record<string, unknown>) : null;
  const traceId = extractTraceId(headers, errorBody);

  let code = `HTTP_${status}`;
  let message = 'An unexpected error occurred.';
  let details: Record<string, unknown> | null = null;
  let validationErrors: Record<string, string[]> | null = null;

  const readValidationErrors = (value: unknown): Record<string, string[]> | null => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;

    const entries = Object.entries(value as Record<string, unknown>).filter(
      ([, messages]) => Array.isArray(messages) && messages.every((item) => typeof item === 'string'),
    );
    if (!entries.length) return null;

    return Object.fromEntries(
      entries.map(([field, messages]) => [
        field,
        (messages as string[]).map((item) => sanitizeErrorMessage(item)),
      ]),
    );
  };

  if (errorBody) {
    if (typeof errorBody.code === 'string') {
      code = errorBody.code;
    }
    // Server messages are diagnostics, not trusted UI content. The status mapping
    // below supplies a controlled user-facing message instead.
    if (errorBody.details && typeof errorBody.details === 'object') {
      details = sanitizeDetails(errorBody.details) as Record<string, unknown>;
    } else if (typeof errorBody.details === 'string') {
      details = { message: sanitizeErrorMessage(errorBody.details) };
    }
    validationErrors = readValidationErrors(errorBody.validationErrors)
      ?? readValidationErrors(errorBody.details);
    // Some APIs nest errors under an "error" key
    if (errorBody.error && typeof errorBody.error === 'object') {
      const nested = errorBody.error as Record<string, unknown>;
      if (typeof nested.code === 'string') code = nested.code;
      if (nested.details && typeof nested.details === 'object') details = sanitizeDetails(nested.details) as Record<string, unknown>;
      else if (typeof nested.details === 'string') details = { message: sanitizeErrorMessage(nested.details) };
      validationErrors = readValidationErrors(nested.validationErrors)
        ?? readValidationErrors(nested.details)
        ?? validationErrors;
    }
  }

  // Standard HTTP error messages for common status codes
  if (message === 'An unexpected error occurred.') {
    switch (status) {
      case 400: message = 'Invalid request. Please check your input.'; break;
      case 401: message = 'Authentication required. Please sign in.'; break;
      case 403: message = 'You do not have permission to perform this action.'; break;
      case 404: message = 'The requested resource was not found.'; break;
      case 409: message = 'A conflict occurred with the current state.'; break;
      case 422: message = 'The request could not be processed.'; break;
      case 429: message = 'Too many requests. Please try again later.'; break;
      case 500: message = 'An internal server error occurred.'; break;
      case 502: message = 'The server is temporarily unavailable.'; break;
      case 503: message = 'The service is currently unavailable.'; break;
    }
  }

  return {
    error: { code, message, details, validationErrors, traceId, status, retryable: isTransientStatus(status) },
    traceId,
  };
};

/**
 * Central API caller. All HTTP requests in the application MUST use this function.
 *
 * @param url - Full URL or path (if path, baseUrl is prepended)
 * @param method - HTTP method
 * @param headers - Additional headers (merged with defaults)
 * @param body - Request body: FormData, object (JSON-serialized), or null
 * @param correlationId - Optional correlation ID for request tracing
 */
export async function apiCaller<T = unknown>(
  url: string,
  method: HttpMethod,
  headers: Record<string, string> | null,
  body: FormData | object | null,
  correlationId?: string,
  signal?: AbortSignal,
  policy: ApiRequestPolicy = { requiresAuth: false, expectedStatus: [200, 201, 202, 204], timeoutMs: apiConfig.timeout, retryPolicy: 'none' },
): Promise<ApiResponse<T>> {
  return apiCallerWithRetry(url, method, headers, body, correlationId, signal, policy, 0, requestEpoch);
}

async function apiCallerWithRetry<T = unknown>(
  url: string,
  method: HttpMethod,
  headers: Record<string, string> | null,
  body: FormData | object | null,
  correlationId: string | undefined,
  signal: AbortSignal | undefined,
  policy: ApiRequestPolicy,
  attempt: number,
  epoch: number,
): Promise<ApiResponse<T>> {
  if (configurationError && !url.startsWith('http://') && !url.startsWith('https://')) {
    return { success: false, data: null, error: { code: 'CONFIGURATION_INVALID', message: configurationError, details: null, validationErrors: null, traceId: null, status: 0, retryable: false }, status: 0, traceId: null };
  }
  const isAbsoluteUrl = url.startsWith('http://') || url.startsWith('https://');
  const fullUrl = isAbsoluteUrl ? url : `${apiConfig.baseUrl.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`;

  // Build headers
  const requestHeaders: Record<string, string> = {
    ...apiConfig.defaultHeaders,
    'X-API-Version': (runtimeConfiguration as { apiVersion?: string } | undefined)?.apiVersion ?? '2026-01',
  };

  // Auth token injection
  let token = getAuthToken();
  if (policy.requiresAuth && !token) {
    triggerAuthenticationRecovery();
    return { success: false, data: null, error: { code: 'AUTH_REQUIRED', message: 'Authentication required. Please sign in.', details: null, validationErrors: null, traceId: null, status: 401, retryable: false }, status: 401, traceId: null };
  }
  if (policy.requiresAuth && storeRef) {
    const authState = storeRef.getState().auth;
    if (authState.expiresAt && authState.expiresAt - Date.now() <= 60_000) {
      try {
        const session = await ensureFreshSession({ accessToken: token as string, expiresAt: authState.expiresAt, principalId: authState.principalId ?? '', roles: authState.roles, permissions: authState.permissions ?? [] });
        await saveSession(session);
        token = session.accessToken;
        storeRef.dispatch?.({ type: 'auth/setAuthSession', payload: { token: session.accessToken, principalId: session.principalId, expiresAt: session.expiresAt, roles: session.roles, permissions: session.permissions, scope: session.scope } });
      } catch {
        triggerAuthenticationRecovery();
        return { success: false, data: null, error: { code: 'AUTH_REQUIRED', message: 'Authentication required. Please sign in.', details: null, validationErrors: null, traceId: null, status: 401, retryable: false }, status: 401, traceId: null };
      }
    }
  }
  if (token) {
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }
  const activeScope = storeRef?.getState().auth.scope;
  if (activeScope) {
    requestHeaders['X-Tenant-ID'] = activeScope.tenantId;
    requestHeaders['X-Project-ID'] = activeScope.projectId;
  }

  // Correlation ID
  if (correlationId) {
    requestHeaders['X-Correlation-ID'] = correlationId;
  }

  // Content-Type: only set for JSON bodies; FormData sets its own boundary
  const isFormData = body instanceof FormData;
  if (body && !isFormData) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  // Merge caller-provided headers last so they can override defaults
  if (headers) {
    Object.assign(requestHeaders, headers);
  }

  if (policy.requestContentType === 'json' && !isFormData && body && requestHeaders['Content-Type'] !== 'application/json') {
    return { success: false, data: null, error: { code: 'UNSUPPORTED_CONTENT_TYPE', message: 'The request content type is not supported.', details: null, validationErrors: null, traceId: null, status: 415, retryable: false }, status: 415, traceId: null };
  }
  if (policy.requestContentType === 'multipart' && !isFormData) {
    return { success: false, data: null, error: { code: 'UNSUPPORTED_CONTENT_TYPE', message: 'The request content type is not supported.', details: null, validationErrors: null, traceId: null, status: 415, retryable: false }, status: 415, traceId: null };
  }

  // Build fetch options
  const fetchOptions: RequestInit = {
    method,
    headers: requestHeaders,
  };

  if (body && method !== 'GET') {
    fetchOptions.body = isFormData ? body : JSON.stringify(body);
  }

  // AbortController for timeout
  const controller = new AbortController();
  activeControllers.add(controller);
  const abortRequest = () => controller.abort();
  signal?.addEventListener('abort', abortRequest, { once: true });
  if (signal?.aborted) abortRequest();
  fetchOptions.signal = controller.signal;
  const timeoutId = setTimeout(() => controller.abort(), policy.timeoutMs);

  try {
    if (transport) {
      const mockResponse = await transport({ url: fullUrl, method, headers: requestHeaders, body: fetchOptions.body, signal: controller.signal });
      clearTimeout(timeoutId);
      activeControllers.delete(controller);
      signal?.removeEventListener('abort', abortRequest);
      if (epoch !== requestEpoch) {
        return { success: false, data: null, error: { code: 'ABORTED', message: 'The request was cancelled.', details: null, validationErrors: null, traceId: null, status: 0, retryable: false }, status: 0, traceId: null };
      }
      const responseHeaders = new Headers(mockResponse.headers);
      const expected = Array.isArray(policy.expectedStatus) ? policy.expectedStatus : [policy.expectedStatus];
      const responseBody = mockResponse.body;
      const responseVersion = responseHeaders.get('x-api-version');
      if (policy.requireApiVersion && responseVersion !== requestHeaders['X-API-Version']) return unsupportedApiVersion(mockResponse.status, responseHeaders.get('x-trace-id')) as ApiResponse<T>;
      if (isTransientStatus(mockResponse.status) && policy.retryPolicy !== 'none' && attempt < apiConfig.retryAttempts) {
        const retryDelay = getRetryAfterMs(responseHeaders) ?? apiConfig.retryDelayMs * (2 ** attempt) + Math.floor(Math.random() * 100);
        await new Promise((resolve) => setTimeout(resolve, retryDelay));
        return apiCallerWithRetry<T>(url, method, headers, body, correlationId, signal, policy, attempt + 1, epoch);
      }
      if (expected.includes(mockResponse.status)) return { success: true, data: responseBody as T, error: null, status: mockResponse.status, traceId: responseHeaders.get('x-trace-id') };
      const { error, traceId } = normalizeError(mockResponse.status, responseBody, responseHeaders);
      return { success: false, data: null, error: { ...error, retryable: isTransientStatus(mockResponse.status) }, status: mockResponse.status, traceId };
    }
    const response = await fetch(fullUrl, fetchOptions);
    clearTimeout(timeoutId);
    activeControllers.delete(controller);
    signal?.removeEventListener('abort', abortRequest);
    if (epoch !== requestEpoch) {
      return { success: false, data: null, error: { code: 'ABORTED', message: 'The request was cancelled.', details: null, validationErrors: null, traceId: null, status: 0, retryable: false }, status: 0, traceId: null };
    }

    const responseTraceId =
      response.headers.get('x-trace-id') ||
      response.headers.get('X-Trace-Id') ||
      null;
    if (policy.requireApiVersion && response.headers.get('x-api-version') !== requestHeaders['X-API-Version']) {
      return unsupportedApiVersion(response.status, responseTraceId) as ApiResponse<T>;
    }

    // Parse response body
    let responseBody: unknown = null;
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      try {
        responseBody = await response.json();
      } catch {
        const expected = Array.isArray(policy.expectedStatus) ? policy.expectedStatus : [policy.expectedStatus];
        if (expected.includes(response.status) && policy.responseContentType !== 'empty') {
          return { success: false, data: null, error: { code: 'INVALID_RESPONSE', message: 'The service returned an invalid response.', details: null, validationErrors: null, traceId: responseTraceId, status: response.status, retryable: false }, status: response.status, traceId: responseTraceId };
        }
        responseBody = null;
      }
    } else if (contentType.includes('text/')) {
      try {
        responseBody = await response.text();
      } catch {
        responseBody = null;
      }
    }

    if (policy.responseContentType === 'json' && !contentType.includes('application/json')) {
      return { success: false, data: null, error: { code: 'UNSUPPORTED_CONTENT_TYPE', message: 'The service returned an unsupported content type.', details: null, validationErrors: null, traceId: responseTraceId, status: response.status, retryable: false }, status: response.status, traceId: responseTraceId };
    }

    if (isTransientStatus(response.status) && policy.retryPolicy !== 'none' && attempt < apiConfig.retryAttempts) {
      const retryDelay = getRetryAfterMs(response.headers) ?? apiConfig.retryDelayMs * (2 ** attempt) + Math.floor(Math.random() * 100);
      await new Promise((resolve) => setTimeout(resolve, retryDelay));
      return apiCallerWithRetry<T>(url, method, headers, body, correlationId, signal, policy, attempt + 1, epoch);
    }

    // Success path
    const expected = Array.isArray(policy.expectedStatus) ? policy.expectedStatus : [policy.expectedStatus];
    if (expected.includes(response.status)) {
      return {
        success: true,
        data: responseBody as T,
        error: null,
        status: response.status,
        traceId: responseTraceId,
      };
    }

    // Error path
    const { error, traceId } = normalizeError(response.status, responseBody, response.headers);
    reportClientError(new Error(error.code), {
      area: 'api',
      correlationId,
      code: error.code,
      status: response.status,
      traceId: traceId ?? responseTraceId ?? undefined,
    });

    const retryable = isTransientStatus(response.status);
    return {
      success: false,
      data: null,
      error: { ...error, retryable },
      status: response.status,
      traceId: traceId ?? responseTraceId,
    };
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    activeControllers.delete(controller);
    signal?.removeEventListener('abort', abortRequest);

    // Network / timeout errors
    const isAbort = (typeof DOMException !== 'undefined' && err instanceof DOMException && err.name === 'AbortError')
      || (err instanceof Error && err.name === 'AbortError');
    const isCancelled = isAbort && (Boolean(signal?.aborted) || cancelledControllers.has(controller));
    const isTimeout = isAbort && !isCancelled;

    const message = isTimeout
      ? 'Request timed out. Please check your connection and try again.'
      : 'Network error. Please check your connection and try again.';

    const code = isCancelled ? 'ABORTED' : isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR';

    const shouldRetry = !isCancelled && (isTimeout || code === 'NETWORK_ERROR') && policy.retryPolicy !== 'none'
      && attempt < apiConfig.retryAttempts;
    if (shouldRetry) {
      await new Promise((resolve) => setTimeout(resolve, apiConfig.retryDelayMs * (2 ** attempt) + Math.floor(Math.random() * 100)));
      return apiCallerWithRetry<T>(url, method, headers, body, correlationId, signal, policy, attempt + 1, epoch);
    }

    if (!isCancelled) {
      reportClientError(err, { area: 'api', correlationId, code });
    }

    return {
      success: false,
      data: null,
      error: {
        code,
        message,
        details: err instanceof Error ? { reason: err.message } : null,
        traceId: null,
        status: 0,
        retryable: !isCancelled,
      },
      status: 0,
      traceId: null,
    };
  }
}
