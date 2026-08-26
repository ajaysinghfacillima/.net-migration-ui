import reducer, {
  cancelExecutionRequest,
  cancelExecutionSuccess,
  cancelExecutionFailure,
  clearCancellationState,
  cancelExecutionCancelled,
  CancellationState,
  CancellationData,
} from '../cancellationSlice';

const mockCancellationData: CancellationData = {
  executionId: 'exec-001',
  state: 'Cancelled',
  cancellationRequestedAt: '2025-06-15T11:00:00Z',
  traceId: 'trace-cancel-001',
};

describe('cancellationSlice', () => {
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

  it('sets loading on cancelExecutionRequest', () => {
    const state = reducer(undefined, cancelExecutionRequest());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
    expect(state.status).toBe('loading');
  });

  it('marks the active cancellation as cancelled without recording a failure', () => {
    const pending = reducer(undefined, cancelExecutionRequest('request-1', '11111111-1111-4111-8111-111111111111'));
    const state = reducer(pending, cancelExecutionCancelled('request-1'));
    expect(state.loading).toBe(false);
    expect(state.status).toBe('cancelled');
    expect(state.error).toBeNull();
  });

  it('clears previous error on cancelExecutionRequest', () => {
    const prevState: CancellationState = {
      data: null,
      loading: false,
      error: 'previous error',
    };
    const state = reducer(prevState, cancelExecutionRequest());
    expect(state.error).toBeNull();
    expect(state.loading).toBe(true);
  });

  it('sets data on cancelExecutionSuccess', () => {
    const prevState: CancellationState = {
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
      cancelExecutionSuccess(mockCancellationData),
    );
    expect(state.data).toEqual(mockCancellationData);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets error on cancelExecutionFailure', () => {
    const prevState: CancellationState = {
      data: null,
      loading: true,
      error: null,
    };
    const state = reducer(
      prevState,
      cancelExecutionFailure('Cancellation denied'),
    );
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Cancellation denied');
  });

  it('resets to initial state on clearCancellationState', () => {
    const prevState: CancellationState = {
      data: mockCancellationData,
      loading: false,
      error: 'leftover error',
    };
    const state = reducer(prevState, clearCancellationState());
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
});
