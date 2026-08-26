import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface CardProps {
  title?: string;
  children: React.ReactNode;
  icon?: string;
  elevated?: boolean;
  testID?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  children,
  icon,
  elevated = false,
  testID,
}) => {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      accessibilityRole="summary"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.lg,
          borderWidth: 1,
          borderColor: theme.colors.border,
          padding: theme.spacing[5],
        },
        elevated && theme.shadows.md,
      ]}
    >
      {title != null && (
        <View
          style={[
            styles.header,
            {
              marginBottom: theme.spacing[4],
              paddingBottom: theme.spacing[3],
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
            },
          ]}
        >
          {icon != null && (
            <Text
              style={[
                styles.icon,
                {
                  fontSize: theme.typography.sizes.lg,
                  marginRight: theme.spacing[3],
                },
              ]}
              accessibilityLabel={`${title} icon`}
            >
              {icon}
            </Text>
          )}
          <Text
            style={{
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.lg,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {title}
          </Text>
        </View>
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {},
});
