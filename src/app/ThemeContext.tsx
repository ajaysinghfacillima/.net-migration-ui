// Theme context provider for the Autonomous .NET 10 Migration Tool

import React, { createContext, useContext, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { RootState } from '@/app/store';
import { Theme, lightTheme, darkTheme } from '@/shared/styles/theme';

const ThemeContext = createContext<Theme>(lightTheme);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const themeMode = useSelector(
    (state: RootState) => state.preferences.themeMode,
  );

  const theme = useMemo<Theme>(
    () => (themeMode === 'dark' ? darkTheme : lightTheme),
    [themeMode],
  );

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

/**
 * Hook to access the current theme object from context.
 * Note: The main `useTheme` hook in shared/hooks reads from Redux directly;
 * this hook provides the theme via React context for components that need it.
 */
export const useThemeContext = (): Theme => {
  const theme = useContext(ThemeContext);
  return theme;
};
