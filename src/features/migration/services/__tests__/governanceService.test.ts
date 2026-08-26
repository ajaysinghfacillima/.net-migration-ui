import { validateGovernanceApi } from '../../api/migrationApi';
import { validateGovernance } from '../governanceService';

jest.mock('../../api/migrationApi', () => ({ validateGovernanceApi: jest.fn() }));
const mockValidate = validateGovernanceApi as jest.MockedFunction<typeof validateGovernanceApi>;

const result = { entityId: 'source-1', entityType: 'Source', scope: 'tenant/project', approved: true, authorized: true, profileIds: ['profile-1'], providerTypes: ['github'], version: 'v1', validUntilUtc: new Date(Date.now() + 60000).toISOString(), rejectionCode: null };

describe('governance validation', () => {
  beforeEach(() => jest.clearAllMocks());

  it('accepts a current approved result matching provider and profile', async () => {
    mockValidate.mockResolvedValue({ success: true, data: result, error: null, status: 200, traceId: 'trace' });
    await expect(validateGovernance('github', 'profile-1', '1', 'corr')).resolves.toMatchObject({ valid: true });
  });

  it('rejects expired or unauthorized governance results', async () => {
    mockValidate.mockResolvedValue({ success: true, data: { ...result, authorized: false, validUntilUtc: new Date(Date.now() - 1).toISOString() }, error: null, status: 200, traceId: 'trace' });
    await expect(validateGovernance('github', 'profile-1', '1', 'corr')).resolves.toMatchObject({ valid: false });
  });

  it('rejects a governance result from another project scope', async () => {
    mockValidate.mockResolvedValue({ success: true, data: result, error: null, status: 200, traceId: 'trace' });
    await expect(validateGovernance('github', 'profile-1', '1', 'corr', { tenantId: 'other', projectId: 'project' })).resolves.toMatchObject({ valid: false });
  });
});
