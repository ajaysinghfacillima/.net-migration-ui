import { navigationLinking, isAllowedMigrationDeepLink } from '../linking';

describe('deep-link allowlist', () => {
  it('rejects malformed or arbitrary migration paths', () => {
    expect(isAllowedMigrationDeepLink('migrationtool://migrations/not-a-uuid')).toBe(false);
    expect(isAllowedMigrationDeepLink('migrationtool://external.example/path')).toBe(false);
  });

  it('allows supported migration routes', () => {
    expect(isAllowedMigrationDeepLink('migrationtool://migrations/11111111-1111-4111-8111-111111111111/evidence')).toBe(true);
  });
});

describe('navigation deep-link contract', () => {
  it('maps all catalogued migration routes', () => {
    expect(navigationLinking.config?.screens).toMatchObject({
      MigrationSubmission: 'migrations/new',
      ExecutionStatus: 'migrations/:executionId',
      ArtifactManifest: 'migrations/:executionId/artifacts',
      EvidenceManifest: 'migrations/:executionId/evidence',
      CancelMigration: 'migrations/:executionId/cancel',
    });
  });
});
