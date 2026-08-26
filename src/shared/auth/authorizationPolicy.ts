import type { AuthState } from '@/app/authSlice';
import type { Capability, WorkflowCapabilities } from './authTypes';

const normalize = (value: string): string => value.trim().toLowerCase().replace(/[\s_-]+/g, '');

const roleCapabilities: Record<string, readonly Capability[]> = {
  authorisedrequestor: ['submitMigration', 'viewExecution', 'viewArtifacts', 'viewEvidence'],
  executionowner: ['viewExecution', 'cancelExecution'],
  authorisedoperationsrole: ['viewExecution', 'viewArtifacts', 'viewEvidence', 'cancelExecution'],
  authorisedauditrole: ['viewExecution', 'viewArtifacts', 'viewEvidence'],
};

const permissionCapabilities: Record<string, Capability> = {
  submitmigration: 'submitMigration',
  viewexecution: 'viewExecution',
  viewartifacts: 'viewArtifacts',
  viewevidence: 'viewEvidence',
  cancelexecution: 'cancelExecution',
};

export const hasCapability = (
  auth: Pick<AuthState, 'isAuthenticated' | 'roles' | 'permissions'>,
  capability: Capability,
  workflow?: WorkflowCapabilities | null,
): boolean => {
  if (!auth.isAuthenticated) return false;
  if (capability === 'cancelExecution' && workflow) return workflow.canCancel === true;
  const roleGranted = auth.roles.some((role) => roleCapabilities[normalize(role)]?.includes(capability));
  const permissionGranted = auth.permissions?.some((permission) => permissionCapabilities[normalize(permission)] === capability) ?? false;
  return roleGranted || permissionGranted;
};

export const getCapabilities = (
  auth: Pick<AuthState, 'isAuthenticated' | 'roles' | 'permissions'>,
  workflow?: WorkflowCapabilities | null,
): Readonly<Record<Capability, boolean>> => ({
  submitMigration: hasCapability(auth, 'submitMigration', workflow),
  viewExecution: hasCapability(auth, 'viewExecution', workflow),
  viewArtifacts: hasCapability(auth, 'viewArtifacts', workflow),
  viewEvidence: hasCapability(auth, 'viewEvidence', workflow),
  cancelExecution: hasCapability(auth, 'cancelExecution', workflow),
});
