// TR: LLD-0004
// Manages artifact manifest state (API_004)

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Api004ArtifactManifest } from '../types';
import { failureStatus, loadingStatus, type AsyncLifecycleStatus } from './asyncLifecycle';

// TR: LLD-SCR003
export interface ArtifactErrorInfo {
  message: string;
  code: string | null;
  traceId: string | null;
  status: number;
}

export interface ArtifactState {
  data: Api004ArtifactManifest | null;
  loading: boolean;
  error: ArtifactErrorInfo | null;
  requestId?: string | null;
  executionId?: string | null;
  status?: AsyncLifecycleStatus;
  updatedAt?: number | null;
}

const initialState: ArtifactState = {
  data: null,
  loading: false,
  error: null,
  requestId: null,
  executionId: null,
  status: 'idle',
  updatedAt: null,
};

const artifactSlice = createSlice({
  name: 'artifact',
  initialState,
  reducers: {
    fetchArtifactsRequest(state, action: PayloadAction<string | { requestId?: string; executionId: string } | undefined>) {
      state.loading = true;
      state.error = null;
      state.requestId = typeof action.payload === 'object' ? action.payload.requestId : action.payload;
      state.executionId = typeof action.payload === 'object' ? action.payload.executionId : null;
      state.status = loadingStatus(state.data !== null);
    },
    fetchArtifactsSuccess(state, action: PayloadAction<Api004ArtifactManifest | { requestId: string; data: Api004ArtifactManifest }>) {
      const data = 'data' in action.payload ? action.payload.data : action.payload; const requestId = 'data' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return; state.data = data;
      state.executionId = data.executionId;
      state.loading = false;
      state.error = null;
      state.status = data.artifacts.length === 0 ? 'empty' : 'success';
      state.updatedAt = Date.now();
    },
    fetchArtifactsFailure(state, action: PayloadAction<ArtifactErrorInfo | { requestId: string; error: ArtifactErrorInfo }>) {
      const error = 'error' in action.payload ? action.payload.error : action.payload; const requestId = 'error' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.loading = false;
      state.error = error;
      state.status = failureStatus(state.data !== null);
      state.updatedAt = Date.now();
    },
    fetchArtifactsCancelled(state, action: PayloadAction<string>) {
      if (state.requestId === action.payload) {
        state.loading = false;
        state.status = 'cancelled';
        state.updatedAt = Date.now();
      }
    },
    clearArtifactState() {
      return initialState;
    },
  },
});

export const {
  fetchArtifactsRequest: fetchArtifactsRequestAction,
  fetchArtifactsSuccess,
  fetchArtifactsFailure,
  clearArtifactState,
} = artifactSlice.actions;
export const fetchArtifactsRequest = (requestId?: string, executionId?: string) => fetchArtifactsRequestAction(executionId ? { requestId, executionId } : requestId);

export default artifactSlice.reducer;
