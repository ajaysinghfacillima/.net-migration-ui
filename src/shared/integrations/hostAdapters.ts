import type { AuthProviderAdapter } from '@/shared/auth/authTypes';
import { setAuthProviderAdapter } from '@/shared/auth/authService';
import { setSecureSessionStore, type SecureSessionStore } from '@/shared/auth/sessionStorage';
import { setDocumentPickerAdapter, type DocumentPickerAdapter } from '@/features/migration/services/localUploadService';
import { setArtifactRetrievalAdapter, type ArtifactRetrievalAdapter } from '@/features/migration/services/artifactRetrievalService';
import { setErrorTrackingClient, type ErrorTrackingClient } from '@/shared/observability/errorTracker';
import { runtimeConfiguration } from '@/shared/api/config';
import { mockAuthAdapter, mockSecureSessionStore, mockDocumentPicker, mockArtifactRetrieval, mockErrorTracking } from './mockAdapters';

export interface HostAdapters {
  auth?: AuthProviderAdapter;
  secureSessionStore?: SecureSessionStore;
  documentPicker?: DocumentPickerAdapter;
  artifactRetrieval?: ArtifactRetrievalAdapter;
  errorTracking?: ErrorTrackingClient;
}

export type AdapterAvailability = 'available' | 'missing' | 'failed';
export interface HostAdapterStatus {
  authentication: AdapterAvailability;
  secureStorage: AdapterAvailability;
  documentPicker: AdapterAvailability;
  artifactRetrieval: AdapterAvailability;
  errorTracking: AdapterAvailability;
}

export let hostAdapterStatus: HostAdapterStatus = {
  authentication: 'missing', secureStorage: 'missing', documentPicker: 'missing', artifactRetrieval: 'missing', errorTracking: 'missing',
};

/** Authentication and secure storage are required before protected navigation. */
export const getProtectedWorkflowAvailabilityError = (status: HostAdapterStatus = hostAdapterStatus): string | null => {
  const unavailable = [
    status.authentication !== 'available' ? 'authentication' : null,
    status.secureStorage !== 'available' ? 'secure session storage' : null,
  ].filter((value): value is string => value !== null);
  return unavailable.length
    ? `Protected workflows are unavailable because ${unavailable.join(' and ')} is not configured.`
    : null;
};

/** Production startup requires observability in addition to protected-workflow adapters. */
export const getApplicationAvailabilityError = (
  status: HostAdapterStatus = hostAdapterStatus,
  mode: typeof runtimeConfiguration.mode = runtimeConfiguration.mode,
): string | null => {
  const protectedWorkflowError = getProtectedWorkflowAvailabilityError(status);
  if (protectedWorkflowError) return protectedWorkflowError;
  if (mode === 'production' && status.errorTracking !== 'available') {
    return 'The application is unavailable because error tracking is not configured for production.';
  }
  return null;
};

declare global {
  // The native/host shell may assign this before importing the application.
  // No provider, storage, native, or telemetry vendor is embedded here.
  var __MIGRATION_HOST_ADAPTERS__: HostAdapters | undefined;
}

/** Registers only host-supplied approved adapters before application startup. */
export const registerHostAdapters = (adapters: HostAdapters | undefined = globalThis.__MIGRATION_HOST_ADAPTERS__): HostAdapterStatus => {
  const registered = runtimeConfiguration.mode === 'mock' && runtimeConfiguration.allowMockAdapters
    ? { ...adapters, auth: adapters?.auth ?? mockAuthAdapter, secureSessionStore: adapters?.secureSessionStore ?? mockSecureSessionStore, documentPicker: adapters?.documentPicker ?? mockDocumentPicker, artifactRetrieval: adapters?.artifactRetrieval ?? mockArtifactRetrieval, errorTracking: adapters?.errorTracking ?? mockErrorTracking }
    : adapters;
  setAuthProviderAdapter(registered?.auth ?? null);
  setSecureSessionStore(registered?.secureSessionStore ?? null);
  setDocumentPickerAdapter(registered?.documentPicker ?? null);
  setArtifactRetrievalAdapter(registered?.artifactRetrieval ?? null);
  setErrorTrackingClient(registered?.errorTracking ?? null);
  hostAdapterStatus = {
    authentication: registered?.auth ? 'available' : 'missing',
    secureStorage: registered?.secureSessionStore ? 'available' : 'missing',
    documentPicker: registered?.documentPicker ? 'available' : 'missing',
    artifactRetrieval: registered?.artifactRetrieval ? 'available' : 'missing',
    errorTracking: registered?.errorTracking ? 'available' : 'missing',
  };
  return hostAdapterStatus;
};
