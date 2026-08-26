// TR: LLD-0003
// Manages cancellation request state (API_003)

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ExecutionState } from '../types';
import { failureStatus, loadingStatus, type AsyncLifecycleStatus } from './asyncLifecycle';

export interface CancellationData {
  executionId: string;
  state: ExecutionState;
  cancellationRequestedAt: string;
  traceId: string;
}

export interface CancellationState {
  data: CancellationData | null;
  loading: boolean;
  error: string | { code: string | null; message: string; details: Record<string, unknown> | null; traceId: string | null; status: number } | null;
  requestId?: string | null;
  executionId?: string | null;
  status?: AsyncLifecycleStatus;
  updatedAt?: number | null;
}

const initialState: CancellationState = {
  data: null,
  loading: false,
  error: null,
  requestId: null,
  executionId: null,
  status: 'idle',
  updatedAt: null,
};

const cancellationSlice = createSlice({
  name: 'cancellation',
  initialState,
  reducers: {
    cancelExecutionRequest(state, action: PayloadAction<string | { requestId: string; executionId: string }>) {
      state.loading = true;
      state.error = null;
      state.requestId = typeof action.payload === 'object' ? action.payload.requestId : action.payload;
      state.executionId = typeof action.payload === 'object' ? action.payload.executionId : null;
      state.status = loadingStatus(state.data !== null);
    },
    cancelExecutionSuccess(state, action: PayloadAction<{ requestId: string; data: CancellationData } | CancellationData>) {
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
    cancelExecutionFailure(state, action: PayloadAction<{ requestId: string; error: CancellationState['error'] } | CancellationState['error']>) {
      const wrapped = typeof action.payload === 'object' && action.payload !== null && 'error' in action.payload;
      const wrappedPayload = action.payload as { requestId: string; error: CancellationState['error'] };
      const error: CancellationState['error'] = wrapped ? wrappedPayload.error : action.payload as CancellationState['error'];
      const requestId = wrapped ? wrappedPayload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.loading = false;
      state.error = error;
      state.status = failureStatus(state.data !== null);
      state.updatedAt = Date.now();
    },
    cancelExecutionCancelled(state, action: PayloadAction<string>) {
      if (state.requestId !== action.payload) return;
      state.loading = false;
      state.status = 'cancelled';
      state.updatedAt = Date.now();
    },
    clearCancellationState() {
      return initialState;
    },
  },
});

export const {
  cancelExecutionRequest: cancelExecutionRequestAction,
  cancelExecutionSuccess,
  cancelExecutionFailure,
  cancelExecutionCancelled,
  clearCancellationState,
} = cancellationSlice.actions;
export const cancelExecutionRequest = (requestId = '', executionId?: string) => cancelExecutionRequestAction(executionId ? { requestId, executionId } : requestId);

export default cancellationSlice.reducer;
