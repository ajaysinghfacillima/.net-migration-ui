// TR: LLD-UC004
// Service for fetching migration artifacts via API_004.
// Handles async API logic and dispatches Redux actions. Contains no UI logic.
// Flow: UI Event -> fetchArtifacts() -> dispatch(Request) -> apiCaller() -> dispatch(Success | Failure)

import type { AppDispatch } from '@/app/store';
import { store } from '@/app/store';
import { v4 as uuidv4 } from 'uuid';
import { getArtifactsApi } from '../api/migrationApi';
import {
  fetchArtifactsRequest,
  fetchArtifactsSuccess,
  fetchArtifactsFailure,
} from '../store/artifactSlice';
import type { ArtifactErrorInfo } from '../store/artifactSlice';
import { validateApi004ArtifactManifest } from '../types';
import type { Api004ArtifactManifest } from '../types';

// TR: LLD-SCR003
const NON_RETRYABLE_STATUS_CODES = new Set([400, 401, 403, 404]);

/**
 * Fetches the artifact manifest for a migration execution via API_004.
 *
 * @param dispatch - Redux dispatch from the calling component
 * @param executionId - The execution whose artifacts to fetch
 * @param correlationId - Request correlation ID for tracing
 */
export const fetchArtifacts = async (
  dispatch: AppDispatch,
  executionId: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<void> => {
  const requestId = uuidv4();
  dispatch(fetchArtifactsRequest(requestId, executionId));

  const response = await getArtifactsApi(executionId, correlationId, signal);

  if (response.error?.code === 'ABORTED') { dispatch({ type: 'artifact/fetchArtifactsCancelled', payload: requestId }); return; }

  const activeScope = store.getState().auth.scope;
  const responseScope = (response.data as Api004ArtifactManifest & { scope?: { tenantId: string; projectId: string } } | null)?.scope;
  const scopeMismatch = responseScope && activeScope && (responseScope.tenantId !== activeScope.tenantId || responseScope.projectId !== activeScope.projectId);
  const validManifest = response.data && response.data.executionId === executionId && validateApi004ArtifactManifest(response.data) && !scopeMismatch;
  if (response.success && response.data && validManifest) {
    dispatch(fetchArtifactsSuccess({ requestId, data: response.data }));

  } else {
    const errorInfo: ArtifactErrorInfo = {
      message: scopeMismatch ? 'The artifact manifest is not available in the active project.' : response.error?.message ?? (response.data ? 'The artifact manifest response is invalid.' : 'Failed to fetch artifacts.'),
      code: scopeMismatch ? 'SCOPE_MISMATCH' : response.error?.code ?? null,
      traceId: response.error?.traceId ?? response.traceId,
      status: response.status,
    };
    dispatch(fetchArtifactsFailure({ requestId, error: errorInfo }));

  }
};

/**
 * Determines whether a failed artifact fetch is retryable.
 */
export const isRetryableArtifactError = (status: number): boolean => {
  return !NON_RETRYABLE_STATUS_CODES.has(status);
};
