import reducer, {
  fetchExecutionStatusRequest,
  fetchExecutionStatusSuccess,
  fetchExecutionStatusFailure,
  clearExecutionStatus,
  ExecutionStatusState,
  ExecutionStatusError,
} from '../executionStatusSlice';
import type { MigrationExecution } from '../../types';

// TR: LLD-SCR002-TEST
const mockExecution: MigrationExecution = {
  executionId: 'exec-001',
  state: 'Analysing',
  repositoryFingerprint: 'sha256:abc123',
  inputCommit: 'def456',
  executionProfile: {
    profileId: 'profile-1',
    version: '1.0.0',
  },
  createdAt: '2025-06-15T10:00:00Z',
  updatedAt: '2025-06-15T10:30:00Z',
  terminalReason: null,
  cancellation: {
    requested: false,
    requestedAt: null,
    requestStatus: null,
  },
  phaseResults: [
    {
      phase: 'Submission',
      status: 'Succeeded',
      attempt: 1,
      startedAt: '2025-06-15T10:00:00Z',
      completedAt: '2025-06-15T10:01:00Z',
      checkpointReference: null,
      summary: 'Submission completed',
      findingCount: 0,
    },
  ],
  findings: [],
  artifacts: [],
  evidence: {
    evidenceReference: 'evidence-ref-001',
    integrityHash: null,
    manifestAvailable: false,
  },
  traceId: 'trace-001',
};

const mockError: ExecutionStatusError = {
  message: 'Fetch failed',
  code: 'HTTP_500',
  traceId: 'trace-err-001',
};

describe('executionStatusSlice', () => {
  it('has correct initial state', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      data: null,
      loading: false,
      error: null,
      requestId: null,
      executionId: null,
      status: 'idle',
      updatedAt: null,
    });
  });

  it('sets loading on fetchExecutionStatusRequest', () => {
    const state = reducer(undefined, fetchExecutionStatusRequest());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
    expect(state.status).toBe('loading');
  });

  it('clears previous error on fetchExecutionStatusRequest', () => {
    const prevState: ExecutionStatusState = {
      data: null,
      loading: false,
      error: mockError,
    };
    const state = reducer(prevState, fetchExecutionStatusRequest());
    expect(state.error).toBeNull();
  });

  it('sets data on fetchExecutionStatusSuccess', () => {
    const prevState: ExecutionStatusState = {
      data: null,
      loading: true,
      error: null,
      requestId: null,
      executionId: null,
      status: 'idle',
      updatedAt: null,
    };
    const state = reducer(
      prevState,
      fetchExecutionStatusSuccess(mockExecution),
    );
    expect(state.data).toEqual(mockExecution);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets structured error on fetchExecutionStatusFailure', () => {
    const prevState: ExecutionStatusState = {
      data: null,
      loading: true,
      error: null,
    };
    const state = reducer(
      prevState,
      fetchExecutionStatusFailure(mockError),
    );
    expect(state.loading).toBe(false);
    expect(state.error).toEqual(mockError);
    expect(state.error?.message).toBe('Fetch failed');
    expect(state.error?.code).toBe('HTTP_500');
    expect(state.error?.traceId).toBe('trace-err-001');
  });

  it('preserves data on failure if data was previously loaded', () => {
    const prevState: ExecutionStatusState = {
      data: mockExecution,
      loading: true,
      error: null,
    };
    const state = reducer(
      prevState,
      fetchExecutionStatusFailure(mockError),
    );
    expect(state.data).toEqual(mockExecution);
    expect(state.error).toEqual(mockError);
  });

  it('resets to initial state on clearExecutionStatus', () => {
    const prevState: ExecutionStatusState = {
      data: mockExecution,
      loading: false,
      error: mockError,
    };
    const state = reducer(prevState, clearExecutionStatus());
    expect(state).toEqual({
      data: null,
      loading: false,
      error: null,
      requestId: null,
      executionId: null,
      status: 'idle',
      updatedAt: null,
    });
  });

  it('handles error with null code and traceId', () => {
    const errorNoTrace: ExecutionStatusError = {
      message: 'Network error',
      code: null,
      traceId: null,
    };
    const state = reducer(
      { data: null, loading: true, error: null },
      fetchExecutionStatusFailure(errorNoTrace),
    );
    expect(state.error?.code).toBeNull();
    expect(state.error?.traceId).toBeNull();
  });
});
