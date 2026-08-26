import { getCapabilities, hasCapability } from '../authorizationPolicy';
import type { AuthState } from '@/app/authSlice';

const auth = (overrides: Partial<AuthState> = {}): AuthState => ({
  token: 'token', principalId: 'principal', roles: [], permissions: [], isAuthenticated: true, scope: null, ...overrides,
});

describe('authorization policy', () => {
  it('normalizes approved role names and denies unknown roles', () => {
    expect(hasCapability(auth({ roles: ['authorised operations role'] }), 'viewArtifacts')).toBe(true);
    expect(hasCapability(auth({ roles: ['Unknown Role'] }), 'viewArtifacts')).toBe(false);
  });

  it('uses backend workflow capability for cancellation', () => {
    expect(hasCapability(auth({ roles: ['Execution Owner'] }), 'cancelExecution', { canCancel: false, canViewArtifacts: false, canViewEvidence: false })).toBe(false);
    expect(hasCapability(auth({ roles: [] }), 'cancelExecution', { canCancel: true, canViewArtifacts: false, canViewEvidence: false })).toBe(true);
  });

  it('denies every capability when unauthenticated', () => {
    expect(getCapabilities(auth({ isAuthenticated: false, token: null }))).toEqual({ submitMigration: false, viewExecution: false, viewArtifacts: false, viewEvidence: false, cancelExecution: false });
  });
});
