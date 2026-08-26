import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface NavigationHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: {
    label: string;
    onPress: () => void;
    icon?: string;
  };
  testID?: string;
}

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  title,
  subtitle,
  onBack,
  rightAction,
  testID,
}) => {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      accessibilityRole="header"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
          paddingHorizontal: theme.spacing[5],
          paddingVertical: theme.spacing[4],
        },
      ]}
    >
      <View style={styles.row}>
        {onBack != null && (
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={8}
            style={({ pressed }) => [
              styles.backButton,
              {
                opacity: pressed ? 0.6 : 1,
                marginRight: theme.spacing[4],
              },
            ]}
          >
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: theme.typography.sizes.xl,
                fontWeight: theme.typography.weights.bold,
              }}
            >
              {'\u2190'}
            </Text>
          </Pressable>
        )}

        <View style={styles.titleContainer}>
          <Text
            style={{
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.lg,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle != null && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[1],
              }}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          )}
        </View>

        {rightAction != null && (
          <Pressable
            onPress={rightAction.onPress}
            accessibilityRole="button"
            accessibilityLabel={rightAction.label}
            style={({ pressed }) => [
              styles.rightAction,
              {
                opacity: pressed ? 0.6 : 1,
                marginLeft: theme.spacing[4],
              },
            ]}
          >
            {rightAction.icon != null && (
              <Text
                style={{
                  fontSize: theme.typography.sizes.base,
                  marginRight: theme.spacing[2],
                }}
              >
                {rightAction.icon}
              </Text>
            )}
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {rightAction.label}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {},
  titleContainer: {
    flex: 1,
  },
  rightAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
