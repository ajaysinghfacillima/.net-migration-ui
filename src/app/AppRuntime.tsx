import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import { setAuthSession, setAuthStatus } from './authSlice';
import { restoreSession } from '@/shared/auth/authService';
import { configurationError } from '@/shared/api/config';
import { registerHostAdapters } from '@/shared/integrations/hostAdapters';

registerHostAdapters();

export function AppRuntime({ children }: { children: React.ReactNode }): React.ReactElement {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    restoreSession().then((session) => {
      if (session) store.dispatch(setAuthSession({ token: session.accessToken, principalId: session.principalId, expiresAt: session.expiresAt, roles: session.roles, permissions: session.permissions, scope: session.scope }));
      else store.dispatch(setAuthStatus({ status: 'unauthenticated' }));
    }).finally(() => setReady(true));
  }, []);

  if (configurationError) return <div className="app-error">{configurationError}</div>;
  if (!ready) return <div className="app-error">Loading application…</div>;
  return <Provider store={store}><PersistGate loading={null} persistor={persistor}>{children}</PersistGate></Provider>;
}
