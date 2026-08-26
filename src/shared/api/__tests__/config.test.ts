import { validateRuntimeConfiguration, type RuntimeConfiguration } from '../config';

const productionConfiguration: RuntimeConfiguration = {
  mode: 'production',
  apiBaseUrl: 'https://api.contoso.net',
  identityProviderUrl: 'https://identity.contoso.net',
  identityProviderClientId: 'migration-mobile',
  identityProviderRedirectUri: 'https://identity.contoso.net/callback',
  artifactRetrievalHost: 'https://artifacts.contoso.net',
  apiTimeoutMs: 30000,
  uploadTimeoutMs: 120000,
  apiRetryAttempts: 2,
  allowMockAdapters: false,
  apiVersion: '2026-01',
};

describe('validateRuntimeConfiguration', () => {
  it('accepts a complete HTTPS production configuration', () => {
    expect(validateRuntimeConfiguration(productionConfiguration)).toBeNull();
  });

  it('rejects production localhost and mock adapters', () => {
    expect(validateRuntimeConfiguration({ ...productionConfiguration, apiBaseUrl: 'https://localhost:5001' })).toBeTruthy();
    expect(validateRuntimeConfiguration({ ...productionConfiguration, allowMockAdapters: true })).toBeTruthy();
  });

  it('rejects an unsupported API version', () => {
    expect(validateRuntimeConfiguration({ ...productionConfiguration, apiVersion: 'v1' })).toBeTruthy();
  });

  it('rejects production without an approved artifact retrieval host', () => {
    expect(validateRuntimeConfiguration({ ...productionConfiguration, artifactRetrievalHost: '' })).toBeTruthy();
    expect(validateRuntimeConfiguration({ ...productionConfiguration, artifactRetrievalHost: 'https://localhost' })).toBeTruthy();
  });
});
