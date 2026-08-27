// Lower-level API functions for migration feature.
// Each function wraps apiCaller with proper URL, method, and headers.

import { apiCaller, ApiResponse } from '@/shared/api/apiCaller';
import type {
  CreateMigrationRequest,
  MigrationExecution,
  CancelMigrationRequest,
  Api004ArtifactManifest,
  Api005EvidenceManifest,
  SubmissionOptions,
  LocalSourceFile,
  LocalSourceUploadResponse,
  GovernanceValidationRequest,
  GovernanceValidationResult,
} from '../types';
import type { ApiRequestPolicy } from '@/shared/api/config';
import { uploadConfig } from '@/shared/api/config';
import type { MigrationData } from '../store/migrationSlice';
import type { CancellationData } from '../store/cancellationSlice';

const BASE_PATH = '/api/migrations';
const LOCAL_UPLOAD_PATH = '/api/migration-sources/local-uploads';
const OPTIONS_PATH = '/api/migration-config/submission-options';
const GOVERNANCE_PATH = '/api/migration-config/governance-validation';
const policy = (expectedStatus: number | number[], retryPolicy: ApiRequestPolicy['retryPolicy'], timeoutMs = 30000, requestContentType: ApiRequestPolicy['requestContentType'] = 'none'): ApiRequestPolicy => ({ requiresAuth: true, expectedStatus, retryPolicy, timeoutMs, requestContentType, responseContentType: 'json', requireApiVersion: true });

/**
 * POST /api/migrations
 * Creates a new migration execution.
 */
export const createMigrationApi = (
  request: CreateMigrationRequest,
  idempotencyKey: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<ApiResponse<MigrationData>> => {
  return apiCaller<MigrationData>(
    BASE_PATH,
    'POST',
    {
      'Content-Type': 'application/json',
      'Idempotency-Key': idempotencyKey,
      'X-Correlation-ID': correlationId,
    },
    request,
    correlationId,
    signal,
    policy(201, 'idempotent', 30000, 'json'),
  );
};

/**
 * GET /api/migrations/{executionId}
 * Retrieves execution status with optional phase details and findings.
 */
export const getExecutionStatusApi = (
  executionId: string,
  correlationId: string,
  includePhaseDetails: boolean = true,
  includeFindings: boolean = true,
  signal?: AbortSignal,
): Promise<ApiResponse<MigrationExecution>> => {
  const params = new URLSearchParams();
  params.append('includePhaseDetails', String(includePhaseDetails));
  params.append('includeFindings', String(includeFindings));
  const queryString = params.toString();
  const url = `${BASE_PATH}/${encodeURIComponent(executionId)}${queryString ? `?${queryString}` : ''}`;

  return apiCaller<MigrationExecution>(
    url,
    'GET',
    {
      'X-Correlation-ID': correlationId,
    },
    null,
    correlationId,
    signal,
    policy(200, 'readOnly'),
  );
};

/**
 * POST /api/migrations/{executionId}/cancel
 * Requests cancellation of a running execution.
 */
export const cancelExecutionApi = (
  executionId: string,
  reason: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<ApiResponse<CancellationData>> => {
  const url = `${BASE_PATH}/${encodeURIComponent(executionId)}/cancel`;
  const body: CancelMigrationRequest = { reason };

  return apiCaller<CancellationData>(
    url,
    'POST',
    {
      'Content-Type': 'application/json',
      'X-Correlation-ID': correlationId,
    },
    body,
    correlationId,
    signal,
    policy(202, 'none', 30000, 'json'),
  );
};

/**
 * GET /api/migrations/{executionId}/artifacts
 * Retrieves the artifact manifest for an execution (API_004).
 */
export const getArtifactsApi = (
  executionId: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<ApiResponse<Api004ArtifactManifest>> => {
  const url = `${BASE_PATH}/${encodeURIComponent(executionId)}/artifacts`;

  return apiCaller<Api004ArtifactManifest>(
    url,
    'GET',
    {
      'X-Correlation-ID': correlationId,
    },
    null,
    correlationId,
    signal,
    policy(200, 'readOnly'),
  );
};

/**
 * GET /api/migrations/{executionId}/evidence
 * Retrieves the evidence manifest for an execution.
 */
export const getEvidenceApi = (
  executionId: string,
  correlationId: string,
  signal?: AbortSignal,
): Promise<ApiResponse<Api005EvidenceManifest>> => {
  const url = `${BASE_PATH}/${encodeURIComponent(executionId)}/evidence`;

  return apiCaller<Api005EvidenceManifest>(
    url,
    'GET',
    {
      'X-Correlation-ID': correlationId,
    },
    null,
    correlationId,
    signal,
    policy(200, 'readOnly'),
  );
};

/**
 * GET /api/migrations/options
 * Retrieves submission options (providers, profiles, connections, frameworks).
 */
export const getSubmissionOptionsApi = (
  correlationId: string,
  signal?: AbortSignal,
): Promise<ApiResponse<SubmissionOptions>> => {
  const url = OPTIONS_PATH;

  return apiCaller<SubmissionOptions>(
    url,
    'GET',
    {
      'X-Correlation-ID': correlationId,
    },
    null,
    correlationId,
    signal,
    policy(200, 'readOnly'),
  );
};

/** Revalidates immutable provider/profile governance immediately before API_001. */
export const validateGovernanceApi = (
  request: GovernanceValidationRequest,
  correlationId: string,
  signal?: AbortSignal,
): Promise<ApiResponse<GovernanceValidationResult>> => apiCaller<GovernanceValidationResult>(
  GOVERNANCE_PATH,
  'POST',
  { 'X-Correlation-ID': correlationId },
  request,
  correlationId,
  signal,
  policy(200, 'readOnly', 30000, 'json'),
);

/** POST API_006: upload an approved archive and receive its immutable source reference. */
export const uploadLocalSourceApi = (
  file: LocalSourceFile,
  correlationId: string,
  signal?: AbortSignal,
): Promise<ApiResponse<LocalSourceUploadResponse>> => {
  const formData = new FormData();
  formData.append('file', file.blob ?? new File([], file.name, { type: file.type ?? 'application/octet-stream' }));

  return apiCaller<LocalSourceUploadResponse>(
    LOCAL_UPLOAD_PATH,
    'POST',
    { 'X-Correlation-ID': correlationId },
    formData,
    correlationId,
    signal,
    // Upload retries are explicit at the UI/service boundary. The upload has no
    // idempotency key until the backend contract supplies one, so apiCaller must
    // never automatically replay this POST.
    policy([200, 201], 'none', uploadConfig.timeoutMs, 'multipart'),
  );
};
