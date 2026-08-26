import reducer, {
  setAuthToken,
  clearAuth,
  setRoles,
  AuthState,
} from '../authSlice';

describe('authSlice', () => {
  it('has correct initial state', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      token: null,
      principalId: null,
      roles: [],
      isAuthenticated: false,
      status: 'unknown',
      expiresAt: null,
      permissions: [],
      scope: null,
      error: null,
    });
  });

  it('sets token and principalId on setAuthToken', () => {
    const state = reducer(
      undefined,
      setAuthToken({ token: 'jwt-token-123', principalId: 'user-abc' }),
    );
    expect(state.token).toBe('jwt-token-123');
    expect(state.principalId).toBe('user-abc');
    expect(state.isAuthenticated).toBe(true);
  });

  it('replaces existing token on setAuthToken', () => {
    const prevState: AuthState = {
      token: 'old-token',
      principalId: 'old-user',
      roles: ['admin'],
      isAuthenticated: true,
    };
    const state = reducer(
      prevState,
      setAuthToken({ token: 'new-token', principalId: 'new-user' }),
    );
    expect(state.token).toBe('new-token');
    expect(state.principalId).toBe('new-user');
    expect(state.isAuthenticated).toBe(true);
    // roles should remain unchanged
    expect(state.roles).toEqual(['admin']);
  });

  it('resets all state on clearAuth', () => {
    const prevState: AuthState = {
      token: 'some-token',
      principalId: 'some-user',
      roles: ['admin', 'operator'],
      isAuthenticated: true,
    };
    const state = reducer(prevState, clearAuth());
    expect(state).toEqual({
      token: null,
      principalId: null,
      roles: [],
      isAuthenticated: false,
      status: 'unknown',
      expiresAt: null,
      permissions: [],
      scope: null,
      error: null,
    });
  });

  it('sets roles on setRoles', () => {
    const state = reducer(
      undefined,
      setRoles(['admin', 'migration-operator']),
    );
    expect(state.roles).toEqual(['admin', 'migration-operator']);
  });

  it('replaces existing roles on setRoles', () => {
    const prevState: AuthState = {
      token: 'token',
      principalId: 'user',
      roles: ['old-role'],
      isAuthenticated: true,
    };
    const state = reducer(prevState, setRoles(['new-role']));
    expect(state.roles).toEqual(['new-role']);
  });

  it('can set empty roles array', () => {
    const prevState: AuthState = {
      token: 'token',
      principalId: 'user',
      roles: ['admin'],
      isAuthenticated: true,
    };
    const state = reducer(prevState, setRoles([]));
    expect(state.roles).toEqual([]);
  });
});
