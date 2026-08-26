// TR: LLD-SCR004
// Unit tests for evidenceSlice — updated for Api005EvidenceManifest and EvidenceErrorInfo

import reducer, {
  fetchEvidenceRequest,
  fetchEvidenceSuccess,
  fetchEvidenceFailure,
  clearEvidenceState,
  EvidenceState,
  EvidenceErrorInfo,
} from '../evidenceSlice';
import type { Api005EvidenceManifest } from '../../types';

const mockEvidenceManifest: Api005EvidenceManifest = {
  executionId: 'exec-001',
  terminalState: 'Completed',
  evidenceManifestId: 'manifest-001',
  repositoryFingerprint: 'fp-abc123',
  executionProfile: {
    profileId: 'profile-001',
    version: '1.0.0',
    integrityHash: 'sha256:profilehash',
  },
  integrity: {
    manifestHash: 'sha256:manifesthash',
    hashAlgorithm: 'SHA-256',
  },
  evidenceItems: [
    {
      evidenceType: 'BuildValidation',
      description: 'MSBuild output for the migration build',
      integrityHash: 'sha256:itemhash001',
      createdAtUtc: '2025-06-15T12:30:00Z',
      restrictedRetrievalReference: 'ref-ev-001',
    },
  ],
  traceId: 'trace-001',
};

const mockErrorInfo: EvidenceErrorInfo = {
  message: 'Evidence retrieval failed',
  code: 'HTTP_500',
  traceId: 'trace-err-500',
  status: 500,
};

describe('evidenceSlice', () => {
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

  it('sets loading on fetchEvidenceRequest', () => {
    const state = reducer(undefined, fetchEvidenceRequest());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
    expect(state.status).toBe('loading');
  });

  it('clears previous error on fetchEvidenceRequest', () => {
    const prevState: EvidenceState = {
      data: null,
      loading: false,
      error: mockErrorInfo,
    };
    const state = reducer(prevState, fetchEvidenceRequest());
    expect(state.error).toBeNull();
  });

  it('sets data on fetchEvidenceSuccess', () => {
    const prevState: EvidenceState = {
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
      fetchEvidenceSuccess(mockEvidenceManifest),
    );
    expect(state.data).toEqual(mockEvidenceManifest);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets error on fetchEvidenceFailure', () => {
    const prevState: EvidenceState = {
      data: null,
      loading: true,
      error: null,
    };
    const state = reducer(
      prevState,
      fetchEvidenceFailure(mockErrorInfo),
    );
    expect(state.loading).toBe(false);
    expect(state.error).toEqual(mockErrorInfo);
  });

  it('resets to initial state on clearEvidenceState', () => {
    const prevState: EvidenceState = {
      data: mockEvidenceManifest,
      loading: false,
      error: mockErrorInfo,
    };
    const state = reducer(prevState, clearEvidenceState());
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
