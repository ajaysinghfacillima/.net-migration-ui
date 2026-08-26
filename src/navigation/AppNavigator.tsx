// TR: LLD-NAV001
// Main stack navigator for the Autonomous .NET 10 Migration Tool

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator, type NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { RootStackParamList } from './types';
import { useThemeContext } from '@/app/ThemeContext';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { logoutAndReset } from '@/shared/auth/authService';
import { hasCapability } from '@/shared/auth/authorizationPolicy';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AccessGate: React.FC<{ message: string }> = ({ message }) => {
  const theme = useThemeContext();
  return (
    <View accessibilityRole="alert" style={[styles.accessGate, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.accessMessage, { color: theme.colors.textPrimary }]}>{message}</Text>
    </View>
  );
};

const NotFoundScreen: React.FC = () => {
  const theme = useThemeContext();
  return (
    <View accessibilityRole="alert" style={[styles.accessGate, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.accessMessage, { color: theme.colors.textPrimary }]}>The requested page was not found.</Text>
    </View>
  );
};

const LogoutAction: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const theme = useThemeContext();
  const [loggingOut, setLoggingOut] = React.useState(false);

  return (
    <Pressable
      disabled={loggingOut}
      onPress={() => {
        setLoggingOut(true);
        void logoutAndReset(dispatch, () => navigation.reset({ index: 0, routes: [{ name: 'SignInRequired' }] }))
          .finally(() => setLoggingOut(false));
      }}
      accessibilityRole="button"
      accessibilityLabel="Sign out"
      accessibilityState={{ disabled: loggingOut }}
      style={{ marginRight: 16, opacity: loggingOut ? 0.5 : 1 }}
    >
      <Text style={{ color: theme.colors.primary, fontWeight: '600' }}>
        {loggingOut ? 'Signing out…' : 'Sign out'}
      </Text>
    </Pressable>
  );
};

const AppNavigator: React.FC = () => {
  const theme = useThemeContext();
  const auth = useAppSelector((state) => state.auth);
  const canAccess = (capability: Parameters<typeof hasCapability>[1]) => hasCapability(auth, capability);

  return (
    <Stack.Navigator
      key={auth.isAuthenticated ? 'authenticated' : 'unauthenticated'}
      initialRouteName={auth.isAuthenticated ? 'MigrationSubmission' : 'SignInRequired'}
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }}
    >
      <Stack.Screen name="SignInRequired" getComponent={() => require('@/screens/SignInRequiredScreen').default} />
      <Stack.Screen name="AuthCallback" getComponent={() => require('@/screens/AuthCallbackScreen').default} />
      <Stack.Screen name="NotFound" component={NotFoundScreen} />
      {auth.isAuthenticated && <Stack.Group screenOptions={{ headerShown: true, headerTitle: '', headerRight: () => <LogoutAction /> }}>
        <Stack.Screen name="MigrationSubmission" getComponent={canAccess('submitMigration') ? () => require('@/screens/SCR001Screen').default : () => AccessGate.bind(null, { message: 'You are not authorised to submit migrations.' })} />
        <Stack.Screen name="ExecutionStatus" getComponent={canAccess('viewExecution') ? () => require('@/screens/SCR002Screen').default : () => AccessGate.bind(null, { message: 'You are not authorised to view migration executions.' })} />
        <Stack.Screen name="ArtifactManifest" getComponent={canAccess('viewArtifacts') ? () => require('@/screens/SCR003Screen').default : () => AccessGate.bind(null, { message: 'You are not authorised to view artifacts.' })} />
        <Stack.Screen name="EvidenceManifest" getComponent={canAccess('viewEvidence') ? () => require('@/screens/SCR004Screen').default : () => AccessGate.bind(null, { message: 'You are not authorised to view evidence.' })} />
        <Stack.Screen name="CancelMigration" getComponent={canAccess('cancelExecution') ? () => require('@/screens/SCR009Screen').default : () => AccessGate.bind(null, { message: 'You are not authorised to cancel migrations.' })} options={{ presentation: 'transparentModal', animation: 'fade' }} />
      </Stack.Group>}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  accessGate: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  accessMessage: { textAlign: 'center' },
});

export default AppNavigator;
