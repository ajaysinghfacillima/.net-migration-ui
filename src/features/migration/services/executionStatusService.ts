// TR: LLD-UC002
// Service for fetching migration execution status.
// Handles async API logic and dispatches Redux actions. Contains no UI logic.
// Flow: UI Event -> fetchExecutionStatus() -> dispatch(Request) -> apiCaller() -> dispatch(Success | Failure)

import type { AppDispatch } from '@/app/store';
import { store } from '@/app/store';
import { v4 as uuidv4 } from 'uuid';
import { getExecutionStatusApi } from '../api/migrationApi';
import { validateApi002Execution } from '../types';
import {
  fetchExecutionStatusRequest,
  fetchExecutionStatusSuccess,
  fetchExecutionStatusFailure,
} from '../store/executionStatusSlice';

/**
 * Fetches the current status of a migration execution.
 *
 * @param dispatch - Redux dispatch from the calling component
 * @param executionId - The execution to query
 * @param correlationId - Request correlation ID for tracing
 * @param includePhaseDetails - Whether to include per-phase detail in the response
 * @param includeFindings - Whether to include findings in the response
 */
export const fetchExecutionStatus = async (
  dispatch: AppDispatch,
  executionId: string,
  correlationId: string,
  includePhaseDetails: boolean = true,
  includeFindings: boolean = true,
  signal?: AbortSignal,
): Promise<void> => {
  const requestId = uuidv4();
  dispatch(fetchExecutionStatusRequest(requestId, executionId));

  const response = await getExecutionStatusApi(
    executionId,
    correlationId,
    includePhaseDetails,
    includeFindings,
    signal,
  );

  if (response.error?.code === 'ABORTED') { dispatch({ type: 'executionStatus/fetchExecutionStatusCancelled', payload: requestId }); return; }

  const activeScope = store.getState().auth.scope;
  const scopeMismatch = response.data?.scope && activeScope && (response.data.scope.tenantId !== activeScope.tenantId || response.data.scope.projectId !== activeScope.projectId);
  if (response.success && response.data && validateApi002Execution(response.data) && response.data.executionId === executionId && !scopeMismatch) {
    dispatch(fetchExecutionStatusSuccess({ requestId, data: response.data }));

  } else {
    const errorMessage = scopeMismatch ? 'The execution is not available in the active project.' : response.error?.message ?? 'The execution status response was invalid.';
    const errorCode = scopeMismatch ? 'SCOPE_MISMATCH' : response.error?.code ?? null;
    const traceId = response.error?.traceId ?? response.traceId ?? null;
    dispatch(fetchExecutionStatusFailure({ requestId, error: { message: errorMessage, code: errorCode, traceId } }));

  }
};
