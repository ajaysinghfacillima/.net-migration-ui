import type { AppDispatch } from '@/app/store';
import {
  createMigrationApi,
  cancelExecutionApi,
  getArtifactsApi,
  getEvidenceApi,
  getExecutionStatusApi,
  getSubmissionOptionsApi,
} from '../../api/migrationApi';
import { cancelExecution } from '../cancellationService';
import { createMigration } from '../migrationService';
import { fetchExecutionStatus } from '../executionStatusService';
import { fetchArtifacts, isRetryableArtifactError } from '../artifactService';
import { fetchEvidence, isRetryableEvidenceError } from '../evidenceService';
import { fetchSubmissionOptions } from '../submissionOptionsService';

const executionId = '7f05c1cc-5e6e-4d0f-8f75-4b7c7929bb2d';

jest.mock('../../api/migrationApi', () => ({
  createMigrationApi: jest.fn(),
  cancelExecutionApi: jest.fn(),
  getArtifactsApi: jest.fn(),
  getEvidenceApi: jest.fn(),
  getExecutionStatusApi: jest.fn(),
  getSubmissionOptionsApi: jest.fn(),
}));
jest.mock('uuid', () => ({ v4: jest.fn(() => '11111111-1111-4111-8111-111111111111') }));

const mockGetState = jest.fn(() => ({ auth: { scope: { tenantId: 'tenant-a', projectId: 'project-a' } } }));
jest.mock('@/app/store', () => ({ store: { getState: () => mockGetState() } }));

const mockCancelExecutionApi = cancelExecutionApi as jest.MockedFunction<typeof cancelExecutionApi>;
const mockCreateMigrationApi = createMigrationApi as jest.MockedFunction<typeof createMigrationApi>;
const mockGetArtifactsApi = getArtifactsApi as jest.MockedFunction<typeof getArtifactsApi>;
const mockGetEvidenceApi = getEvidenceApi as jest.MockedFunction<typeof getEvidenceApi>;
const mockGetExecutionStatusApi = getExecutionStatusApi as jest.MockedFunction<typeof getExecutionStatusApi>;
const mockGetSubmissionOptionsApi = getSubmissionOptionsApi as jest.MockedFunction<typeof getSubmissionOptionsApi>;

const dispatch = () => jest.fn() as unknown as AppDispatch;
const action = (mock: jest.Mock, type: string) => mock.mock.calls.map(([value]) => value).find((value) => value.type === type);
const execution = {
  executionId,
  state: 'Analysing' as const,
  repositoryFingerprint: 'sha256:12345678',
  inputCommit: null,
  executionProfile: { profileId: 'profile-1', version: '1' },
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:01:00.000Z',
  terminalReason: null,
  artifacts: [],
  evidence: { evidenceReference: '', integrityHash: null, manifestAvailable: false },
  traceId: 'trace-1',
};
const artifactManifest = {
  executionId,
  artifactManifestHash: 'sha256:12345678',
  artifacts: [{ artifactId: 'report', artifactType: 'MigrationReport' as const, name: 'Report', integrityHash: 'sha256:12345678', retrieval: { reference: 'migrationtool://artifact/report' } }],
  traceId: 'trace-1',
};
const evidenceManifest = {
  executionId,
  terminalState: 'Completed' as const,
  evidenceManifestId: 'evidence-1',
  repositoryFingerprint: 'sha256:12345678',
  executionProfile: { profileId: 'profile-1', version: '1', integrityHash: 'sha256:12345678' },
  integrity: { manifestHash: 'sha256:12345678', hashAlgorithm: 'SHA-256' },
  evidenceItems: [{ evidenceType: 'Summary', description: 'Safe summary', integrityHash: 'sha256:12345678', createdAtUtc: '2026-01-01T00:00:00.000Z', restrictedRetrievalReference: 'migrationtool://artifact/evidence-1' }],
  traceId: 'trace-1',
};
const createRequest = { source: { type: 'github' as const, reference: 'org/repository' }, executionProfileId: 'profile-1', executionProfileVersion: '1' };
const createdMigration = { executionId, state: 'Submitted' as const, repositoryFingerprint: 'sha256:12345678', idempotencyKey: 'idempotency-1', traceId: 'trace-1' };

describe('workflow services', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetState.mockReturnValue({ auth: { scope: { tenantId: 'tenant-a', projectId: 'project-a' } } });
  });

  it('accepts only an API_002 execution for the requested execution and active scope', async () => {
    mockGetExecutionStatusApi.mockResolvedValue({ success: true, data: execution, error: null, status: 200, traceId: 'trace-1' } as never);
    const target = dispatch();

    await fetchExecutionStatus(target, executionId, 'correlation-id');

    expect(mockGetExecutionStatusApi).toHaveBeenCalledWith(executionId, 'correlation-id', true, true, undefined);
    expect(action(target as unknown as jest.Mock, 'executionStatus/fetchExecutionStatusSuccess').payload.data).toEqual(execution);
  });

  it('rejects API_002 data from another project without exposing it to state', async () => {
    mockGetExecutionStatusApi.mockResolvedValue({ success: true, data: { ...execution, scope: { tenantId: 'other', projectId: 'project-a' } }, error: null, status: 200, traceId: 'trace-1' } as never);
    const target = dispatch();

    await fetchExecutionStatus(target, executionId, 'correlation-id');

    const failure = action(target as unknown as jest.Mock, 'executionStatus/fetchExecutionStatusFailure');
    expect(failure.payload.error).toMatchObject({ code: 'SCOPE_MISMATCH', message: 'The execution is not available in the active project.' });
    expect(action(target as unknown as jest.Mock, 'executionStatus/fetchExecutionStatusSuccess')).toBeUndefined();
  });

  it('does not turn an aborted API_002 request into a visible failure', async () => {
    mockGetExecutionStatusApi.mockResolvedValue({ success: false, data: null, error: { code: 'ABORTED' }, status: 0, traceId: null } as never);
    const target = dispatch();

    await fetchExecutionStatus(target, executionId, 'correlation-id');

    expect(action(target as unknown as jest.Mock, 'executionStatus/fetchExecutionStatusCancelled')).toBeDefined();
    expect(action(target as unknown as jest.Mock, 'executionStatus/fetchExecutionStatusFailure')).toBeUndefined();
  });

  it('blocks invalid cancellation reasons before calling API_003', async () => {
    const target = dispatch();

    await expect(cancelExecution(target, executionId, '   ', 'correlation-id')).resolves.toBe(false);

    expect(mockCancelExecutionApi).not.toHaveBeenCalled();
    expect(action(target as unknown as jest.Mock, 'cancellation/cancelExecutionFailure').payload.error).toMatchObject({ code: 'INVALID_CANCELLATION_REASON', status: 400 });
  });

  it('dispatches API_001 success only for a valid execution response', async () => {
    mockCreateMigrationApi.mockResolvedValue({ success: true, data: createdMigration, error: null, status: 201, traceId: 'trace-1' } as never);
    const target = dispatch();

    await createMigration(target, createRequest, 'idempotency-1', 'correlation-id');

    expect(mockCreateMigrationApi).toHaveBeenCalledWith(createRequest, 'idempotency-1', 'correlation-id', undefined);
    expect(action(target as unknown as jest.Mock, 'migration/createMigrationSuccess').payload.data).toEqual(createdMigration);
  });

  it('rejects malformed API_001 responses and exposes only the safe mapped message', async () => {
    mockCreateMigrationApi.mockResolvedValue({ success: true, data: { executionId: 'not-a-uuid' }, error: null, status: 201, traceId: 'trace-1' } as never);
    const target = dispatch();

    await createMigration(target, createRequest, 'idempotency-1', 'correlation-id');

    expect(action(target as unknown as jest.Mock, 'migration/createMigrationFailure').payload.error).toMatchObject({ code: 'INVALID_RESPONSE', message: 'The migration response was invalid.' });
  });

  it('does not record a failure for an aborted API_001 request', async () => {
    mockCreateMigrationApi.mockResolvedValue({ success: false, data: null, error: { code: 'ABORTED', message: 'The request was cancelled.' }, status: 0, traceId: null } as never);
    const target = dispatch();

    await createMigration(target, createRequest, 'idempotency-1', 'correlation-id');

    expect(action(target as unknown as jest.Mock, 'migration/createMigrationCancelled')).toBeDefined();
    expect(action(target as unknown as jest.Mock, 'migration/createMigrationFailure')).toBeUndefined();
  });

  it('accepts only an API_003 response for the requested execution', async () => {
    mockCancelExecutionApi.mockResolvedValue({ success: true, data: { executionId: '6c0f2fc8-4960-45e9-9378-2605c9a482cf', state: 'Analysing', cancellationRequestedAt: '2026-01-01T00:00:00.000Z', traceId: 'trace-1' }, error: null, status: 202, traceId: 'trace-1' } as never);
    const target = dispatch();

    await expect(cancelExecution(target, executionId, 'Stop this migration', 'correlation-id')).resolves.toBe(false);

    expect(action(target as unknown as jest.Mock, 'cancellation/cancelExecutionSuccess')).toBeUndefined();
    expect(action(target as unknown as jest.Mock, 'cancellation/cancelExecutionFailure').payload.error).toMatchObject({ status: 202 });
  });

  it('stores only a valid, same-execution API_004 manifest and classifies retryability safely', async () => {
    mockGetArtifactsApi.mockResolvedValue({ success: true, data: artifactManifest, error: null, status: 200, traceId: 'trace-1' } as never);
    const target = dispatch();

    await fetchArtifacts(target, executionId, 'correlation-id');

    expect(action(target as unknown as jest.Mock, 'artifact/fetchArtifactsSuccess').payload.data).toEqual(artifactManifest);
    expect(isRetryableArtifactError(401)).toBe(false);
    expect(isRetryableArtifactError(404)).toBe(false);
    expect(isRetryableArtifactError(500)).toBe(true);
  });

  it('rejects an API_004 manifest from another project and preserves a controlled error', async () => {
    mockGetArtifactsApi.mockResolvedValue({ success: true, data: { ...artifactManifest, scope: { tenantId: 'other', projectId: 'project-a' } }, error: null, status: 200, traceId: 'trace-1' } as never);
    const target = dispatch();

    await fetchArtifacts(target, executionId, 'correlation-id');

    expect(action(target as unknown as jest.Mock, 'artifact/fetchArtifactsFailure').payload.error).toMatchObject({ code: 'SCOPE_MISMATCH', message: 'The artifact manifest is not available in the active project.' });
  });

  it('rejects an API_005 manifest for a different execution and does not store its evidence', async () => {
    mockGetEvidenceApi.mockResolvedValue({ success: true, data: { ...evidenceManifest, executionId: '6c0f2fc8-4960-45e9-9378-2605c9a482cf' }, error: null, status: 200, traceId: 'trace-1' } as never);
    const target = dispatch();

    await fetchEvidence(target, executionId, 'correlation-id');

    expect(action(target as unknown as jest.Mock, 'evidence/fetchEvidenceSuccess')).toBeUndefined();
    expect(action(target as unknown as jest.Mock, 'evidence/fetchEvidenceFailure').payload.error.message).toBe('The evidence manifest belongs to a different execution.');
  });

  it('stores valid API_005 evidence and treats access and conflict failures as non-retryable', async () => {
    mockGetEvidenceApi.mockResolvedValue({ success: true, data: evidenceManifest, error: null, status: 200, traceId: 'trace-1' } as never);
    const target = dispatch();

    await fetchEvidence(target, executionId, 'correlation-id');

    expect(action(target as unknown as jest.Mock, 'evidence/fetchEvidenceSuccess').payload.data).toEqual(evidenceManifest);
    expect(isRetryableEvidenceError(403)).toBe(false);
    expect(isRetryableEvidenceError(409)).toBe(false);
    expect(isRetryableEvidenceError(503)).toBe(true);
  });

  it('accepts valid API_007 options but reports malformed data as a controlled failure', async () => {
    mockGetSubmissionOptionsApi.mockResolvedValue({ success: true, data: { sourceProviders: [{ type: 'github', label: 'GitHub', enabled: true }], profiles: [{ id: 'profile-1', name: 'Profile', description: 'Safe', version: '1', isDefault: true, settings: {} }], credentialReferences: [] }, error: null, status: 200, traceId: 'trace-1' } as never);
    const target = dispatch();

    await fetchSubmissionOptions(target, 'correlation-id');
    expect(action(target as unknown as jest.Mock, 'submissionOptions/fetchOptionsSuccess')).toBeDefined();

    mockGetSubmissionOptionsApi.mockResolvedValue({ success: true, data: { sourceProviders: null }, error: null, status: 200, traceId: 'trace-1' } as never);
    const malformedTarget = dispatch();
    await fetchSubmissionOptions(malformedTarget, 'correlation-id');
    expect(action(malformedTarget as unknown as jest.Mock, 'submissionOptions/fetchOptionsFailure').payload.error).toBe('The submission options response is invalid.');
  });
});
