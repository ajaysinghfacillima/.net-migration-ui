// TR: LLD-UC005
// Service for fetching migration evidence via API_005.
// Handles async API logic and dispatches Redux actions. Contains no UI logic.
// Flow: UI Event -> fetchEvidence() -> dispatch(Request) -> apiCaller() -> dispatch(Success | Failure)

import type { AppDispatch } from '@/app/store';
import { store } from '@/app/store';
import { v4 as uuidv4 } from 'uuid';
import { getEvidenceApi } from '../api/migrationApi';
import {
  fetchEvidenceRequest,
  fetchEvidenceSuccess,
  fetchEvidenceFailure,
} from '../store/evidenceSlice';
import type { EvidenceErrorInfo } from '../store/evidenceSlice';
import { validateApi005EvidenceManifest } from '../types';
import type { Api005EvidenceManifest } from '../types';

// TR: LLD-SCR004
const NON_RETRYABLE_STATUS_CODES = new Set([400, 401, 403, 404, 409]);

/**
 * Fetches the evidence manifest for a migration execution via API_005.
 *
 * @param dispatch - Redux dispatch from the calling component
 * @param executionId - The execution whose evidence to fetch
 * @param correlationId - Request correlation ID for tracing
 */
export const fetchEvidence = async (
  dispatch: AppDispatch,
  executionId: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<void> => {
  const requestId = uuidv4();
  dispatch(fetchEvidenceRequest(requestId, executionId));

  const response = await getEvidenceApi(executionId, correlationId, signal);

  if (response.error?.code === 'ABORTED') { dispatch({ type: 'evidence/fetchEvidenceCancelled', payload: requestId }); return; }

  const activeScope = store.getState().auth.scope;
  const responseScope = (response.data as Api005EvidenceManifest & { scope?: { tenantId: string; projectId: string } } | null)?.scope;
  const scopeMismatch = responseScope && activeScope && (responseScope.tenantId !== activeScope.tenantId || responseScope.projectId !== activeScope.projectId);
  const manifestError = scopeMismatch
    ? 'The evidence manifest is not available in the active project.'
    : response.data && response.data.executionId !== executionId
    ? 'The evidence manifest belongs to a different execution.'
    : response.data ? validateApi005EvidenceManifest(response.data) : null;
  if (response.success && response.data && !manifestError) {
    dispatch(fetchEvidenceSuccess({ requestId, data: response.data }));

  } else {
    const errorInfo: EvidenceErrorInfo = {
        message: response.error?.message ?? (response.data ? manifestError ?? 'Invalid evidence response.' : 'Failed to fetch evidence.'),
      code: scopeMismatch ? 'SCOPE_MISMATCH' : response.error?.code ?? null,
      traceId: response.error?.traceId ?? response.traceId,
      status: response.status,
    };
    dispatch(fetchEvidenceFailure({ requestId, error: errorInfo }));

  }
};

/**
 * Determines whether a failed evidence fetch is retryable.
 * TR: LLD-SCR004
 */
export const isRetryableEvidenceError = (status: number): boolean => {
  return !NON_RETRYABLE_STATUS_CODES.has(status);
};
