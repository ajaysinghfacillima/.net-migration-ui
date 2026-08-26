// Service for fetching migration submission options (providers, profiles, connections).
// Handles async API logic and dispatches Redux actions. Contains no UI logic.
// Flow: UI Event -> fetchSubmissionOptions() -> dispatch(Request) -> apiCaller() -> dispatch(Success | Failure)

import type { AppDispatch } from '@/app/store';
import { v4 as uuidv4 } from 'uuid';
import { getSubmissionOptionsApi } from '../api/migrationApi';
import {
  fetchOptionsRequest,
  fetchOptionsSuccess,
  fetchOptionsFailure,
} from '../store/submissionOptionsSlice';
import { validateSubmissionOptions } from '../types';

/**
 * Fetches the available submission options for the migration form.
 *
 * @param dispatch - Redux dispatch from the calling component
 * @param correlationId - Request correlation ID for tracing
 * @param signal - Cancels the request when the form route is no longer active
 */
export const fetchSubmissionOptions = async (
  dispatch: AppDispatch,
  correlationId: string,
  signal?: AbortSignal,
): Promise<void> => {
  const requestId = uuidv4();
  dispatch(fetchOptionsRequest(requestId));

  const response = await getSubmissionOptionsApi(correlationId, signal);

  // A cancelled bootstrap belongs to a route that is no longer active and must
  // not replace its state with a late failure.
  if (response.error?.code === 'ABORTED') { dispatch({ type: 'submissionOptions/fetchOptionsCancelled', payload: requestId }); return; }

  if (response.success && response.data && validateSubmissionOptions(response.data)) {
    dispatch(fetchOptionsSuccess({ requestId, data: response.data }));

  } else {
    const errorMessage = response.error?.message ?? (response.data
      ? 'The submission options response is invalid.'
      : 'Failed to fetch submission options.');
    dispatch(fetchOptionsFailure({ requestId, error: errorMessage }));

  }
};
