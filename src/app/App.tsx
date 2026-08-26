// TR: LLD-APP001
// Root application component for the Autonomous .NET 10 Migration Tool

import React from 'react';
import { Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import { store, persistor, RootState } from '@/app/store';
import { ThemeProvider } from '@/app/ThemeContext';
import { AppNavigator } from '@/navigation';
import { navigationLinking } from '@/navigation/linking';
import { lightTheme, darkTheme } from '@/shared/styles/theme';
import { AppErrorBoundary } from '@/shared/ui';
import { restoreSession } from '@/shared/auth/authService';
import { configurationError } from '@/shared/api/config';
import { getApplicationAvailabilityError, registerHostAdapters } from '@/shared/integrations/hostAdapters';

// Host adapters must be available before session restoration and navigation
// initialization. The effect below repeats registration for hot reloads.
registerHostAdapters();
import { setAuthSession, setAuthStatus } from '@/app/authSlice';

/**
 * Inner component that has access to Redux state for theming the NavigationContainer.
 */
const AppContent: React.FC = () => {
  const themeMode = useSelector(
    (state: RootState) => state.preferences.themeMode,
  );

  const theme = themeMode === 'dark' ? darkTheme : lightTheme;

  const navigationTheme = {
    ...(themeMode === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(themeMode === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.textPrimary,
      border: theme.colors.border,
      notification: theme.colors.notification,
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme} linking={navigationLinking}>
        <ThemeProvider>
          <AppErrorBoundary>
            <AppNavigator />
          </AppErrorBoundary>
        </ThemeProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

const App: React.FC = () => {
  const [hostAvailabilityError, setHostAvailabilityError] = React.useState(() => getApplicationAvailabilityError());
  React.useEffect(() => {
    const status = registerHostAdapters();
    const availabilityError = getApplicationAvailabilityError(status);
    setHostAvailabilityError(availabilityError);
    if (availabilityError) {
      store.dispatch(setAuthStatus({ status: 'failed', error: availabilityError }));
      return;
    }
    restoreSession().then((session) => {
      if (session) store.dispatch(setAuthSession({ token: session.accessToken, principalId: session.principalId, expiresAt: session.expiresAt, roles: session.roles, permissions: session.permissions, scope: session.scope }));
      else store.dispatch(setAuthStatus({ status: 'unauthenticated' }));
    }).catch(() => store.dispatch(setAuthStatus({ status: 'failed', error: 'Unable to restore the sign-in session.' })));
  }, []);
  if (configurationError) {
    return <SafeAreaProvider><View style={{ flex: 1, justifyContent: 'center', padding: 24 }}><Text>{configurationError}</Text></View></SafeAreaProvider>;
  }
  if (hostAvailabilityError) {
    return <SafeAreaProvider><View style={{ flex: 1, justifyContent: 'center', padding: 24 }} accessibilityRole="alert"><Text>{hostAvailabilityError}</Text></View></SafeAreaProvider>;
  }
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
};

export default App;
