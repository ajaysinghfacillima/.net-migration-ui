// TR: LLD-0004
// Unit tests for artifactSlice — API_004 artifact manifest state

import reducer, {
  fetchArtifactsRequest,
  fetchArtifactsSuccess,
  fetchArtifactsFailure,
  clearArtifactState,
  ArtifactState,
} from '../artifactSlice';
import type { ArtifactErrorInfo } from '../artifactSlice';
import type { Api004ArtifactManifest } from '../../types';

const mockManifest: Api004ArtifactManifest = {
  executionId: 'exec-001',
  artifactManifestHash: 'sha256:manifest-hash-abc123',
  artifacts: [
    {
      artifactId: 'art-1',
      artifactType: 'MigrationReport',
      name: 'migration-report.pdf',
      contentType: 'application/pdf',
      sizeBytes: 102400,
      integrityHash: 'sha256:abc123',
      createdAtUtc: '2025-06-15T12:00:00Z',
      retrieval: { reference: 'ref-art-1' },
    },
  ],
  traceId: 'trace-001',
};

const mockError: ArtifactErrorInfo = {
  message: 'Failed to fetch artifacts.',
  code: 'HTTP_500',
  traceId: 'trace-err-001',
  status: 500,
};

describe('artifactSlice', () => {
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

  it('sets loading on fetchArtifactsRequest', () => {
    const state = reducer(undefined, fetchArtifactsRequest());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
    expect(state.status).toBe('loading');
  });

  it('uses refreshing while retaining a prior manifest, then reports an empty result', () => {
    const refreshing = reducer({ data: mockManifest, loading: false, error: null, requestId: null }, fetchArtifactsRequest('request-2'));
    expect(refreshing.status).toBe('refreshing');
    expect(refreshing.data).toEqual(mockManifest);

    const empty = reducer(refreshing, fetchArtifactsSuccess({ requestId: 'request-2', data: { ...mockManifest, artifacts: [] } }));
    expect(empty.status).toBe('empty');
    expect(empty.loading).toBe(false);
    expect(empty.updatedAt).toEqual(expect.any(Number));
  });

  it('clears previous error on fetchArtifactsRequest', () => {
    const prevState: ArtifactState = {
      data: null,
      loading: false,
      error: mockError,
    };
    const state = reducer(prevState, fetchArtifactsRequest());
    expect(state.error).toBeNull();
  });

  it('sets data on fetchArtifactsSuccess', () => {
    const prevState: ArtifactState = {
      data: null,
      loading: true,
      error: null,
      requestId: null,
      executionId: null,
      status: 'idle',
      updatedAt: null,
    };
    const state = reducer(prevState, fetchArtifactsSuccess(mockManifest));
    expect(state.data).toEqual(mockManifest);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('sets error on fetchArtifactsFailure', () => {
    const prevState: ArtifactState = {
      data: null,
      loading: true,
      error: null,
    };
    const state = reducer(prevState, fetchArtifactsFailure(mockError));
    expect(state.loading).toBe(false);
    expect(state.error).toEqual(mockError);
  });

  it('preserves error fields on fetchArtifactsFailure', () => {
    const prevState: ArtifactState = {
      data: null,
      loading: true,
      error: null,
    };
    const state = reducer(prevState, fetchArtifactsFailure(mockError));
    expect(state.error?.message).toBe('Failed to fetch artifacts.');
    expect(state.error?.code).toBe('HTTP_500');
    expect(state.error?.traceId).toBe('trace-err-001');
    expect(state.error?.status).toBe(500);
  });

  it('resets to initial state on clearArtifactState', () => {
    const prevState: ArtifactState = {
      data: mockManifest,
      loading: false,
      error: mockError,
    };
    const state = reducer(prevState, clearArtifactState());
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
