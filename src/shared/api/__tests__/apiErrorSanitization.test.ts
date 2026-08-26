import { apiCaller, setApiTransport, type ApiTransportResponse } from '../apiCaller';

describe('API structured error sanitization', () => {
  afterEach(() => setApiTransport(null));

  it('sanitizes nested sensitive details before returning them', async () => {
    const response: ApiTransportResponse = {
      status: 400,
      headers: { 'content-type': 'application/json', 'x-api-version': '2026-01' },
      body: { code: 'VALIDATION_ERROR', details: { diagnostic: 'Bearer secret-token-value' } },
    };
    setApiTransport(async () => response);
    const result = await apiCaller('/api/test', 'GET', null, null, 'correlation', undefined, { requiresAuth: false, expectedStatus: 200, timeoutMs: 1000, retryPolicy: 'none', responseContentType: 'json', requireApiVersion: true });
    expect(JSON.stringify(result.error?.details)).not.toContain('secret-token-value');
  });
});
