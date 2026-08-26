import type { AuthProviderAdapter, AuthSession } from './authTypes';
import { secureSessionStorage } from './sessionStorage';
import { abortAllApiRequests } from '@/shared/api/apiCaller';
import { clearAuth } from '@/app/authSlice';
import { clearMigrationState, clearExecutionStatus, clearCancellationState, clearArtifactState, clearEvidenceState, clearSubmissionOptions } from '@/features/migration/store';

let adapter: AuthProviderAdapter | null = null;
let refreshPromise: Promise<AuthSession> | null = null;

export const setAuthProviderAdapter = (next: AuthProviderAdapter | null): void => { adapter = next; };
export const getAuthProviderAdapter = (): AuthProviderAdapter | null => adapter;
export const startLogin = async (returnPath?: string): Promise<void> => {
  if (!adapter) throw new Error('Authentication provider is not configured.');
  await adapter.startLogin(returnPath);
};
export const restoreSession = async (): Promise<AuthSession | null> => secureSessionStorage.read();
export const saveSession = async (session: AuthSession): Promise<void> => secureSessionStorage.write(session);
export const clearSession = async (): Promise<void> => secureSessionStorage.clear();
export const logout = async (): Promise<void> => {
  abortAllApiRequests();
  try {
    await adapter?.logout();
  } catch {
    // Local logout must still complete if the provider is unavailable. The
    // session is cleared below and the host can reconcile revocation later.
  } finally {
    await clearSession();
  }
};
export const logoutAndReset = async (dispatch: (action: unknown) => unknown, resetNavigation: () => void): Promise<void> => {
  try {
    await logout();
  } finally {
    dispatch(clearMigrationState());
    dispatch(clearExecutionStatus());
    dispatch(clearCancellationState());
    dispatch(clearArtifactState());
    dispatch(clearEvidenceState());
    dispatch(clearSubmissionOptions());
    dispatch(clearAuth());
    dispatch({ type: 'auth/setAuthStatus', payload: { status: 'unauthenticated' } });
    resetNavigation();
  }
};
export const refreshSession = async (): Promise<AuthSession> => {
  if (!adapter) throw new Error('Authentication provider is not configured.');
  if (!refreshPromise) refreshPromise = adapter.refreshSession().finally(() => { refreshPromise = null; });
  const session = await refreshPromise;
  await saveSession(session);
  return session;
};
export const ensureFreshSession = async (session: AuthSession): Promise<AuthSession> => {
  if (session.expiresAt - Date.now() > 60_000) return session;
  return refreshSession();
};
