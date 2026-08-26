import { getApplicationAvailabilityError, getProtectedWorkflowAvailabilityError } from '../hostAdapters';

describe('host adapter availability', () => {
  it('blocks protected workflows when authentication or secure storage is absent', () => {
    expect(getProtectedWorkflowAvailabilityError({ authentication: 'missing', secureStorage: 'missing', documentPicker: 'available', artifactRetrieval: 'available', errorTracking: 'available' })).toContain('authentication');
  });

  it('permits protected workflows when mandatory adapters are provided', () => {
    expect(getProtectedWorkflowAvailabilityError({ authentication: 'available', secureStorage: 'available', documentPicker: 'missing', artifactRetrieval: 'missing', errorTracking: 'missing' })).toBeNull();
  });

  it('requires error tracking for production startup only', () => {
    const status = { authentication: 'available', secureStorage: 'available', documentPicker: 'missing', artifactRetrieval: 'missing', errorTracking: 'missing' } as const;
    expect(getApplicationAvailabilityError(status, 'production')).toContain('error tracking');
    expect(getApplicationAvailabilityError(status, 'development')).toBeNull();
  });
});
