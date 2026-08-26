import type { ApiTransportRequest, ApiTransportResponse } from './apiCaller';

interface MockExecution {
  executionId: string;
  state: 'Submitted' | 'Analysing' | 'Completed' | 'Cancelled';
  createdAt: string;
  updatedAt: string;
  repositoryFingerprint: string;
}

const execution: MockExecution = {
  executionId: '11111111-1111-4111-8111-111111111111',
  state: 'Submitted',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  repositoryFingerprint: 'sha256:11111111',
};
let statusReads = 0;
let cancellationRequested = false;

/** Deterministic fault modes used by demo and integration tests. */
export type MockTransportScenario = 'success' | 'authorization' | 'validation' | 'conflict' | 'timeout' | 'malformedResponse';
let scenario: MockTransportScenario = 'success';

export const setMockTransportScenario = (next: MockTransportScenario): void => { scenario = next; };
export const resetMockTransportState = (): void => {
  scenario = 'success';
  statusReads = 0;
  cancellationRequested = false;
};

const json = (status: number, data: unknown): ApiTransportResponse => ({ status, headers: { 'content-type': 'application/json', 'x-trace-id': 'mock-trace-id', 'x-api-version': '2026-01' }, body: data });

export const mockTransport = async (request: ApiTransportRequest): Promise<ApiTransportResponse> => {
  const path = request.url.replace(/^mock:\/\/migrationtool/, '').split('?')[0];
  if (scenario === 'authorization') return json(403, { code: 'AUTHORIZATION_DENIED', message: 'Mock authorization denial.' });
  if (scenario === 'validation') return json(400, { code: 'VALIDATION_ERROR', validationErrors: { source: ['Mock validation failure.'] } });
  if (scenario === 'conflict') return json(409, { code: 'IDEMPOTENCY_KEY_REUSE_CONFLICT', message: 'Mock conflict.' });
  if (scenario === 'timeout') return json(408, { code: 'TIMEOUT', message: 'Mock timeout.' });
  if (scenario === 'malformedResponse') return json(200, { malformed: true });
  if (request.method === 'GET' && path === '/api/migration-config/submission-options') return json(200, { sourceProviders: [{ type: 'localUpload', label: 'Local System', enabled: true }], profiles: [{ id: 'mock-profile', name: 'Mock migration', description: 'Synthetic demonstration profile', version: '1', isDefault: true, settings: {} }], credentialReferences: [] });
  if (request.method === 'POST' && path === '/api/migration-config/governance-validation') return json(200, { entityId: 'mock-source', entityType: 'SourceProvider', scope: 'mock-tenant/mock-project', approved: true, authorized: true, profileIds: ['mock-profile'], providerTypes: ['localUpload'], version: '1', validUntilUtc: new Date(Date.now() + 3600000).toISOString(), rejectionCode: null });
  if (request.method === 'POST' && path === '/api/migration-sources/local-uploads') return json(201, { sourceReference: 'mock://source/uploaded-archive', expiresAtUtc: new Date(Date.now() + 3600000).toISOString() });
  if (request.method === 'POST' && path === '/api/migrations') { statusReads = 0; cancellationRequested = false; return json(201, { ...execution, state: 'Submitted', idempotencyKey: request.headers['Idempotency-Key'] ?? '', traceId: 'mock-trace-id' }); }
  if (request.method === 'GET' && /^\/api\/migrations\/[0-9a-f-]+$/.test(path)) { statusReads += 1; const state = cancellationRequested ? (statusReads > 1 ? 'Cancelled' : 'Analysing') : statusReads > 3 ? 'Completed' : statusReads > 1 ? 'Analysing' : 'Submitted'; return json(200, { ...execution, state, traceId: 'mock-trace-id', executionProfile: { profileId: 'mock-profile', version: '1' }, artifacts: [], evidence: { evidenceReference: '', integrityHash: null, manifestAvailable: false }, cancellation: { requested: cancellationRequested, requestedAt: cancellationRequested ? execution.updatedAt : null, requestStatus: cancellationRequested ? 'Accepted' : null }, capabilities: { canCancel: state !== 'Completed' && state !== 'Cancelled', canViewArtifacts: true, canViewEvidence: true } }); }
  if (request.method === 'POST' && /\/cancel$/.test(path)) { cancellationRequested = true; statusReads = 0; return json(202, { executionId: execution.executionId, state: 'Submitted', cancellationRequestedAt: new Date().toISOString(), traceId: 'mock-trace-id' }); }
  if (request.method === 'GET' && /\/artifacts$/.test(path)) return json(200, { executionId: execution.executionId, artifactManifestHash: 'sha256:11111111', artifacts: [{ artifactId: 'mock-report', artifactType: 'MigrationReport', name: 'Migration report', integrityHash: 'sha256:11111111', retrieval: { reference: 'migrationtool://artifact/mock-report' } }], traceId: 'mock-trace-id' });
  if (request.method === 'GET' && /\/evidence$/.test(path)) return json(200, { executionId: execution.executionId, terminalState: cancellationRequested ? 'Cancelled' : 'Completed', evidenceManifestId: 'mock-evidence', repositoryFingerprint: execution.repositoryFingerprint, executionProfile: { profileId: 'mock-profile', version: '1', integrityHash: 'sha256:11111111' }, integrity: { manifestHash: 'sha256:11111111', hashAlgorithm: 'SHA-256' }, evidenceItems: [{ evidenceType: 'Summary', description: 'Mock migration evidence', createdAtUtc: execution.createdAt, integrityHash: 'sha256:11111111', restrictedRetrievalReference: 'migrationtool://artifact/mock-evidence' }], traceId: 'mock-trace-id' });
  return json(404, { code: 'HTTP_404', message: 'The requested resource was not found.' });
};
