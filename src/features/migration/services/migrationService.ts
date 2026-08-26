// TR: LLD-UC001
// Service for creating migration executions.
// Handles async API logic and dispatches Redux actions. Contains no UI logic.
// Flow: UI Event -> createMigration() -> dispatch(Request) -> apiCaller() -> dispatch(Success | Failure)

import type { AppDispatch } from '@/app/store';
import { v4 as uuidv4 } from 'uuid';
import type { CreateMigrationRequest } from '../types';
import { createMigrationApi } from '../api/migrationApi';
import {
  createMigrationRequest,
  createMigrationSuccess,
  createMigrationFailure,
} from '../store/migrationSlice';
import type { MigrationErrorInfo, MigrationFieldErrors } from '../store/migrationSlice';
import { validateApi001MigrationData } from '../types';

/**
 * Maps known error codes to safe user-facing messages.
 */
const getSafeErrorMessage = (code: string | null, fallback: string): string => {
  switch (code) {
    case 'UNAUTHENTICATED':
      return 'Your session has expired. Please sign in again.';
    case 'MIGRATION_SUBMISSION_FORBIDDEN':
    case 'SOURCE_PROVIDER_NOT_AUTHORISED':
      return 'You do not have permission to perform this action.';
    case 'DUPLICATE_MIGRATION_SUBMISSION':
      return 'A migration with this source has already been submitted.';
    case 'IDEMPOTENCY_KEY_REUSE_CONFLICT':
      return 'This submission has already been processed. Please try again.';
    case 'RAW_CREDENTIALS_PROHIBITED':
      return 'Raw credentials are not accepted. Use an approved credential reference.';
    case 'INVALID_EXECUTION_PROFILE':
      return 'The selected execution profile is invalid or unavailable.';
    case 'MIGRATION_SUBMISSION_FAILED':
      return 'An unexpected error occurred. Please try again later.';
    case 'INVALID_MIGRATION_REQUEST':
    case 'INVALID_IDEMPOTENCY_KEY':
      return fallback;
    default:
      return fallback;
  }
};

/**
 * Creates a new migration execution.
 *
 * @param dispatch - Redux dispatch from the calling component
 * @param request - The migration creation request payload
 * @param idempotencyKey - Unique key to prevent duplicate submissions
 * @param correlationId - Request correlation ID for tracing
 */
export const createMigration = async (
  dispatch: AppDispatch,
  request: CreateMigrationRequest,
  idempotencyKey: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<void> => {
  const requestId = uuidv4();
  dispatch(createMigrationRequest({ idempotencyKey, correlationId, requestId }));

  const response = await createMigrationApi(request, idempotencyKey, correlationId, signal);

  if (response.error?.code === 'ABORTED') {
    dispatch({ type: 'migration/createMigrationCancelled', payload: requestId });
    return;
  }

  if (response.success && response.data && response.status === 201 && validateApi001MigrationData(response.data)) {
    dispatch(createMigrationSuccess({ requestId, data: response.data }));

  } else {
    const errorCode = response.error?.code ?? (response.data ? 'INVALID_RESPONSE' : null);
    const rawMessage = response.error?.message ?? 'The migration response was invalid.';
    const safeMessage = getSafeErrorMessage(errorCode, rawMessage);

    // Extract field errors for HTTP 400 responses
    let fieldErrors: MigrationFieldErrors | null = null;
    if (response.status === 400) {
      // apiCaller preserves and sanitizes structured API_001 validation errors.
      fieldErrors = response.error?.validationErrors ?? null;
    }

    const errorInfo: MigrationErrorInfo = {
      message: safeMessage,
      code: errorCode,
      fieldErrors,
      traceId: response.traceId,
    };

    dispatch(createMigrationFailure({ requestId, error: errorInfo }));

  }
};
