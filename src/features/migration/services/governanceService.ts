import type { GovernanceValidationResult, SourceProviderType } from '../types';
import type { AuthScope } from '@/shared/auth/authTypes';
import { validateGovernanceApi } from '../api/migrationApi';
import { validateGovernanceResult } from '../types';

export const validateGovernance = async (
  providerType: SourceProviderType,
  profileId: string,
  profileVersion: string,
  correlationId: string,
  activeScope?: AuthScope | null,
  signal?: AbortSignal,
): Promise<{ valid: boolean; data: GovernanceValidationResult | null; message: string }> => {
  const response = await validateGovernanceApi({ providerType, profileId, profileVersion }, correlationId, signal);
  if (response.error?.code === 'ABORTED') return { valid: false, data: null, message: 'Governance validation was cancelled.' };
  if (!response.success || !response.data || !validateGovernanceResult(response.data)) return { valid: false, data: null, message: response.error?.message ?? 'The governance validation response is invalid.' };
  const current = Date.parse(response.data.validUntilUtc);
  const expectedScope = activeScope ? `${activeScope.tenantId}/${activeScope.projectId}` : null;
  if (!response.data.approved || !response.data.authorized || current <= Date.now() || !response.data.profileIds.includes(profileId) || !response.data.providerTypes.includes(providerType) || (expectedScope !== null && response.data.scope !== expectedScope)) {
    return { valid: false, data: response.data, message: 'The selected source and execution profile are no longer approved for this request.' };
  }
  return { valid: true, data: response.data, message: '' };
};
