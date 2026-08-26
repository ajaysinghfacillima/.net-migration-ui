// TR: LLD-0002
// Manages execution status state (API_002)

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { MigrationExecution } from '../types';
import { failureStatus, loadingStatus, type AsyncLifecycleStatus } from './asyncLifecycle';

// TR: LLD-SCR002-ERR
export interface ExecutionStatusError {
  message: string;
  code: string | null;
  traceId: string | null;
}

export interface ExecutionStatusState {
  data: MigrationExecution | null;
  loading: boolean;
  error: ExecutionStatusError | null;
  requestId?: string | null;
  executionId?: string | null;
  status?: AsyncLifecycleStatus;
  updatedAt?: number | null;
}

const initialState: ExecutionStatusState = {
  data: null,
  loading: false,
  error: null,
  requestId: null,
  executionId: null,
  status: 'idle',
  updatedAt: null,
};

const executionStatusSlice = createSlice({
  name: 'executionStatus',
  initialState,
  reducers: {
    fetchExecutionStatusRequest(state, action: PayloadAction<string | { requestId?: string; executionId: string } | undefined>) {
      state.loading = true;
      state.error = null;
      state.requestId = typeof action.payload === 'object' ? action.payload.requestId : action.payload;
      state.executionId = typeof action.payload === 'object' ? action.payload.executionId : null;
      state.status = loadingStatus(state.data !== null);
    },
    fetchExecutionStatusSuccess(state, action: PayloadAction<MigrationExecution | { requestId: string; data: MigrationExecution }>) {
      const data = 'data' in action.payload ? action.payload.data : action.payload;
      const requestId = 'data' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.data = data;
      state.executionId = data.executionId;
      state.loading = false;
      state.error = null;
      state.status = 'success';
      state.updatedAt = Date.now();
    },
    fetchExecutionStatusFailure(state, action: PayloadAction<ExecutionStatusError | { requestId: string; error: ExecutionStatusError }>) {
      const error = 'error' in action.payload ? action.payload.error : action.payload;
      const requestId = 'error' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.loading = false;
      state.error = error;
      state.status = failureStatus(state.data !== null);
      state.updatedAt = Date.now();
    },
    fetchExecutionStatusCancelled(state, action: PayloadAction<string>) {
      if (state.requestId === action.payload) {
        state.loading = false;
        state.status = 'cancelled';
        state.updatedAt = Date.now();
      }
    },
    clearExecutionStatus() {
      return initialState;
    },
  },
});

export const {
  fetchExecutionStatusRequest: fetchExecutionStatusRequestAction,
  fetchExecutionStatusSuccess,
  fetchExecutionStatusFailure,
  clearExecutionStatus,
} = executionStatusSlice.actions;
export const fetchExecutionStatusRequest = (requestId?: string, executionId?: string) => fetchExecutionStatusRequestAction(executionId ? { requestId, executionId } : requestId);

export default executionStatusSlice.reducer;
