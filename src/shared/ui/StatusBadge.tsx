import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import type { Theme } from '@/shared/styles/theme';

export interface StatusBadgeProps {
  status: string;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  testID?: string;
}

const getVariantColors = (
  variant: NonNullable<StatusBadgeProps['variant']>,
  theme: Theme,
): { background: string; text: string } => {
  switch (variant) {
    case 'success':
      return { background: `${theme.colors.success}20`, text: theme.colors.success };
    case 'warning':
      return { background: `${theme.colors.warning}20`, text: theme.colors.warning };
    case 'error':
      return { background: `${theme.colors.error}20`, text: theme.colors.error };
    case 'info':
      return { background: `${theme.colors.info}20`, text: theme.colors.info };
    case 'neutral':
    default:
      return { background: `${theme.colors.secondary}20`, text: theme.colors.secondary };
  }
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  variant = 'neutral',
  size = 'md',
  testID,
}) => {
  const theme = useTheme();
  const colors = getVariantColors(variant, theme);
  const isSm = size === 'sm';

  return (
    <View
      testID={testID}
      accessibilityRole="text"
      accessibilityLabel={`Status: ${status}`}
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          borderRadius: theme.borderRadius.full,
          paddingHorizontal: isSm ? theme.spacing[3] : theme.spacing[4],
          paddingVertical: isSm ? theme.spacing[1] : theme.spacing[2],
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: colors.text,
            fontSize: isSm ? theme.typography.sizes.xs : theme.typography.sizes.sm,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
          },
        ]}
      >
        {status}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    textTransform: 'capitalize',
  },
});
