// TR: LLD-SCR004
// Manages evidence manifest state (API_005)

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Api005EvidenceManifest } from '../types';
import { failureStatus, loadingStatus, type AsyncLifecycleStatus } from './asyncLifecycle';

// TR: LLD-SCR004
export interface EvidenceErrorInfo {
  message: string;
  code: string | null;
  traceId: string | null;
  status: number;
}

export interface EvidenceState {
  data: Api005EvidenceManifest | null;
  loading: boolean;
  error: EvidenceErrorInfo | null;
  requestId?: string | null;
  executionId?: string | null;
  status?: AsyncLifecycleStatus;
  updatedAt?: number | null;
}

const initialState: EvidenceState = {
  data: null,
  loading: false,
  error: null,
  requestId: null,
  executionId: null,
  status: 'idle',
  updatedAt: null,
};

const evidenceSlice = createSlice({
  name: 'evidence',
  initialState,
  reducers: {
    fetchEvidenceRequest(state, action: PayloadAction<string | { requestId?: string; executionId: string } | undefined>) {
      state.loading = true;
      state.error = null;
      state.requestId = typeof action.payload === 'object' ? action.payload.requestId : action.payload;
      state.executionId = typeof action.payload === 'object' ? action.payload.executionId : null;
      state.status = loadingStatus(state.data !== null);
    },
    fetchEvidenceSuccess(state, action: PayloadAction<Api005EvidenceManifest | { requestId: string; data: Api005EvidenceManifest }>) {
      const data = 'data' in action.payload ? action.payload.data : action.payload; const requestId = 'data' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return; state.data = data;
      state.executionId = data.executionId;
      state.loading = false;
      state.error = null;
      state.status = data.evidenceItems.length === 0 ? 'empty' : 'success';
      state.updatedAt = Date.now();
    },
    fetchEvidenceFailure(state, action: PayloadAction<EvidenceErrorInfo | { requestId: string; error: EvidenceErrorInfo }>) {
      const error = 'error' in action.payload ? action.payload.error : action.payload; const requestId = 'error' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.loading = false;
      state.error = error;
      state.status = failureStatus(state.data !== null);
      state.updatedAt = Date.now();
    },
    fetchEvidenceCancelled(state, action: PayloadAction<string>) {
      if (state.requestId === action.payload) {
        state.loading = false;
        state.status = 'cancelled';
        state.updatedAt = Date.now();
      }
    },
    clearEvidenceState() {
      return initialState;
    },
  },
});

export const {
  fetchEvidenceRequest: fetchEvidenceRequestAction,
  fetchEvidenceSuccess,
  fetchEvidenceFailure,
  clearEvidenceState,
} = evidenceSlice.actions;
export const fetchEvidenceRequest = (requestId?: string, executionId?: string) => fetchEvidenceRequestAction(executionId ? { requestId, executionId } : requestId);

export default evidenceSlice.reducer;
