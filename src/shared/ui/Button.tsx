import React from 'react';
import { Text, Pressable, ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import type { Theme } from '@/shared/styles/theme';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  testID?: string;
  accessibilityLabel?: string;
}

const getVariantStyles = (
  variant: NonNullable<ButtonProps['variant']>,
  theme: Theme,
  pressed: boolean,
) => {
  const base = {
    borderWidth: 0,
    borderColor: 'transparent',
  };

  switch (variant) {
    case 'primary':
      return {
        ...base,
        backgroundColor: pressed ? `${theme.colors.primary}CC` : theme.colors.primary,
        textColor: theme.colors.textInverse,
        spinnerColor: theme.colors.textInverse,
      };
    case 'secondary':
      return {
        ...base,
        backgroundColor: pressed
          ? `${theme.colors.secondary}30`
          : `${theme.colors.secondary}15`,
        textColor: theme.colors.textPrimary,
        spinnerColor: theme.colors.primary,
      };
    case 'outline':
      return {
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: pressed ? `${theme.colors.primary}10` : 'transparent',
        textColor: theme.colors.primary,
        spinnerColor: theme.colors.primary,
      };
    case 'destructive':
      return {
        ...base,
        backgroundColor: pressed ? `${theme.colors.error}CC` : theme.colors.error,
        textColor: theme.colors.textInverse,
        spinnerColor: theme.colors.textInverse,
      };
  }
};

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon,
  testID,
  accessibilityLabel,
}) => {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => {
        const variantStyle = getVariantStyles(variant, theme, pressed);
        return [
          styles.container,
          {
            backgroundColor: variantStyle.backgroundColor,
            borderWidth: variantStyle.borderWidth,
            borderColor: variantStyle.borderColor,
            borderRadius: theme.borderRadius.md,
            paddingVertical: theme.spacing[3],
            paddingHorizontal: theme.spacing[5],
            opacity: isDisabled ? 0.5 : 1,
          },
        ];
      }}
    >
      {({ pressed }) => {
        const variantStyle = getVariantStyles(variant, theme, pressed);
        return (
          <View style={styles.content}>
            {loading ? (
              <ActivityIndicator
                size="small"
                color={variantStyle.spinnerColor}
                style={styles.spinner}
              />
            ) : icon != null ? (
              <Text
                style={[
                  styles.icon,
                  {
                    color: variantStyle.textColor,
                    fontSize: theme.typography.sizes.base,
                    marginRight: theme.spacing[2],
                  },
                ]}
              >
                {icon}
              </Text>
            ) : null}
            <Text
              style={{
                color: variantStyle.textColor,
                fontSize: theme.typography.sizes.base,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {title}
            </Text>
          </View>
        );
      }}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    marginRight: 8,
  },
  icon: {},
});
