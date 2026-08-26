import { useMemo } from 'react';
import { useAppSelector } from './useAppSelector';
import { lightTheme, darkTheme, Theme } from '../styles/theme';

/**
 * Custom hook that reads the theme preference from Redux and returns
 * the corresponding theme object.
 */
export const useTheme = (): Theme => {
  const themeMode = useAppSelector((state) => state.preferences?.themeMode ?? 'light');

  const theme = useMemo<Theme>(() => {
    return themeMode === 'dark' ? darkTheme : lightTheme;
  }, [themeMode]);

  return theme;
};
