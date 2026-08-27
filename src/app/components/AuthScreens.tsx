import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store';
import { setAuthSession, setAuthStatus } from '../authSlice';
import { saveSession, getAuthProviderAdapter } from '@/shared/auth/authService';
import { beginSignInRedirect } from '@/shared/auth/signInRedirect';
import { runtimeConfiguration } from '@/shared/api/config';
import type { AuthSession } from '@/shared/auth/authTypes';

const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();

const toAuthState = (session: AuthSession) => ({ token: session.accessToken, principalId: session.principalId, expiresAt: session.expiresAt, roles: session.roles, permissions: session.permissions, scope: session.scope });

export function SignIn(): React.ReactElement {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [signingIn, setSigningIn] = useState(false);
  const handleSignIn = async (): Promise<void> => {
    setSigningIn(true);
    try {
      if (runtimeConfiguration.mode === 'mock') {
        const adapter = getAuthProviderAdapter();
        if (!adapter) throw new Error('No sign-in provider is configured.');
        const session = await adapter.processCallback('web://auth/callback');
        await saveSession(session);
        dispatch(setAuthSession(toAuthState(session)));
        navigate('/migrations/new', { replace: true });
      } else await beginSignInRedirect();
    } catch {
      dispatch(setAuthStatus({ status: 'failed', error: 'Sign-in could not be completed.' }));
    } finally { setSigningIn(false); }
  };
  useEffect(() => { if (runtimeConfiguration.mode !== 'mock') void beginSignInRedirect(); }, []);
  return <section className="auth-card panel"><h1>Sign in required</h1><p>Redirecting to the approved identity provider.</p><button className="primary" disabled={signingIn} onClick={() => void handleSignIn()}>{signingIn ? 'Signing in…' : 'Continue to sign in'}</button></section>;
}

export function AuthCallback(): React.ReactElement {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    const adapter = getAuthProviderAdapter();
    if (!adapter) return;
    void adapter.processCallback(window.location.href).then(async (session) => { await saveSession(session); dispatch(setAuthSession(toAuthState(session))); navigate('/migrations/new', { replace: true }); }).catch(() => { dispatch(setAuthStatus({ status: 'failed', error: 'Sign-in could not be completed.' })); navigate('/sign-in', { replace: true }); });
  }, [dispatch, navigate]);
  return <section className="panel"><h1>Completing sign-in…</h1></section>;
}
