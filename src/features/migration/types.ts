// TypeScript types for the migration domain
// Autonomous .NET 10 Migration Tool

import { containsProhibitedContent } from '@/shared/utils/validators';

// ─── Source Provider Types ─────────────────────────────────────────

export type SourceProviderType =
  | 'localUpload'
  | 'github'
  | 'gitBundle'
  | 'registeredProvider';

export const SOURCE_PROVIDER_TYPES: readonly SourceProviderType[] = [
  'localUpload',
  'github',
  'gitBundle',
  'registeredProvider',
] as const;

export const SOURCE_PROVIDER_LABELS: Record<SourceProviderType, string> = {
  localUpload: 'Local Upload',
  github: 'GitHub Repository',
  gitBundle: 'Git Bundle',
  registeredProvider: 'Registered Provider',
};

// ─── Execution States ──────────────────────────────────────────────

export type ExecutionState =
  | 'Submitted'
  | 'Ingesting'
  | 'BaselineCapturing'
  | 'Analysing'
  | 'Planning'
  | 'Transforming'
  | 'Building'
  | 'Remediating'
  | 'Testing'
  | 'Validating'
  | 'Completed'
  | 'CompletedWithWarnings'
  | 'Failed'
  | 'Cancelled'
  | 'TimedOut';

export const EXECUTION_STATES: readonly ExecutionState[] = [
  'Submitted',
  'Ingesting',
  'BaselineCapturing',
  'Analysing',
  'Planning',
  'Transforming',
  'Building',
  'Remediating',
  'Testing',
  'Validating',
  'Completed',
  'CompletedWithWarnings',
  'Failed',
  'Cancelled',
  'TimedOut',
] as const;

export type TerminalState = Extract<
  ExecutionState,
  'Completed' | 'CompletedWithWarnings' | 'Failed' | 'Cancelled' | 'TimedOut'
>;

export const TERMINAL_STATES: readonly TerminalState[] = [
  'Completed',
  'CompletedWithWarnings',
  'Failed',
  'Cancelled',
  'TimedOut',
] as const;

export const isTerminalState = (state: ExecutionState): state is TerminalState =>
  (TERMINAL_STATES as readonly string[]).includes(state);

// ─── Phase Types (API_002-aligned) ────────────────────────────────

export type PhaseType =
  | 'Submission'
  | 'SourceAcquisition'
  | 'Ingestion'
  | 'BaselineCapture'
  | 'Analysis'
  | 'Planning'
  | 'Transformation'
  | 'Build'
  | 'Remediation'
  | 'Testing'
  | 'Validation'
  | 'ArtifactGeneration'
  | 'EvidencePublication'
  | 'ControlledTermination'
  // Legacy values kept for backward compatibility (SCR004)
  | 'Initialization'
  | 'SourceDiscovery'
  | 'DependencyAnalysis'
  | 'CompatibilityAssessment'
  | 'MigrationPlanning'
  | 'ProjectFileConversion'
  | 'CodeTransformation'
  | 'NuGetMigration'
  | 'ConfigurationMigration'
  | 'BuildValidation'
  | 'TestExecution'
  | 'StaticAnalysis'
  | 'ReportGeneration'
  | 'Cleanup';

export const PHASE_TYPES: readonly PhaseType[] = [
  'Submission',
  'SourceAcquisition',
  'Ingestion',
  'BaselineCapture',
  'Analysis',
  'Planning',
  'Transformation',
  'Build',
  'Remediation',
  'Testing',
  'Validation',
  'ArtifactGeneration',
  'EvidencePublication',
  'ControlledTermination',
] as const;

// ─── Phase Statuses (API_002-aligned) ─────────────────────────────

export type PhaseStatus =
  | 'NotStarted'
  | 'Scheduled'
  | 'InProgress'
  | 'Succeeded'
  | 'SucceededWithWarnings'
  | 'Failed'
  | 'Skipped'
  | 'Cancelled'
  | 'Blocked'
  | 'Retrying'
  | 'TimedOut'
  // Legacy values kept for backward compatibility
  | 'Completed'
  | 'CompletedWithWarnings';

export const PHASE_STATUSES: readonly PhaseStatus[] = [
  'NotStarted',
  'Scheduled',
  'InProgress',
  'Succeeded',
  'SucceededWithWarnings',
  'Failed',
  'Skipped',
  'Cancelled',
  'Blocked',
  'Retrying',
  'TimedOut',
] as const;

// ─── Finding Enums (API_002-aligned) ──────────────────────────────

export type FindingCategory =
  | 'Validation'
  | 'Build'
  | 'Test'
  | 'Security'
  | 'Package'
  | 'SourceAcquisition'
  | 'Policy'
  | 'Baseline'
  | 'Dependency'
  | 'Artifact'
  | 'Evidence'
  | 'Cancellation'
  | 'Timeout'
  | 'Governance'
  // Legacy values kept for backward compatibility
  | 'BreakingChange'
  | 'DeprecatedApi'
  | 'SecurityVulnerability'
  | 'PerformanceImpact'
  | 'CompatibilityIssue'
  | 'CodeQuality'
  | 'Configuration'
  | 'Other';

export type FindingSeverity =
  | 'Critical'
  | 'High'
  | 'Medium'
  | 'Low'
  | 'Info';

export type FindingStatus =
  | 'Open'
  | 'Resolved'
  | 'AcceptedWarning'
  | 'Blocked'
  | 'GovernanceReviewRequired'
  // Legacy values kept for backward compatibility
  | 'Acknowledged'
  | 'FalsePositive'
  | 'Deferred'
  | 'WontFix';

// ─── Artifact Types ────────────────────────────────────────────────

export type ArtifactType =
  | 'MigrationReport'
  | 'BuildLog'
  | 'TestResults'
  | 'CodeDiff'
  | 'DependencyReport'
  | 'CompatibilityReport'
  | 'TransformationLog'
  | 'ConfigurationBackup'
  | 'StaticAnalysisReport'
  | 'Archive'
  | 'Other';

// TR: LLD-SCR003
// API_004-aligned artifact types for the Migration Artifact Manifest screen
export type Api004ArtifactType =
  | 'MigratedSourcePackage'
  | 'PatchBundle'
  | 'BuildOutput'
  | 'MigrationReport'
  | 'DataMigrationScript'
  | 'RollbackScript'
  | 'ReconciliationCheck'
  | 'OtherApprovedArtifact';

export const API_004_ARTIFACT_TYPE_LABELS: Record<Api004ArtifactType, string> = {
  MigratedSourcePackage: 'Source Package',
  PatchBundle: 'Patch Bundle',
  BuildOutput: 'Build Output',
  MigrationReport: 'Migration Report',
  DataMigrationScript: 'Data Migration Script',
  RollbackScript: 'Rollback Script',
  ReconciliationCheck: 'Reconciliation Check',
  OtherApprovedArtifact: 'Other Artifact',
};

// TR: LLD-SCR003
/** Single artifact entry from API_004 response */
export interface Api004Artifact {
  artifactId: string;
  artifactType: Api004ArtifactType;
  name: string;
  contentType?: string;
  sizeBytes?: number;
  integrityHash: string;
  createdAtUtc?: string;
  retrieval: {
    reference: string;
  };
}

// TR: LLD-SCR003
/** Artifact manifest response from API_004 */
export interface Api004ArtifactManifest {
  executionId: string;
  artifactManifestHash: string;
  artifacts: Api004Artifact[];
  traceId: string;
  scope?: { tenantId: string; projectId: string };
}

const isIsoDate = (value: unknown): value is string => typeof value === 'string' && !Number.isNaN(Date.parse(value));
const isExecutionState = (value: unknown): value is ExecutionState => typeof value === 'string' && (EXECUTION_STATES as readonly string[]).includes(value);

export const validateApi001MigrationData = (value: unknown): value is { executionId: string; state: ExecutionState; repositoryFingerprint: string; idempotencyKey: string; traceId: string } => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.executionId === 'string' && isValidUuid(candidate.executionId) && isExecutionState(candidate.state) && typeof candidate.repositoryFingerprint === 'string' && typeof candidate.idempotencyKey === 'string' && typeof candidate.traceId === 'string';
};

/** API_003 accepts cancellation but never means the workflow is terminal. */
export const validateApi003CancellationData = (value: unknown): value is {
  executionId: string; state: ExecutionState; cancellationRequestedAt: string; traceId: string;
} => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.executionId === 'string' && isValidUuid(candidate.executionId)
    && isExecutionState(candidate.state) && isIsoDate(candidate.cancellationRequestedAt)
    && typeof candidate.traceId === 'string' && candidate.traceId.length > 0;
};

/** API_006 must return an opaque backend reference, never a local path. */
export const validateApi006LocalSourceUpload = (value: unknown): value is LocalSourceUploadResponse => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<LocalSourceUploadResponse>;
  if (typeof candidate.sourceReference !== 'string' || !candidate.sourceReference.trim()) return false;
  if (/^(file:|[a-z]:[\\/]|\\\\)/i.test(candidate.sourceReference) || /[\r\n]/.test(candidate.sourceReference)) return false;
  return candidate.expiresAtUtc === undefined || isIsoDate(candidate.expiresAtUtc);
};

export const validateApi002Execution = (value: unknown): value is MigrationExecution => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<MigrationExecution>;
  return typeof candidate.executionId === 'string' && isValidUuid(candidate.executionId) && isExecutionState(candidate.state) && isIsoDate(candidate.createdAt) && isIsoDate(candidate.updatedAt)
    && !!candidate.executionProfile && typeof candidate.executionProfile.profileId === 'string' && typeof candidate.executionProfile.version === 'string'
    && Array.isArray(candidate.artifacts) && !!candidate.evidence && typeof candidate.traceId === 'string';
};

export const validateApi004ArtifactManifest = (value: unknown): value is Api004ArtifactManifest => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<Api004ArtifactManifest>;
  return typeof candidate.executionId === 'string' && isValidUuid(candidate.executionId) && typeof candidate.artifactManifestHash === 'string' && typeof candidate.traceId === 'string'
    && Array.isArray(candidate.artifacts) && candidate.artifacts.every((artifact) => !!artifact && typeof artifact.artifactId === 'string' && typeof artifact.name === 'string' && isValidIntegrityHash(artifact.integrityHash) && !!artifact.retrieval && typeof artifact.retrieval.reference === 'string');
};

// ─── API_002 Domain Models ────────────────────────────────────────

/** Phase result item from API_002 response */
export interface PhaseResult {
  phase: string;
  status: string;
  attempt: number;
  startedAt: string | null;
  completedAt: string | null;
  checkpointReference: string | null;
  summary: string | null;
  findingCount: number;
}

/** Finding item from API_002 response */
export interface Finding {
  findingId: string;
  category: string;
  severity: string;
  status: string;
  message: string;
  phase: string | null;
  evidenceReference: string | null;
}

/** Artifact reference from API_002 response */
export interface ArtifactReference {
  artifactId: string;
  artifactType: string;
  name: string | null;
  integrityHash: string;
  retrievalReference: string | null;
}

/** Evidence reference from API_002 response */
export interface EvidenceReference {
  evidenceReference: string;
  integrityHash: string | null;
  manifestAvailable: boolean;
}

/** Cancellation info from API_002 response */
export interface CancellationInfo {
  requested: boolean;
  requestedAt: string | null;
  requestStatus: string | null;
}

/** Execution profile from API_002 response */
export interface ExecutionProfileRef {
  profileId: string;
  version: string;
}

/** Full migration execution model matching API_002 response */
export interface MigrationExecution {
  executionId: string;
  state: ExecutionState;
  repositoryFingerprint: string | null;
  inputCommit: string | null;
  executionProfile: ExecutionProfileRef;
  createdAt: string;
  updatedAt: string;
  terminalReason: string | null;
  cancellation?: (CancellationInfo & { permissions?: { canCancel: boolean } }) | null;
  phaseResults?: PhaseResult[] | null;
  findings?: Finding[] | null;
  artifacts: ArtifactReference[];
  evidence: EvidenceReference;
  traceId: string;
  scope?: { tenantId: string; projectId: string };
  ownerPrincipalId?: string | null;
  delegatedFromPrincipalId?: string | null;
  capabilities?: {
    canCancel: boolean;
    canViewArtifacts: boolean;
    canViewEvidence: boolean;
  };
}

export interface ApiErrorDetails {
  [key: string]: unknown;
}

// ─── Legacy Domain Models (backward compatibility) ────────────────

export interface Source {
  id: string;
  repositoryUrl: string;
  branch: string;
  commitHash: string | null;
  solutionPath: string;
  sourceFramework: string;
  targetFramework: string;
  connectionId: string | null;
}

export interface ExecutionProfile {
  id: string;
  name: string;
  description: string;
  version: string;
  isDefault: boolean;
  settings: Record<string, unknown>;
}

export interface Artifact {
  id: string;
  executionId: string;
  name: string;
  type: ArtifactType;
  sizeBytes: number;
  mimeType: string;
  downloadUrl: string;
  checksum: string | null;
  createdAt: string;
  metadata: Record<string, string> | null;
}

export interface Evidence {
  id: string;
  executionId: string;
  phase: PhaseType;
  category: string;
  title: string;
  description: string;
  contentType: string;
  contentUrl: string;
  sizeBytes: number;
  createdAt: string;
  metadata: Record<string, string> | null;
}

// ─── API Response / Request Types ──────────────────────────────────

/** Source selection within API_001 request */
export interface MigrationSource {
  type: SourceProviderType;
  reference: string;
  provider?: string;
  revision?: string;
  credentialReference?: string;
}

/** Request DTO for creating a migration (API_001) */
export interface CreateMigrationRequest {
  source: MigrationSource;
  inputCommit?: string;
  executionProfileId: string;
  executionProfileVersion: string;
  requestedArtifactName?: string;
}

/** A file selected through the approved native document picker for API_006. */
export interface LocalSourceFile {
  uri: string;
  name: string;
  type: string | null;
  size: number | null;
  /** Browser-only file payload; native adapters continue to use uri. */
  blob?: Blob;
}

/** API_006 response; the reference is immutable and is the only local-upload value submitted to API_001. */
export interface LocalSourceUploadResponse {
  sourceReference: string;
  expiresAtUtc?: string;
}

/** Request DTO for cancelling a migration (API_003) */
export interface CancelMigrationRequest {
  reason: string;
}

/** Artifact manifest matching API_004 response */
export interface ArtifactManifest {
  executionId: string;
  artifacts: Artifact[];
  totalCount: number;
  totalSizeBytes: number;
  generatedAt: string;
}

/** Evidence manifest matching API_005 response (legacy) */
export interface EvidenceManifest {
  executionId: string;
  evidence: Evidence[];
  totalCount: number;
  totalSizeBytes: number;
  generatedAt: string;
}

// TR: LLD-SCR004
/** Execution profile reference within API_005 evidence response */
export interface Api005ExecutionProfile {
  profileId: string;
  version: string;
  integrityHash: string;
}

// TR: LLD-SCR004
/** Integrity metadata within API_005 evidence response */
export interface Api005IntegrityInfo {
  manifestHash: string;
  hashAlgorithm: string;
}

// TR: LLD-SCR004
/** Single evidence item from API_005 response */
export interface Api005EvidenceItem {
  evidenceType: string;
  description: string;
  integrityHash: string;
  createdAtUtc: string;
  restrictedRetrievalReference: string;
}

// TR: LLD-SCR004
/** Terminal execution state values returned by API_005 */
export type Api005TerminalState =
  | 'Completed'
  | 'CompletedWithWarnings'
  | 'Failed'
  | 'Cancelled'
  | 'TimedOut';

// TR: LLD-SCR004
/** Full evidence manifest response from API_005 */
export interface Api005EvidenceManifest {
  executionId: string;
  terminalState: Api005TerminalState | null;
  evidenceManifestId: string;
  repositoryFingerprint: string;
  executionProfile: Api005ExecutionProfile;
  integrity: Api005IntegrityInfo;
  evidenceItems: Api005EvidenceItem[];
  traceId: string;
  scope?: { tenantId: string; projectId: string };
}

export const isValidIntegrityHash = (value: unknown): value is string => typeof value === 'string' && /^sha256:[0-9a-f]{8,}$/i.test(value);

/** Safe immutable revision/commit references; credentials and control characters are rejected. */
export const isValidCommitReference = (value: string): boolean =>
  typeof value === 'string' && value.length <= 200 && /^[A-Za-z0-9._\-/]+$/.test(value) && !containsProhibitedContent(value);

/** API-005 references are opaque, but must never contain a dangerous URI. */
export const isValidRestrictedRetrievalReference = (value: unknown): value is string => {
  if (typeof value !== 'string' || !value.trim() || value.length > 2048 || /[\r\n]/.test(value) || containsProhibitedContent(value)) return false;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:' && !(parsed.protocol === 'migrationtool:' && parsed.hostname === 'artifact')) return false;
    return !parsed.username && !parsed.password;
  } catch {
    // Backend-issued opaque identifiers are permitted when they contain only
    // transport-safe characters and are not opened directly by this screen.
    return /^[A-Za-z0-9._:/?&=%-]+$/.test(value);
  }
};
export const validateApi005EvidenceManifest = (value: Api005EvidenceManifest): string | null => {
  if (!value || typeof value.executionId !== 'string' || !value.evidenceManifestId || !value.traceId) return 'The evidence manifest response is invalid.';
  if (!value.executionProfile?.profileId || !value.executionProfile.version || !isValidIntegrityHash(value.executionProfile.integrityHash)) return 'The evidence profile integrity data is invalid.';
  if (!value.integrity?.manifestHash || !isValidIntegrityHash(value.integrity.manifestHash)) return 'The evidence manifest integrity data is invalid.';
  if (!Array.isArray(value.evidenceItems)) return 'The evidence items response is invalid.';
  if (value.evidenceItems.some((item) => !item.evidenceType || !isIsoDate(item.createdAtUtc) || !isValidIntegrityHash(item.integrityHash) || !isValidRestrictedRetrievalReference(item.restrictedRetrievalReference))) return 'An evidence item is invalid.';
  return null;
};

/** Submission options (providers, profiles, connections) */
export interface SourceConnection {
  id: string;
  name: string;
  provider: string;
  isDefault: boolean;
}

/** An enabled source provider available for migration submission */
export interface EnabledSourceProvider {
  type: SourceProviderType;
  label: string;
  enabled: boolean;
}

export interface SubmissionOptions {
  sourceProviders: EnabledSourceProvider[];
  profiles: ExecutionProfile[];
  credentialReferences: SourceConnection[];
  compatibilityRules?: Array<{ providerType: SourceProviderType; profileId: string; enabled: boolean; message?: string }>;
  governance?: GovernanceValidationResult;
}

export interface GovernanceValidationResult {
  entityId: string;
  entityType: string;
  scope: string;
  approved: boolean;
  authorized: boolean;
  profileIds: string[];
  providerTypes: string[];
  version: string;
  validUntilUtc: string;
  rejectionCode: string | null;
}

export interface GovernanceValidationRequest {
  providerType: SourceProviderType;
  profileId: string;
  profileVersion: string;
}

export const validateGovernanceResult = (value: unknown): value is GovernanceValidationResult => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<GovernanceValidationResult>;
  return typeof candidate.entityId === 'string' && candidate.entityId.length > 0
    && typeof candidate.entityType === 'string' && typeof candidate.scope === 'string'
    && typeof candidate.approved === 'boolean' && typeof candidate.authorized === 'boolean'
    && Array.isArray(candidate.profileIds) && candidate.profileIds.every((item) => typeof item === 'string')
    && Array.isArray(candidate.providerTypes) && candidate.providerTypes.every((item) => typeof item === 'string')
    && typeof candidate.version === 'string' && isIsoDate(candidate.validUntilUtc)
    && (candidate.rejectionCode === null || typeof candidate.rejectionCode === 'string');
};

/** Runtime contract guard for API-007. Empty provider/profile arrays are valid
 * responses and are handled by the screen's explicit empty state. */
export const validateSubmissionOptions = (value: unknown): value is SubmissionOptions => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<SubmissionOptions>;
  if (!Array.isArray(candidate.sourceProviders) || !Array.isArray(candidate.profiles) || !Array.isArray(candidate.credentialReferences)) return false;
  if (candidate.sourceProviders.some((provider) => !provider || typeof provider.type !== 'string' || typeof provider.label !== 'string' || typeof provider.enabled !== 'boolean')) return false;
  if (candidate.profiles.some((profile) => !profile || typeof profile.id !== 'string' || typeof profile.version !== 'string' || !profile.version.trim())) return false;
  if (candidate.credentialReferences.some((credential) => !credential || typeof credential.id !== 'string' || typeof credential.name !== 'string' || typeof credential.provider !== 'string')) return false;
  if (candidate.compatibilityRules && candidate.compatibilityRules.some((rule) => !rule || typeof rule.providerType !== 'string' || typeof rule.profileId !== 'string' || typeof rule.enabled !== 'boolean')) return false;
  if (candidate.governance && !validateGovernanceResult(candidate.governance)) return false;
  return true;
};

/** Known API_001 error codes */
export type MigrationErrorCode =
  | 'INVALID_MIGRATION_REQUEST'
  | 'INVALID_IDEMPOTENCY_KEY'
  | 'INVALID_EXECUTION_PROFILE'
  | 'RAW_CREDENTIALS_PROHIBITED'
  | 'UNAUTHENTICATED'
  | 'MIGRATION_SUBMISSION_FORBIDDEN'
  | 'SOURCE_PROVIDER_NOT_AUTHORISED'
  | 'DUPLICATE_MIGRATION_SUBMISSION'
  | 'IDEMPOTENCY_KEY_REUSE_CONFLICT'
  | 'MIGRATION_SUBMISSION_FAILED';

/** API error response with traceId */
export interface ApiErrorResponse {
  traceId: string | null;
  code: string;
  message: string;
  details: Record<string, string[]> | string | null;
  validationErrors: Record<string, string[]> | null;
}

// ─── Pagination ────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface MigrationListItem {
  id: string;
  sourceReference: string;
  state: ExecutionState;
  profileName: string;
  sourceFramework: string;
  targetFramework: string;
  overallProgress: number;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export type MigrationListResponse = PaginatedResponse<MigrationListItem>;
import { isValidUuid } from '@/shared/utils/validators';
