import { mockTransport, resetMockTransportState, setMockTransportScenario } from '../mockTransport';

const request = (path = '/api/migration-config/submission-options') => ({
  url: `mock://migrationtool${path}`,
  method: 'GET' as const,
  headers: {},
  signal: new AbortController().signal,
});

describe('mock transport scenarios', () => {
  afterEach(resetMockTransportState);

  it.each([
    ['authorization', 403],
    ['validation', 400],
    ['conflict', 409],
    ['timeout', 408],
  ] as const)('returns deterministic %s fault responses', async (scenario, status) => {
    setMockTransportScenario(scenario);
    await expect(mockTransport(request())).resolves.toMatchObject({ status, headers: expect.objectContaining({ 'x-api-version': '2026-01' }) });
  });

  it('can return malformed payloads and reset to the valid default flow', async () => {
    setMockTransportScenario('malformedResponse');
    await expect(mockTransport(request())).resolves.toMatchObject({ status: 200, body: { malformed: true } });
    resetMockTransportState();
    await expect(mockTransport(request())).resolves.toMatchObject({ status: 200, body: expect.objectContaining({ sourceProviders: expect.any(Array) }) });
  });
});
