import { ensureFreshSession, logoutAndReset, refreshSession, setAuthProviderAdapter } from '../authService';
import { setSecureSessionStore } from '../sessionStorage';

const session = { accessToken: 'token', expiresAt: Date.now() + 3600000, principalId: 'principal', roles: [], permissions: [] };

describe('auth service lifecycle', () => {
  beforeEach(() => {
    setSecureSessionStore({ read: jest.fn().mockResolvedValue(null), write: jest.fn().mockResolvedValue(undefined), clear: jest.fn().mockResolvedValue(undefined) });
  });
  afterEach(() => { setAuthProviderAdapter(null); setSecureSessionStore(null); });

  it('coalesces concurrent token refreshes into one adapter call', async () => {
    const refreshSessionAdapter = jest.fn().mockResolvedValue(session);
    setAuthProviderAdapter({ startLogin: jest.fn(), processCallback: jest.fn(), refreshSession: refreshSessionAdapter, logout: jest.fn() });
    await Promise.all([refreshSession(), refreshSession()]);
    expect(refreshSessionAdapter).toHaveBeenCalledTimes(1);
  });

  it('does not refresh a session with more than one minute remaining', async () => {
    const refreshSessionAdapter = jest.fn();
    setAuthProviderAdapter({ startLogin: jest.fn(), processCallback: jest.fn(), refreshSession: refreshSessionAdapter, logout: jest.fn() });
    await expect(ensureFreshSession(session)).resolves.toBe(session);
    expect(refreshSessionAdapter).not.toHaveBeenCalled();
  });

  it('clears user-specific state and resets navigation on logout', async () => {
    const dispatch = jest.fn();
    const resetNavigation = jest.fn();
    setAuthProviderAdapter({ startLogin: jest.fn(), processCallback: jest.fn(), refreshSession: jest.fn(), logout: jest.fn() });
    await logoutAndReset(dispatch, resetNavigation);
    expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'auth/clearAuth' }));
    expect(resetNavigation).toHaveBeenCalledTimes(1);
  });
});
