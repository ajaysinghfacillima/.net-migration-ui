// Manages form options for migration submission (providers, profiles, connections)

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SubmissionOptions } from '../types';
import { failureStatus, loadingStatus, type AsyncLifecycleStatus } from './asyncLifecycle';

export interface SubmissionOptionsState {
  data: SubmissionOptions | null;
  loading: boolean;
  error: string | null;
  requestId?: string | null;
  status?: AsyncLifecycleStatus;
  updatedAt?: number | null;
}

const initialState: SubmissionOptionsState = {
  data: null,
  loading: false,
  error: null,
  requestId: null,
  status: 'idle',
  updatedAt: null,
};

const submissionOptionsSlice = createSlice({
  name: 'submissionOptions',
  initialState,
  reducers: {
    fetchOptionsRequest(state, action: PayloadAction<string | undefined>) {
      state.loading = true;
      state.error = null;
      state.requestId = action.payload;
      state.status = loadingStatus(state.data !== null);
    },
    fetchOptionsSuccess(state, action: PayloadAction<SubmissionOptions | { requestId: string; data: SubmissionOptions }>) {
      const data = 'data' in action.payload ? action.payload.data : action.payload; const requestId = 'data' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return; state.data = data;
      state.loading = false;
      state.error = null;
      state.status = data.sourceProviders.length === 0 && data.profiles.length === 0 ? 'empty' : 'success';
      state.updatedAt = Date.now();
    },
    fetchOptionsFailure(state, action: PayloadAction<string | { requestId: string; error: string }>) {
      const error = typeof action.payload === 'string' ? action.payload : action.payload.error; const requestId = typeof action.payload === 'string' ? state.requestId : action.payload.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.loading = false;
      state.error = error;
      state.status = failureStatus(state.data !== null);
      state.updatedAt = Date.now();
    },
    fetchOptionsCancelled(state, action: PayloadAction<string>) {
      if (state.requestId === action.payload) {
        state.loading = false;
        state.status = 'cancelled';
        state.updatedAt = Date.now();
      }
    },
    clearSubmissionOptions() {
      return initialState;
    },
  },
});

export const {
  fetchOptionsRequest: fetchOptionsRequestAction,
  fetchOptionsSuccess,
  fetchOptionsFailure,
  clearSubmissionOptions,
} = submissionOptionsSlice.actions;
export const fetchOptionsRequest = (requestId?: string) => fetchOptionsRequestAction(requestId);

export default submissionOptionsSlice.reducer;
