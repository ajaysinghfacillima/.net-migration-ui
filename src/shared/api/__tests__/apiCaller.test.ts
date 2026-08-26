import { abortAllApiRequests, apiCaller, setApiTransport, setStoreRef } from '../apiCaller';
import { apiConfig } from '../config';

// Mock the config module
jest.mock('../config', () => ({
  apiConfig: {
    baseUrl: 'https://api.example.com',
    timeout: 5000,
    defaultHeaders: {
      Accept: 'application/json',
    },
    retryAttempts: 0,
    retryDelayMs: 1000,
  },
}));

// Store a reference to the original fetch
const originalFetch = global.fetch;

beforeEach(() => {
  // Reset the store ref before each test
  setStoreRef(null);
});

afterEach(() => {
  global.fetch = originalFetch;
  setApiTransport(null);
  jest.restoreAllMocks();
});

describe('apiCaller', () => {
  it('blocks a tokenless protected request and resets stale authentication state', async () => {
    const dispatch = jest.fn();
    global.fetch = jest.fn();
    setStoreRef({ getState: () => ({ auth: { token: null, expiresAt: null, roles: [], permissions: [], principalId: null, scope: null, isAuthenticated: true, status: 'authenticated', error: null } }), dispatch });

    await expect(apiCaller('/migrations', 'GET', null, null, undefined, undefined, {
      requiresAuth: true, expectedStatus: 200, timeoutMs: 5000, retryPolicy: 'readOnly', responseContentType: 'json',
    })).resolves.toMatchObject({ success: false, error: { code: 'AUTH_REQUIRED' } });

    expect(global.fetch).not.toHaveBeenCalled();
    expect(dispatch).toHaveBeenCalledWith({ type: 'auth/clearAuth' });
    expect(dispatch).toHaveBeenCalledWith({ type: 'auth/setAuthStatus', payload: { status: 'unauthenticated' } });
  });

  it('retries transient mock transport failures for a read-only policy', async () => {
    const originalAttempts = apiConfig.retryAttempts;
    const originalDelay = apiConfig.retryDelayMs;
    apiConfig.retryAttempts = 1;
    apiConfig.retryDelayMs = 0;
    let attempts = 0;
    setApiTransport(async () => {
      attempts += 1;
      return attempts === 1
        ? { status: 408, headers: { 'content-type': 'application/json' }, body: { code: 'TIMEOUT' } }
        : { status: 200, headers: { 'content-type': 'application/json' }, body: { ok: true } };
    });

    await expect(apiCaller('/migrations', 'GET', null, null, undefined, undefined, {
      requiresAuth: false, expectedStatus: 200, timeoutMs: 5000, retryPolicy: 'readOnly', responseContentType: 'json',
    })).resolves.toMatchObject({ success: true, data: { ok: true } });
    expect(attempts).toBe(2);
    apiConfig.retryAttempts = originalAttempts;
    apiConfig.retryDelayMs = originalDelay;
  });

  it('rejects a versioned endpoint response that does not echo the negotiated API version', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      status: 200,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: jest.fn().mockResolvedValue({ ok: true }),
    });

    await expect(apiCaller('/migrations', 'GET', null, null, undefined, undefined, {
      requiresAuth: false, expectedStatus: 200, timeoutMs: 5000, retryPolicy: 'none', responseContentType: 'json', requireApiVersion: true,
    })).resolves.toMatchObject({ success: false, error: { code: 'UNSUPPORTED_API_VERSION' } });
  });

  it('does not accept a late transport response after global request invalidation', async () => {
    let complete!: (value: { status: number; headers: Record<string, string>; body: unknown }) => void;
    setApiTransport(() => new Promise((resolve) => { complete = resolve; }));

    const pending = apiCaller('/migrations', 'GET', null, null);
    abortAllApiRequests();
    complete({ status: 200, headers: { 'content-type': 'application/json' }, body: { executionId: 'late' } });

    await expect(pending).resolves.toMatchObject({ success: false, error: { code: 'ABORTED' } });
  });

  describe('successful requests', () => {
    it('returns normalized response for a successful GET request', async () => {
      const mockData = { id: '123', name: 'Test Migration' };
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({
          'content-type': 'application/json',
          'x-trace-id': 'trace-abc-123',
        }),
        json: jest.fn().mockResolvedValue(mockData),
      });

      const result = await apiCaller('/migrations', 'GET', null, null);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockData);
      expect(result.error).toBeNull();
      expect(result.status).toBe(200);
      expect(result.traceId).toBe('trace-abc-123');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://api.example.com/migrations',
        expect.objectContaining({ method: 'GET' }),
      );
    });

    it('sends JSON body for a successful POST request', async () => {
      const requestBody = { sourceReference: 'my-repo', branch: 'main' };
      const responseData = { executionId: 'exec-1' };

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 201,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue(responseData),
      });

      const result = await apiCaller(
        '/migrations',
        'POST',
        null,
        requestBody,
      );

      expect(result.success).toBe(true);
      expect(result.data).toEqual(responseData);
      expect(result.status).toBe(201);

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      const fetchOptions = fetchCall[1];
      expect(fetchOptions.body).toBe(JSON.stringify(requestBody));
      expect(fetchOptions.headers['Content-Type']).toBe('application/json');
    });
  });

  describe('error responses', () => {
    it('extracts traceId, code, and message from error response', async () => {
      const errorBody = {
        code: 'VALIDATION_ERROR',
        message: 'Source reference is required.',
        details: 'Field: sourceReference',
        traceId: 'trace-err-456',
      };

      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 422,
        headers: new Headers({
          'content-type': 'application/json',
          'x-trace-id': 'trace-err-456',
        }),
        json: jest.fn().mockResolvedValue(errorBody),
      });

      const result = await apiCaller('/migrations', 'POST', null, {});

      expect(result.success).toBe(false);
      expect(result.data).toBeNull();
      expect(result.error).not.toBeNull();
      expect(result.error!.code).toBe('VALIDATION_ERROR');
      expect(result.error!.message).toBe('The request could not be processed.');
      expect(result.error!.details).toEqual({ message: 'Field: sourceReference' });
      expect(result.error!.traceId).toBe('trace-err-456');
      expect(result.status).toBe(422);
    });

    it('provides default error messages for known status codes', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 404,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      const result = await apiCaller('/migrations/999', 'GET', null, null);

      expect(result.success).toBe(false);
      expect(result.error!.message).toBe(
        'The requested resource was not found.',
      );
      expect(result.error!.code).toBe('HTTP_404');
    });

    it('preserves structured field validation errors for form services', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 400,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({
          code: 'INVALID_MIGRATION_REQUEST',
          validationErrors: { 'source.reference': ['A source reference is required.'] },
        }),
      });

      const result = await apiCaller('/migrations', 'POST', null, {});

      expect(result.error?.validationErrors).toEqual({
        'source.reference': ['A source reference is required.'],
      });
    });
  });

  describe('network errors', () => {
    it('handles network errors gracefully', async () => {
      global.fetch = jest
        .fn()
        .mockRejectedValue(new TypeError('Failed to fetch'));

      const result = await apiCaller('/migrations', 'GET', null, null);

      expect(result.success).toBe(false);
      expect(result.error).not.toBeNull();
      expect(result.error!.code).toBe('NETWORK_ERROR');
      expect(result.error!.message).toContain('Network error');
      expect(result.status).toBe(0);
      expect(result.traceId).toBeNull();
    });
  });

  describe('timeout handling', () => {
    it('returns timeout error when request is aborted', async () => {
      const abortError = new DOMException('Aborted', 'AbortError');
      global.fetch = jest.fn().mockRejectedValue(abortError);

      const result = await apiCaller('/migrations', 'GET', null, null);

      expect(result.success).toBe(false);
      expect(result.error!.code).toBe('TIMEOUT');
      expect(result.error!.message).toContain('timed out');
      expect(result.status).toBe(0);
    });
  });

  it('returns ABORTED for a caller-cancelled request', async () => {
    const controller = new AbortController();
    controller.abort();
    global.fetch = jest.fn().mockRejectedValue(new DOMException('Aborted', 'AbortError'));

    const result = await apiCaller('/migrations', 'GET', null, null, undefined, controller.signal);

    expect(result.error!.code).toBe('ABORTED');
  });

  describe('auth token injection', () => {
    it('injects Authorization header when store has a token', async () => {
      setStoreRef({
        getState: () => ({
          auth: { token: 'my-secret-token', principalId: 'principal-1', roles: [], isAuthenticated: true },
        }),
      });

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      await apiCaller('/migrations', 'GET', null, null);

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      const headers = fetchCall[1].headers;
      expect(headers['Authorization']).toBe('Bearer my-secret-token');
    });

    it('does not inject Authorization header when store has no token', async () => {
      setStoreRef({
        getState: () => ({
          auth: { token: null, principalId: null, roles: [], isAuthenticated: false },
        }),
      });

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      await apiCaller('/migrations', 'GET', null, null);

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      const headers = fetchCall[1].headers;
      expect(headers['Authorization']).toBeUndefined();
    });
  });

  describe('correlation ID header propagation', () => {
    it('sets X-Correlation-ID header when correlationId is provided', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      await apiCaller(
        '/migrations',
        'GET',
        null,
        null,
        'corr-id-abc-123',
      );

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      const headers = fetchCall[1].headers;
      expect(headers['X-Correlation-ID']).toBe('corr-id-abc-123');
    });

    it('does not set X-Correlation-ID header when correlationId is not provided', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      await apiCaller('/migrations', 'GET', null, null);

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      const headers = fetchCall[1].headers;
      expect(headers['X-Correlation-ID']).toBeUndefined();
    });
  });

  describe('URL handling', () => {
    it('prepends baseUrl for relative paths', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      await apiCaller('/migrations', 'GET', null, null);

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      expect(fetchCall[0]).toBe('https://api.example.com/migrations');
    });

    it('uses absolute URL as-is', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      await apiCaller(
        'https://other-api.example.com/v2/data',
        'GET',
        null,
        null,
      );

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      expect(fetchCall[0]).toBe('https://other-api.example.com/v2/data');
    });
  });

  describe('custom headers', () => {
    it('merges caller-provided headers with defaults', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: jest.fn().mockResolvedValue({}),
      });

      await apiCaller(
        '/migrations',
        'GET',
        { 'X-Custom-Header': 'custom-value' },
        null,
      );

      const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
      const headers = fetchCall[1].headers;
      expect(headers['Accept']).toBe('application/json');
      expect(headers['X-Custom-Header']).toBe('custom-value');
    });
  });
});
