import type { AuthProviderAdapter, AuthSession } from '@/shared/auth/authTypes';
import type { SecureSessionStore } from '@/shared/auth/sessionStorage';
import type { DocumentPickerAdapter } from '@/features/migration/services/localUploadService';
import type { ArtifactRetrievalAdapter } from '@/features/migration/services/artifactRetrievalService';
import type { LocalSourceFile } from '@/features/migration/types';
import type { ErrorTrackingClient } from '@/shared/observability/errorTracker';

const mockSession: AuthSession = {
  accessToken: 'mock-access-token', expiresAt: Date.now() + 3600000, principalId: 'mock-principal',
  roles: ['Authorised Requestor', 'Execution Owner'], permissions: ['viewArtifacts', 'viewEvidence', 'cancelExecution'],
  scope: { tenantId: 'mock-tenant', projectId: 'mock-project' },
};

export const mockAuthAdapter: AuthProviderAdapter = {
  async startLogin(): Promise<void> { return Promise.resolve(); },
  async processCallback(): Promise<AuthSession> { return { ...mockSession, expiresAt: Date.now() + 3600000 }; },
  async refreshSession(): Promise<AuthSession> { return { ...mockSession, expiresAt: Date.now() + 3600000 }; },
  async logout(): Promise<void> { return Promise.resolve(); },
};

let storedSession: AuthSession | null = null;
export const mockSecureSessionStore: SecureSessionStore = {
  async read(): Promise<AuthSession | null> { return storedSession; },
  async write(value: AuthSession): Promise<void> { storedSession = value; },
  async clear(): Promise<void> { storedSession = null; },
};

export const mockDocumentPicker: DocumentPickerAdapter = {
  async pickArchive(): Promise<LocalSourceFile> {
    return { uri: 'mock://source/archive.zip', name: 'archive.zip', type: 'application/zip', size: 1024 };
  },
};

export const mockArtifactRetrieval: ArtifactRetrievalAdapter = {
  async open(): Promise<boolean> { return true; },
};

/** Mock telemetry deliberately discards synthetic development diagnostics. */
export const mockErrorTracking: ErrorTrackingClient = {
  captureException(): void {},
};
