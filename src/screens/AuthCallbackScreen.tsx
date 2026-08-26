import React, { useEffect } from 'react';
import { Linking, Text, View } from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { setAuthSession, setAuthStatus } from '@/app/authSlice';
import { getAuthProviderAdapter, saveSession } from '@/shared/auth/authService';
import { clearTemporaryCallbackState, consumeIntendedRoute } from '@/shared/auth/sessionStorage';

const AuthCallbackScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'AuthCallback'>>();
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        dispatch(setAuthStatus({ status: 'processingCallback' }));
        const adapter = getAuthProviderAdapter();
        if (!adapter) throw new Error('Authentication provider is not configured.');
         // React Navigation does not guarantee that provider query parameters
         // are copied into a route param. Read the actual deep link as a
         // fallback so code/state/nonce validation receives the full URL.
         const callbackUrl = route.params?.callbackUrl ?? await Linking.getInitialURL() ?? '';
        // State, nonce, code exchange, and token validation are owned by the
        // approved identity-provider adapter. The screen never authenticates
        // from callback URL values itself.
        const session = await adapter.processCallback(callbackUrl);
        await saveSession(session);
        if (!active) return;
        dispatch(setAuthSession({ token: session.accessToken, principalId: session.principalId, expiresAt: session.expiresAt, roles: session.roles, permissions: session.permissions, scope: session.scope }));
        const intended = consumeIntendedRoute();
        const path = intended ?? '';
        const match = path.match(/migrations\/([^/?#]+)(?:\/(artifacts|evidence|cancel))?/);
        const executionId = match?.[1];
        const suffix = match?.[2];
        const name = !executionId ? 'MigrationSubmission' : suffix === 'artifacts' ? 'ArtifactManifest' : suffix === 'evidence' ? 'EvidenceManifest' : suffix === 'cancel' ? 'CancelMigration' : 'ExecutionStatus';
        navigation.reset({ index: 0, routes: [{ name, params: executionId ? { executionId } : undefined }] });
      } catch {
        clearTemporaryCallbackState();
        consumeIntendedRoute();
        if (active) { dispatch(setAuthStatus({ status: 'failed', error: 'Sign-in could not be completed. Please try again.' })); navigation.replace('SignInRequired'); }
      }
    })();
    return () => { active = false; };
  }, [dispatch, navigation, route.params]);
  return <View><Text>Completing sign-in…</Text></View>;
};
export default AuthCallbackScreen;
