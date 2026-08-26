import reducer, {
  fetchOptionsRequest,
  fetchOptionsSuccess,
  fetchOptionsFailure,
  SubmissionOptionsState,
} from '../submissionOptionsSlice';
import type { SubmissionOptions } from '../../types';

const mockOptions: SubmissionOptions = {
  sourceProviders: [
    { type: 'localUpload', label: 'Local Upload', enabled: true },
    { type: 'github', label: 'GitHub Repository', enabled: true },
    { type: 'gitBundle', label: 'Git Bundle', enabled: true },
    { type: 'registeredProvider', label: 'Registered Provider', enabled: false },
  ],
  profiles: [
    {
      id: 'profile-1',
      name: 'Default',
      description: 'Default migration profile',
      version: '1.0.0',
      isDefault: true,
      settings: {},
    },
    {
      id: 'profile-2',
      name: 'Aggressive',
      description: 'Aggressive migration with all transformations',
      version: '2.0.0',
      isDefault: false,
      settings: { aggressive: true },
    },
  ],
  credentialReferences: [
    {
      id: 'conn-1',
      name: 'GitHub Production',
      provider: 'GitHub',
      isDefault: true,
    },
  ],
};

describe('submissionOptionsSlice', () => {
  it('has correct initial state', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      data: null,
      loading: false,
      error: null,
      requestId: null,
      status: 'idle',
      updatedAt: null,
    });
  });

  it('sets loading on fetchOptionsRequest', () => {
    const state = reducer(undefined, fetchOptionsRequest());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
    expect(state.status).toBe('loading');
  });

  it('clears previous error on fetchOptionsRequest', () => {
    const prevState: SubmissionOptionsState = {
      data: null,
      loading: false,
      error: 'old error',
    };
    const state = reducer(prevState, fetchOptionsRequest());
    expect(state.error).toBeNull();
  });

  it('sets data on fetchOptionsSuccess', () => {
    const prevState: SubmissionOptionsState = {
      data: null,
      loading: true,
      error: null,
    };
    const state = reducer(prevState, fetchOptionsSuccess(mockOptions));
    expect(state.data).toEqual(mockOptions);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets error on fetchOptionsFailure', () => {
    const prevState: SubmissionOptionsState = {
      data: null,
      loading: true,
      error: null,
    };
    const state = reducer(
      prevState,
      fetchOptionsFailure('Options load failed'),
    );
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Options load failed');
  });

  it('preserves existing data when a new request starts', () => {
    const prevState: SubmissionOptionsState = {
      data: mockOptions,
      loading: false,
      error: null,
    };
    const state = reducer(prevState, fetchOptionsRequest());
    expect(state.data).toEqual(mockOptions);
    expect(state.loading).toBe(true);
  });
});
