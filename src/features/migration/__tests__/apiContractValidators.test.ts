import {
  validateApi003CancellationData,
  validateApi006LocalSourceUpload,
  validateApi005EvidenceManifest,
  validateSubmissionOptions,
} from '../types';

describe('migration API contract validators', () => {
  it('accepts only a structurally valid API_003 acceptance response', () => {
    expect(validateApi003CancellationData({
      executionId: '11111111-1111-4111-8111-111111111111', state: 'Submitted',
      cancellationRequestedAt: '2026-01-01T00:00:00.000Z', traceId: 'trace-1',
    })).toBe(true);
    expect(validateApi003CancellationData({ executionId: 'not-a-uuid', state: 'Cancelled' })).toBe(false);
  });

  it('rejects local-path and malformed API_006 source references', () => {
    expect(validateApi006LocalSourceUpload({ sourceReference: 'migration-source://opaque-id', expiresAtUtc: '2027-01-01T00:00:00.000Z' })).toBe(true);
    expect(validateApi006LocalSourceUpload({ sourceReference: 'file:///private/archive.zip' })).toBe(false);
    expect(validateApi006LocalSourceUpload({ sourceReference: 'C:\\archive.zip' })).toBe(false);
  });

  it('validates an optional governance object in API_007 options', () => {
    expect(validateSubmissionOptions({ sourceProviders: [], profiles: [], credentialReferences: [], governance: { entityId: 'source', entityType: 'Source', scope: 'tenant/project', approved: true, authorized: true, profileIds: [], providerTypes: [], version: '1', validUntilUtc: 'not-a-date', rejectionCode: null } })).toBe(false);
  });

  it('rejects unsafe API_005 retrieval references', () => {
    const manifest = {
      executionId: '11111111-1111-4111-8111-111111111111', terminalState: 'Completed' as const,
      evidenceManifestId: 'manifest-1', repositoryFingerprint: 'sha256:11111111',
      executionProfile: { profileId: 'profile-1', version: '1', integrityHash: 'sha256:11111111' },
      integrity: { manifestHash: 'sha256:11111111', hashAlgorithm: 'SHA-256' }, traceId: 'trace-1',
      evidenceItems: [{ evidenceType: 'Summary', description: 'Summary', integrityHash: 'sha256:11111111', createdAtUtc: '2026-01-01T00:00:00.000Z', restrictedRetrievalReference: 'ref-ev-001' }],
    };
    expect(validateApi005EvidenceManifest(manifest)).toBeNull();
    expect(validateApi005EvidenceManifest({ ...manifest, evidenceItems: [{ ...manifest.evidenceItems[0], restrictedRetrievalReference: 'javascript:alert(1)' }] })).toBeTruthy();
    expect(validateApi005EvidenceManifest({ ...manifest, evidenceItems: [{ ...manifest.evidenceItems[0], restrictedRetrievalReference: 'https://user:password@example.test/evidence' }] })).toBeTruthy();
  });
});
