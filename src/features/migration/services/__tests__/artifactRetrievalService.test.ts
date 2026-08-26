import { openArtifactReference, setArtifactRetrievalAdapter } from '../artifactRetrievalService';

const executionId = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';

describe('artifact retrieval boundary', () => {
  beforeEach(() => setArtifactRetrievalAdapter({ open: jest.fn().mockResolvedValue(true) }));
  afterEach(() => setArtifactRetrievalAdapter(null));

  it('rejects arbitrary HTTPS references when no approved host is configured', async () => {
    await expect(openArtifactReference('https://unapproved.invalid/artifact', { executionId, artifactId: 'artifact-1' })).resolves.toBe(false);
  });

  it('allows opaque host-approved references', async () => {
    await expect(openArtifactReference('migrationtool://artifact/artifact-1', { executionId, artifactId: 'artifact-1' })).resolves.toBe(true);
  });

  it('rejects embedded credentials', async () => {
    await expect(openArtifactReference('https://user:password@unapproved.invalid/artifact', { executionId, artifactId: 'artifact-1' })).resolves.toBe(false);
  });

  it('rejects private-network HTTPS references', async () => {
    await expect(openArtifactReference('https://192.168.1.10/artifact', { executionId, artifactId: 'artifact-1' })).resolves.toBe(false);
  });
});
