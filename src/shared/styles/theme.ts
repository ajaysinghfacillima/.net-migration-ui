// TR: LLD-THEME
// Design tokens and theme definitions for the Autonomous .NET 10 Migration Tool

import { TextStyle } from 'react-native';

/** Color palette */
const palette = {
  blue500: '#3B82F6',
  gray500: '#64748B',
  gray50: '#F8FAFC',
  gray900: '#0F172A',
  gray200: '#E5E7EB',
  white: '#FFFFFF',
  darkBg: '#0B1220',
  darkSurface: '#111827',
  red500: '#DC3545',
  amber500: '#F59E0B',
  green500: '#22C55E',
} as const;

/** Theme color definitions */
export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textPrimary: string;
  textSecondary: string;
  textInverse: string;
  onPrimary: string;
  border: string;
  error: string;
  warning: string;
  success: string;
  info: string;
  disabled: string;
  placeholder: string;
  backdrop: string;
  card: string;
  notification: string;
}

/** Typography definitions */
export interface ThemeTypography {
  fontFamily: string;
  fontFamilyMono: string;
  sizes: {
    xs: number;
    sm: number;
    md: number;
    base: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
  };
  weights: {
    regular: TextStyle['fontWeight'];
    medium: TextStyle['fontWeight'];
    semibold: TextStyle['fontWeight'];
    bold: TextStyle['fontWeight'];
  };
  lineHeights: {
    tight: number;
    normal: number;
    relaxed: number;
  };
}

/** Spacing scale (index-based) */
export type SpacingScale = readonly [
  0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64,
];

/** Border radius definitions */
export interface ThemeBorderRadius {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
}

/** Shadow definitions */
export interface ThemeShadow {
  sm: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
  md: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
  lg: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
}

/** Complete theme type */
export interface Theme {
  dark: boolean;
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: SpacingScale;
  borderRadius: ThemeBorderRadius;
  shadows: ThemeShadow;
}

const typography: ThemeTypography = {
  fontFamily: 'Inter',
  fontFamilyMono: 'JetBrains Mono',
  sizes: {
    xs: 12,
    sm: 14,
    md: 15,
    base: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 30,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeights: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

const spacing: SpacingScale = [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64] as const;

const borderRadius: ThemeBorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const lightTheme: Theme = {
  dark: false,
  colors: {
    primary: palette.blue500,
    secondary: palette.gray500,
    background: palette.gray50,
    surface: palette.white,
    text: palette.gray900,
    textPrimary: palette.gray900,
    textSecondary: palette.gray500,
    textInverse: palette.white,
    onPrimary: palette.white,
    border: '#E2E8F0',
    error: palette.red500,
    warning: palette.amber500,
    success: palette.green500,
    info: palette.blue500,
    disabled: '#CBD5E1',
    placeholder: '#94A3B8',
    backdrop: 'rgba(15, 23, 42, 0.5)',
    card: palette.white,
    notification: palette.red500,
  },
  typography,
  spacing,
  borderRadius,
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    primary: palette.blue500,
    secondary: '#94A3B8',
    background: palette.darkBg,
    surface: palette.darkSurface,
    text: palette.gray200,
    textPrimary: palette.gray200,
    textSecondary: '#94A3B8',
    textInverse: palette.gray900,
    onPrimary: palette.white,
    border: '#1E293B',
    error: palette.red500,
    warning: palette.amber500,
    success: palette.green500,
    info: palette.blue500,
    disabled: '#374151',
    placeholder: '#6B7280',
    backdrop: 'rgba(0, 0, 0, 0.7)',
    card: palette.darkSurface,
    notification: palette.red500,
  },
  typography,
  spacing,
  borderRadius,
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};
