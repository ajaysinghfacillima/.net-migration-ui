import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import type { Theme } from '@/shared/styles/theme';

export interface InfoPanelProps {
  icon?: string;
  title: string;
  message: string;
  variant?: 'info' | 'warning';
  testID?: string;
}

const getVariantColor = (
  variant: NonNullable<InfoPanelProps['variant']>,
  theme: Theme,
): string => {
  return variant === 'warning' ? theme.colors.warning : theme.colors.info;
};

export const InfoPanel: React.FC<InfoPanelProps> = ({
  icon,
  title,
  message,
  variant = 'info',
  testID,
}) => {
  const theme = useTheme();
  const accentColor = getVariantColor(variant, theme);

  return (
    <View
      testID={testID}
      accessibilityRole="summary"
      accessibilityLabel={`${title}: ${message}`}
      style={[
        styles.container,
        {
          backgroundColor: `${accentColor}10`,
          borderLeftColor: accentColor,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing[5],
        },
      ]}
    >
      <View style={styles.headerRow}>
        {icon != null && (
          <Text
            style={{
              fontSize: theme.typography.sizes.lg,
              marginRight: theme.spacing[3],
            }}
            accessibilityLabel={`${variant} icon`}
          >
            {icon}
          </Text>
        )}
        <Text
          style={{
            color: accentColor,
            fontSize: theme.typography.sizes.base,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          {title}
        </Text>
      </View>
      <Text
        style={{
          color: theme.colors.textPrimary,
          fontSize: theme.typography.sizes.sm,
          fontFamily: theme.typography.fontFamily,
          marginTop: theme.spacing[3],
          lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
        }}
      >
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
