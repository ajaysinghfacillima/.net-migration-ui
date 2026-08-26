// TR: LLD-0001
// Manages migration creation state (API_001)

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ExecutionState, MigrationErrorCode } from '../types';
import { failureStatus, loadingStatus, type AsyncLifecycleStatus } from './asyncLifecycle';

export interface MigrationData {
  executionId: string;
  state: ExecutionState;
  repositoryFingerprint: string;
  idempotencyKey: string;
  traceId: string;
}

export interface MigrationFieldErrors {
  [fieldPath: string]: string[];
}

export interface MigrationErrorInfo {
  message: string;
  code: string | null;
  fieldErrors: MigrationFieldErrors | null;
  traceId: string | null;
}

export interface MigrationState {
  data: MigrationData | null;
  loading: boolean;
  error: MigrationErrorInfo | null;
  /** Retained idempotency key for the current submission attempt */
  idempotencyKey: string | null;
  /** Retained correlation ID for the current submission attempt */
  correlationId: string | null;
  /** True when a submission is pending to prevent duplicate submits */
  submitting: boolean;
  requestId?: string | null;
  status?: AsyncLifecycleStatus;
  updatedAt?: number | null;
}

const initialState: MigrationState = {
  data: null,
  loading: false,
  error: null,
  idempotencyKey: null,
  correlationId: null,
  submitting: false,
  requestId: null,
  status: 'idle',
  updatedAt: null,
};

const migrationSlice = createSlice({
  name: 'migration',
  initialState,
  reducers: {
    createMigrationRequest(
      state,
      action: PayloadAction<{ idempotencyKey: string; correlationId: string; requestId?: string }>,
    ) {
      state.loading = true;
      state.submitting = true;
      state.error = null;
      state.idempotencyKey = action.payload.idempotencyKey;
      state.correlationId = action.payload.correlationId;
      state.requestId = action.payload.requestId ?? action.payload.idempotencyKey;
      state.status = loadingStatus(state.data !== null);
    },
    createMigrationSuccess(state, action: PayloadAction<MigrationData | { requestId: string; data: MigrationData }>) {
      const requestId = 'data' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.data = 'data' in action.payload ? action.payload.data : action.payload;
      state.loading = false;
      state.submitting = false;
      state.error = null;
      state.status = 'success';
      state.updatedAt = Date.now();
    },
    createMigrationFailure(state, action: PayloadAction<MigrationErrorInfo | { requestId: string; error: MigrationErrorInfo }>) {
      const requestId = 'error' in action.payload ? action.payload.requestId : state.requestId;
      if (state.requestId && requestId && state.requestId !== requestId) return;
      state.loading = false;
      state.submitting = false;
      state.error = 'error' in action.payload ? action.payload.error : action.payload;
      state.status = failureStatus(state.data !== null);
      state.updatedAt = Date.now();
    },
    createMigrationCancelled(state, action: PayloadAction<string | undefined>) {
      if (action.payload && state.requestId && state.requestId !== action.payload) return;
      state.loading = false;
      state.submitting = false;
      state.status = 'cancelled';
      state.updatedAt = Date.now();
    },
    clearMigrationState() {
      return initialState;
    },
    clearMigrationError(state) {
      state.error = null;
    },
  },
});

export const {
  createMigrationRequest,
  createMigrationSuccess,
  createMigrationFailure,
  clearMigrationState,
  clearMigrationError,
} = migrationSlice.actions;

export default migrationSlice.reducer;
