import reducer, {
  createMigrationRequest,
  createMigrationSuccess,
  createMigrationFailure,
  clearMigrationState,
  clearMigrationError,
  MigrationState,
  MigrationData,
  MigrationErrorInfo,
} from '../migrationSlice';

const mockMigrationData: MigrationData = {
  executionId: 'exec-001',
  state: 'Submitted',
  repositoryFingerprint: 'sha256:abc123def456',
  idempotencyKey: 'idem-key-001',
  traceId: 'trace-001',
};

const mockErrorInfo: MigrationErrorInfo = {
  message: 'Something went wrong',
  code: 'INVALID_MIGRATION_REQUEST',
  fieldErrors: null,
  traceId: 'trace-err-001',
};

const mockFieldErrorInfo: MigrationErrorInfo = {
  message: 'The migration request is invalid.',
  code: 'INVALID_MIGRATION_REQUEST',
  fieldErrors: {
    'source.reference': ['Source reference is required.'],
    'executionProfileId': ['Invalid profile identifier.'],
  },
  traceId: 'trace-err-002',
};

describe('migrationSlice', () => {
  it('has correct initial state', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      data: null,
      loading: false,
      error: null,
      idempotencyKey: null,
      correlationId: null,
      submitting: false,
      requestId: null,
      status: 'idle',
      updatedAt: null,
    });
  });

  it('sets loading, submitting, idempotencyKey, and correlationId on createMigrationRequest', () => {
    const prevState: MigrationState = {
      data: null,
      loading: false,
      error: mockErrorInfo,
      idempotencyKey: null,
      correlationId: null,
      submitting: false,
      requestId: null,
    };
    const state = reducer(
      prevState,
      createMigrationRequest({
        idempotencyKey: 'new-idem-key',
        correlationId: 'new-corr-id',
      }),
    );
    expect(state.loading).toBe(true);
    expect(state.submitting).toBe(true);
    expect(state.status).toBe('loading');
    expect(state.error).toBeNull();
    expect(state.idempotencyKey).toBe('new-idem-key');
    expect(state.correlationId).toBe('new-corr-id');
  });

  it('sets data and clears loading/submitting on createMigrationSuccess', () => {
    const prevState: MigrationState = {
      data: null,
      loading: true,
      error: null,
      idempotencyKey: 'idem-key-001',
      correlationId: 'corr-001',
      submitting: true,
    };
    const state = reducer(prevState, createMigrationSuccess(mockMigrationData));
    expect(state.data).toEqual(mockMigrationData);
    expect(state.loading).toBe(false);
    expect(state.submitting).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets error info and clears loading/submitting on createMigrationFailure', () => {
    const prevState: MigrationState = {
      data: null,
      loading: true,
      error: null,
      idempotencyKey: 'idem-key-001',
      correlationId: 'corr-001',
      submitting: true,
    };
    const state = reducer(prevState, createMigrationFailure(mockErrorInfo));
    expect(state.loading).toBe(false);
    expect(state.submitting).toBe(false);
    expect(state.error).toEqual(mockErrorInfo);
  });

  it('preserves field errors from API 400 responses', () => {
    const prevState: MigrationState = {
      data: null,
      loading: true,
      error: null,
      idempotencyKey: 'idem-key-001',
      correlationId: 'corr-001',
      submitting: true,
    };
    const state = reducer(prevState, createMigrationFailure(mockFieldErrorInfo));
    expect(state.error?.fieldErrors).toEqual({
      'source.reference': ['Source reference is required.'],
      'executionProfileId': ['Invalid profile identifier.'],
    });
    expect(state.error?.code).toBe('INVALID_MIGRATION_REQUEST');
  });

  it('does not clear existing data on failure', () => {
    const prevState: MigrationState = {
      data: mockMigrationData,
      loading: true,
      error: null,
      idempotencyKey: 'idem-key-001',
      correlationId: 'corr-001',
      submitting: true,
    };
    const state = reducer(prevState, createMigrationFailure(mockErrorInfo));
    expect(state.data).toEqual(mockMigrationData);
  });

  it('clears only the error on clearMigrationError', () => {
    const prevState: MigrationState = {
      data: null,
      loading: false,
      error: mockErrorInfo,
      idempotencyKey: 'idem-key-001',
      correlationId: 'corr-001',
      submitting: false,
    };
    const state = reducer(prevState, clearMigrationError());
    expect(state.error).toBeNull();
    expect(state.idempotencyKey).toBe('idem-key-001');
  });

  it('resets to initial state on clearMigrationState', () => {
    const prevState: MigrationState = {
      data: mockMigrationData,
      loading: false,
      error: mockErrorInfo,
      idempotencyKey: 'idem-key-001',
      correlationId: 'corr-001',
      submitting: false,
    };
    const state = reducer(prevState, clearMigrationState());
    expect(state).toEqual({
      data: null,
      loading: false,
      error: null,
      idempotencyKey: null,
      correlationId: null,
      submitting: false,
      requestId: null,
      status: 'idle',
      updatedAt: null,
    });
  });
});
