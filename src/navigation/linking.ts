import type { LinkingOptions } from '@react-navigation/native';
import type { RootStackParamList } from './types';
import { Linking } from 'react-native';
import { setIntendedRoute } from '@/shared/auth/sessionStorage';
import { isValidUuid } from '@/shared/utils/validators';

export const isAllowedMigrationDeepLink = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    const path = `${parsed.hostname}${parsed.pathname}`.replace(/^\/+/, '').replace(/\/$/, '');
    if (path === 'sign-in' || path === 'auth/callback' || path === 'migrations/new') return true;
    const match = path.match(/^migrations\/([^/]+)(?:\/(artifacts|evidence|cancel))?$/);
    return Boolean(match && isValidUuid(decodeURIComponent(match[1])));
  } catch { return false; }
};

const isAuthenticated = (): boolean => {
  try { return require('@/app/store').store.getState().auth.isAuthenticated; } catch { return false; }
};

/** Canonical deep-link contract for the catalogued migration screens. */
export const navigationLinking: LinkingOptions<RootStackParamList> = {
  prefixes: ['migrationtool://', ...(process.env.APP_WEB_URL ? [process.env.APP_WEB_URL] : [])],
  async getInitialURL() {
    const url = await Linking.getInitialURL();
    if (url && !isAllowedMigrationDeepLink(url)) return 'migrationtool://not-found';
    if (url && !isAuthenticated() && !/auth\/callback|sign-in/.test(url)) {
      setIntendedRoute(url);
      return 'migrationtool://sign-in';
    }
    return url;
  },
  subscribe(listener) {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      if (!isAllowedMigrationDeepLink(url)) { listener('migrationtool://not-found'); return; }
      if (!isAuthenticated() && !/auth\/callback|sign-in/.test(url)) {
        setIntendedRoute(url);
        listener('migrationtool://sign-in');
      } else listener(url);
    });
    return () => subscription.remove();
  },
  config: {
    screens: {
      SignInRequired: 'sign-in',
      AuthCallback: 'auth/callback',
      NotFound: '*',
      MigrationSubmission: 'migrations/new',
      ExecutionStatus: 'migrations/:executionId',
      ArtifactManifest: 'migrations/:executionId/artifacts',
      EvidenceManifest: 'migrations/:executionId/evidence',
      CancelMigration: 'migrations/:executionId/cancel',
    },
  },
};
