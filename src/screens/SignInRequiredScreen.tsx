import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';
import { beginSignInRedirect } from '@/shared/auth/signInRedirect';
import { getAuthProviderAdapter, saveSession } from '@/shared/auth/authService';
import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { setAuthSession } from '@/app/authSlice';
import { runtimeConfiguration } from '@/shared/api/config';

/** Approved unauthenticated route; the identity provider initiates sign-in from here. */
const SignInRequiredScreen: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (runtimeConfiguration.mode === 'mock') {
      const adapter = getAuthProviderAdapter();
      if (adapter) void adapter.processCallback('migrationtool://auth/callback').then(async (session) => {
        await saveSession(session);
        dispatch(setAuthSession({ token: session.accessToken, principalId: session.principalId, expiresAt: session.expiresAt, roles: session.roles, permissions: session.permissions, scope: session.scope }));
      });
      return;
    }
    void beginSignInRedirect();
  }, [dispatch]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]} accessibilityRole="alert">
      <Text style={[styles.message, { color: theme.colors.textPrimary }]}>
        Redirecting to sign in…
      </Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Continue to sign in" onPress={() => void beginSignInRedirect()}>
        <Text style={[styles.link, { color: theme.colors.primary }]}>Continue to sign in</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  message: { textAlign: 'center' },
  link: { marginTop: 16, fontWeight: '600' },
});

export default SignInRequiredScreen;
