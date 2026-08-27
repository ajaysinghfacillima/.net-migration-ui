import React from 'react';
import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { logoutAndReset } from '@/shared/auth/authService';
import { hasCapability } from '@/shared/auth/authorizationPolicy';

const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();
const useAppSelector = <T,>(selector: (state: RootState) => T): T => useSelector(selector);

export function AppShell(): React.ReactElement {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  return <div className="app-shell"><header className="topbar"><Link className="brand" to="/migrations/new">Migration Tool</Link><nav><Link to="/migrations/new">New migration</Link>{auth.isAuthenticated && <button className="link-button" onClick={() => void logoutAndReset(dispatch, () => navigate('/sign-in', { replace: true }))}>Sign out</button>}</nav></header><main className="page"><Outlet /></main></div>;
}

export function ProtectedRoute({ capability, children }: { capability?: Parameters<typeof hasCapability>[1]; children: React.ReactElement }): React.ReactElement {
  const auth = useAppSelector((state) => state.auth);
  if (!auth.isAuthenticated) return <Navigate to="/sign-in" replace />;
  if (capability && !hasCapability(auth, capability)) return <section className="panel"><h1>Access denied</h1><p>You are not authorised to access this workflow.</p></section>;
  return children;
}
