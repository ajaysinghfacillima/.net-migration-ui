// Auth state management

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthStatus } from '@/shared/auth/authTypes';
import type { AuthScope } from '@/shared/auth/authTypes';

export interface AuthState {
  token: string | null;
  principalId: string | null;
  roles: string[];
  isAuthenticated: boolean;
  status?: AuthStatus;
  expiresAt?: number | null;
  permissions?: string[];
  error?: string | null;
  scope?: AuthScope | null;
}

const initialState: AuthState = {
  token: null,
  principalId: null,
  roles: [],
  isAuthenticated: false,
  status: 'unknown',
  expiresAt: null,
  permissions: [],
  error: null,
  scope: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthToken(
      state,
      action: PayloadAction<{ token: string; principalId: string }>,
    ) {
      state.token = action.payload.token;
      state.principalId = action.payload.principalId;
      state.isAuthenticated = true;
      state.status = 'authenticated';
      state.expiresAt = null;
    },
    clearAuth() {
      return initialState;
    },
    setRoles(state, action: PayloadAction<string[]>) {
      state.roles = action.payload;
    },
    setAuthSession(state, action: PayloadAction<{ token: string; principalId: string; expiresAt: number; roles: string[]; permissions: string[]; scope?: AuthScope }>) {
      state.token = action.payload.token; state.principalId = action.payload.principalId;
      state.expiresAt = action.payload.expiresAt; state.roles = action.payload.roles;
      state.permissions = action.payload.permissions; state.isAuthenticated = true;
      state.scope = action.payload.scope ?? null;
      state.status = 'authenticated'; state.error = null;
    },
    setAuthStatus(state, action: PayloadAction<{ status: AuthStatus; error?: string | null }>) {
      state.status = action.payload.status; state.error = action.payload.error ?? null;
    },
  },
});

export const { setAuthToken, setAuthSession, setAuthStatus, clearAuth, setRoles } = authSlice.actions;

export default authSlice.reducer;
