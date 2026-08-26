import {
  cancelExecutionApi,
  createMigrationApi,
  getArtifactsApi,
  getEvidenceApi,
  getExecutionStatusApi,
} from '../migrationApi';
import { apiCaller } from '@/shared/api/apiCaller';

jest.mock('@/shared/api/apiCaller', () => ({ apiCaller: jest.fn() }));

const mockApiCaller = apiCaller as jest.MockedFunction<typeof apiCaller>;
const executionId = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';

describe('migration API endpoint contracts', () => {
  beforeEach(() => mockApiCaller.mockResolvedValue({ success: true, data: null, error: null, status: 200, traceId: null }));

  it('uses the authoritative API_001 endpoint', () => {
    createMigrationApi({} as never, 'idempotency-key', 'correlation-id');
    expect(mockApiCaller).toHaveBeenCalledWith('/api/migrations', 'POST', expect.any(Object), expect.any(Object), 'correlation-id', undefined, expect.objectContaining({ expectedStatus: 201, retryPolicy: 'idempotent', requiresAuth: true }));
  });

  it('uses the authoritative API_002 endpoint', () => {
    getExecutionStatusApi(executionId, 'correlation-id');
    expect(mockApiCaller).toHaveBeenCalledWith(`/api/migrations/${executionId}?includePhaseDetails=true&includeFindings=true`, 'GET', expect.any(Object), null, 'correlation-id', undefined, expect.objectContaining({ expectedStatus: 200, retryPolicy: 'readOnly', requiresAuth: true }));
  });

  it('serializes false execution query flags explicitly', () => {
    getExecutionStatusApi(executionId, 'correlation-id', false, false);
    expect(mockApiCaller).toHaveBeenCalledWith(`/api/migrations/${executionId}?includePhaseDetails=false&includeFindings=false`, 'GET', expect.any(Object), null, 'correlation-id', undefined, expect.objectContaining({ expectedStatus: 200 }));
  });

  it('uses the authoritative API_003 endpoint', () => {
    cancelExecutionApi(executionId, 'Approved cancellation reason', 'correlation-id');
    expect(mockApiCaller).toHaveBeenCalledWith(`/api/migrations/${executionId}/cancel`, 'POST', expect.any(Object), { reason: 'Approved cancellation reason' }, 'correlation-id', undefined, expect.objectContaining({ expectedStatus: 202, retryPolicy: 'none', requiresAuth: true }));
  });

  it('uses the authoritative API_004 endpoint', () => {
    getArtifactsApi(executionId, 'correlation-id');
    expect(mockApiCaller).toHaveBeenCalledWith(`/api/migrations/${executionId}/artifacts`, 'GET', expect.any(Object), null, 'correlation-id', undefined, expect.objectContaining({ expectedStatus: 200, retryPolicy: 'readOnly', requiresAuth: true }));
  });

  it('uses the authoritative API_005 endpoint', () => {
    getEvidenceApi(executionId, 'correlation-id');
    expect(mockApiCaller).toHaveBeenCalledWith(`/api/migrations/${executionId}/evidence`, 'GET', expect.any(Object), null, 'correlation-id', undefined, expect.objectContaining({ expectedStatus: 200, retryPolicy: 'readOnly', requiresAuth: true }));
  });
});
