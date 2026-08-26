import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  testID?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  testID,
}) => {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      accessibilityRole="header"
      style={[styles.container, { marginBottom: theme.spacing[4] }]}
    >
      <Text
        style={{
          color: theme.colors.textPrimary,
          fontSize: theme.typography.sizes.xl,
          fontWeight: theme.typography.weights.bold,
          fontFamily: theme.typography.fontFamily,
        }}
      >
        {title}
      </Text>
      {subtitle != null && (
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.sm,
            fontFamily: theme.typography.fontFamily,
            marginTop: theme.spacing[1],
            lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
          }}
        >
          {subtitle}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
});
