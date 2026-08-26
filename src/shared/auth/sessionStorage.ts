import type { AuthSession } from './authTypes';
import type { AuthScope } from './authTypes';

export class SecureStorageUnavailableError extends Error {
  constructor() { super('Approved secure session storage is unavailable.'); this.name = 'SecureStorageUnavailableError'; }
}

const isValidSession = (value: unknown): value is AuthSession => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<AuthSession>;
  const scope = candidate.scope as Partial<AuthScope> | null | undefined;
  return typeof candidate.accessToken === 'string' && candidate.accessToken.length > 0
    && typeof candidate.expiresAt === 'number' && Number.isFinite(candidate.expiresAt) && candidate.expiresAt > Date.now()
    && typeof candidate.principalId === 'string' && candidate.principalId.length > 0
    && Array.isArray(candidate.roles) && candidate.roles.every((item) => typeof item === 'string')
    && Array.isArray(candidate.permissions) && candidate.permissions.every((item) => typeof item === 'string')
    && (scope === undefined || scope === null || (typeof scope.tenantId === 'string' && typeof scope.projectId === 'string'));
};

export interface SecureSessionStore {
  read(): Promise<AuthSession | null>;
  write(value: AuthSession): Promise<void>;
  clear(): Promise<void>;
}

let session: AuthSession | null = null;
let intendedRoute: string | null = null;
let callbackState: string | null = null;

const memoryStore: SecureSessionStore = {
  async read(): Promise<AuthSession | null> { return session; },
  async write(value: AuthSession): Promise<void> { session = value; },
  async clear(): Promise<void> { session = null; },
};
let secureStore: SecureSessionStore | null = typeof __DEV__ !== 'undefined' && __DEV__ ? memoryStore : null;
export const setSecureSessionStore = (store: SecureSessionStore | null): void => { secureStore = store; };
const requireSecureStore = (): SecureSessionStore => {
  if (!secureStore) throw new SecureStorageUnavailableError();
  return secureStore;
};
export const secureSessionStorage = {
  read: async (): Promise<AuthSession | null> => {
    const value = await requireSecureStore().read();
    if (value === null) return null;
    if (!isValidSession(value)) { await requireSecureStore().clear(); return null; }
    return value;
  },
  write: (value: AuthSession) => requireSecureStore().write(value),
  clear: () => requireSecureStore().clear(),
};

export const setIntendedRoute = (route: string | null): void => { intendedRoute = route; };
export const consumeIntendedRoute = (): string | null => { const value = intendedRoute; intendedRoute = null; return value; };
export const setCallbackState = (value: string | null): void => { callbackState = value; };
export const consumeCallbackState = (): string | null => { const value = callbackState; callbackState = null; return value; };
export const clearTemporaryCallbackState = (): void => { callbackState = null; };
