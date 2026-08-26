// TR: LLD-UC003
// Service for cancelling migration executions.
// Handles async API logic and dispatches Redux actions. Contains no UI logic.
// Flow: UI Event -> cancelExecution() -> dispatch(Request) -> apiCaller() -> dispatch(Success | Failure)

import type { AppDispatch } from '@/app/store';
import { v4 as uuidv4 } from 'uuid';
import { cancelExecutionApi } from '../api/migrationApi';
import {
  cancelExecutionRequest,
  cancelExecutionSuccess,
  cancelExecutionFailure,
  cancelExecutionCancelled,
} from '../store/cancellationSlice';
import { isValidCancellationReason } from '@/shared/utils/validators';
import { validateApi003CancellationData } from '../types';

/**
 * Requests cancellation of a running migration execution.
 *
 * @param dispatch - Redux dispatch from the calling component
 * @param executionId - The execution to cancel
 * @param reason - Human-readable cancellation reason
 * @param correlationId - Request correlation ID for tracing
 */
export const cancelExecution = async (
  dispatch: AppDispatch,
  executionId: string,
  reason: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<boolean> => {
  const validation = isValidCancellationReason(reason);
  if (!validation.valid) {
    dispatch(cancelExecutionFailure({ requestId: '', error: {
      code: 'INVALID_CANCELLATION_REASON',
      message: validation.error ?? 'Cancellation reason is invalid.',
      details: null,
      traceId: null,
      status: 400,
    }}));
    return false;
  }
  const requestId = uuidv4();
  dispatch(cancelExecutionRequest(requestId, executionId));

  const response = await cancelExecutionApi(executionId, reason, correlationId, signal);

  if (response.error?.code === 'ABORTED') {
    dispatch(cancelExecutionCancelled(requestId));
    return false;
  }

  if (response.success && response.data && response.status === 202 && validateApi003CancellationData(response.data) && response.data.executionId === executionId) {
    dispatch(cancelExecutionSuccess({ requestId, data: response.data }));

    return true;
  } else {
    dispatch(cancelExecutionFailure({ requestId, error: {
      code: response.error?.code ?? null,
      message: response.error?.message ?? 'Failed to cancel execution.',
      details: response.error?.details ?? null,
      traceId: response.error?.traceId ?? response.traceId,
      status: response.status,
    }}));

    return false;
  }
};
