// API configuration for the Autonomous .NET 10 Migration Tool

import appMetadata from '../../../app.json';

export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  defaultHeaders: Record<string, string>;
  retryAttempts: number;
  retryDelayMs: number;
}

export type RuntimeMode = 'mock' | 'development' | 'test' | 'production';

export interface RuntimeConfiguration {
  mode: RuntimeMode;
  apiBaseUrl: string;
  identityProviderUrl: string;
  identityProviderClientId: string;
  identityProviderRedirectUri: string;
  artifactRetrievalHost: string;
  apiTimeoutMs: number;
  uploadTimeoutMs: number;
  apiRetryAttempts: number;
  allowMockAdapters: boolean;
  apiVersion: string;
}

export type RetryPolicy = 'none' | 'readOnly' | 'idempotent';
export interface ApiRequestPolicy {
  requiresAuth: boolean;
  expectedStatus: number | number[];
  timeoutMs: number;
  retryPolicy: RetryPolicy;
  requestContentType?: 'json' | 'multipart' | 'none';
  responseContentType?: 'json' | 'empty';
  /** .NET 10 APIs must echo the negotiated version for versioned endpoints. */
  requireApiVersion?: boolean;
}

interface RuntimeExtra {
  mode?: RuntimeMode;
  apiBaseUrl?: string;
  identityProviderUrl?: string;
  identityProviderSignInUrl?: string;
  identityProviderClientId?: string;
  identityProviderRedirectUri?: string;
  uploadTimeoutMs?: number;
  artifactRetrievalHost?: string;
  apiTimeoutMs?: number;
  apiRetryAttempts?: number;
  allowMockAdapters?: boolean;
  apiVersion?: string;
}

declare global {
  // Set by an approved native host before the JavaScript bundle is evaluated.
  var __MIGRATION_RUNTIME_CONFIGURATION__: Partial<RuntimeExtra> | undefined;
}

const runtimeExtra = (() => {
  return (appMetadata as { extra?: RuntimeExtra }).extra ?? {};
})();
const nativeRuntime = globalThis.__MIGRATION_RUNTIME_CONFIGURATION__ ?? {};
// Precedence: approved native injection, build-time configuration, then app/test profile.
const configuredMode = (nativeRuntime.mode || process.env.APP_MODE || runtimeExtra.mode || 'production') as RuntimeMode;
const configuredApiBaseUrl = nativeRuntime.apiBaseUrl || process.env.API_BASE_URL || runtimeExtra.apiBaseUrl || '';
const configuredIdentityProviderUrl = nativeRuntime.identityProviderUrl || process.env.IDENTITY_PROVIDER_URL || runtimeExtra.identityProviderUrl || '';
const configuredIdentityProviderClientId = nativeRuntime.identityProviderClientId || process.env.IDENTITY_PROVIDER_CLIENT_ID || runtimeExtra.identityProviderClientId || '';
const configuredIdentityProviderRedirectUri = nativeRuntime.identityProviderRedirectUri || process.env.IDENTITY_PROVIDER_REDIRECT_URI || runtimeExtra.identityProviderRedirectUri || '';

const isValidUrl = (value: string, requireHttps: boolean): boolean => {
  try {
    const url = new URL(value);
    return (!requireHttps || url.protocol === 'https:') && !/example\.com|^localhost$|^127\.0\.0\.1$|^::1$/i.test(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
};

const isKnownMode = (value: string): value is RuntimeMode => ['mock', 'development', 'test', 'production'].includes(value);
const isPositiveNumber = (value: number): boolean => Number.isFinite(value) && value > 0;
const requiresExternalConfig = configuredMode !== 'mock';
const mockAllowed = configuredMode === 'mock' || configuredMode === 'test';

export const runtimeConfiguration: RuntimeConfiguration = {
  mode: isKnownMode(configuredMode) ? configuredMode : 'production',
  apiBaseUrl: configuredApiBaseUrl,
  identityProviderUrl: configuredIdentityProviderUrl,
  identityProviderClientId: configuredIdentityProviderClientId,
  identityProviderRedirectUri: configuredIdentityProviderRedirectUri,
  artifactRetrievalHost: nativeRuntime.artifactRetrievalHost || process.env.ARTIFACT_RETRIEVAL_HOST || runtimeExtra.artifactRetrievalHost || '',
  apiTimeoutMs: Number(nativeRuntime.apiTimeoutMs || process.env.API_TIMEOUT_MS || runtimeExtra.apiTimeoutMs || 30000),
  uploadTimeoutMs: Number(nativeRuntime.uploadTimeoutMs || process.env.UPLOAD_TIMEOUT_MS || runtimeExtra.uploadTimeoutMs || 120000),
  apiRetryAttempts: Number(nativeRuntime.apiRetryAttempts || process.env.API_RETRY_ATTEMPTS || runtimeExtra.apiRetryAttempts || 2),
  allowMockAdapters: mockAllowed,
  apiVersion: nativeRuntime.apiVersion || process.env.API_VERSION || runtimeExtra.apiVersion || '2026-01',
};

export const validateRuntimeConfiguration = (configuration: RuntimeConfiguration): string | null => {
  if (!isKnownMode(configuration.mode)) return 'The application runtime mode is invalid.';
  if (!/^[0-9]{4}-[0-9]{2}$/.test(configuration.apiVersion)) return 'The application API version is invalid.';
  if (!isPositiveNumber(configuration.apiTimeoutMs) || !isPositiveNumber(configuration.uploadTimeoutMs) || !Number.isInteger(configuration.apiRetryAttempts) || configuration.apiRetryAttempts < 0) return 'The application timeout or retry configuration is invalid.';
  if (configuration.mode === 'production' && (!isValidUrl(configuration.apiBaseUrl, true) || !isValidUrl(configuration.identityProviderUrl, true) || !configuration.identityProviderClientId || !isValidUrl(configuration.identityProviderRedirectUri, true) || !isValidUrl(configuration.artifactRetrievalHost, true) || configuration.allowMockAdapters)) return 'Production configuration is invalid or permits mock adapters.';
  if (requiresExternalConfig && (!configuration.apiBaseUrl || !configuration.identityProviderUrl || !configuration.identityProviderClientId || !configuration.identityProviderRedirectUri)) return 'Required runtime configuration is missing.';
  if (configuration.mode !== 'mock' && configuration.apiBaseUrl && !isValidUrl(configuration.apiBaseUrl, configuration.mode === 'production')) return 'The configured API URL is invalid.';
  return null;
};

// Vite defines this flag per build mode. Tests and non-browser consumers keep
// the secure default and therefore require explicit non-mock configuration.
const isReleaseRuntime = typeof __WEB_DEV__ === 'undefined' ? true : !__WEB_DEV__;
export const configurationError: string | null = isReleaseRuntime && runtimeConfiguration.mode === 'mock'
  ? 'Mock runtime configuration cannot be packaged into a production build.'
  : validateRuntimeConfiguration(runtimeConfiguration);

const getBaseUrl = (): string => {
  if (runtimeConfiguration.mode === 'mock') return 'mock://migrationtool';
  const configured = configuredApiBaseUrl;
  if (configurationError) {
    return '';
  }
  return configured!.replace(/\/api\/?$/, '');
};

export const apiConfig: ApiConfig = {
  baseUrl: getBaseUrl(),
  timeout: runtimeConfiguration.apiTimeoutMs,
  defaultHeaders: {
    Accept: 'application/json',
  },
  retryAttempts: runtimeConfiguration.apiRetryAttempts,
  retryDelayMs: 500,
};

export const identityProviderConfig = {
  issuerUrl: configuredIdentityProviderUrl,
  signInUrl: nativeRuntime.identityProviderSignInUrl || process.env.IDENTITY_PROVIDER_SIGN_IN_URL || runtimeExtra.identityProviderSignInUrl || '',
  clientId: configuredIdentityProviderClientId,
  redirectUri: configuredIdentityProviderRedirectUri,
};

export const uploadConfig = { timeoutMs: runtimeConfiguration.uploadTimeoutMs };
export const artifactRetrievalHost = runtimeConfiguration.artifactRetrievalHost;

export const getFullUrl = (path: string): string => {
  const base = apiConfig.baseUrl.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return `${base}/${cleanPath}`;
};
