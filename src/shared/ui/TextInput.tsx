import React from 'react';
import {
  View,
  Text,
  TextInput as RNTextInput,
  StyleSheet,
} from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface AppTextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  helpText?: string;
  multiline?: boolean;
  maxLength?: number;
  editable?: boolean;
  testID?: string;
  accessibilityLabel?: string;
}

export const AppTextInput: React.FC<AppTextInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  required = false,
  error,
  helpText,
  multiline = false,
  maxLength,
  editable = true,
  testID,
  accessibilityLabel,
}) => {
  const theme = useTheme();
  const hasError = error != null && error.length > 0;
  const borderColor = hasError
    ? theme.colors.error
    : theme.colors.border;

  return (
    <View testID={testID} style={styles.container}>
      <Text
        style={{
          color: theme.colors.textPrimary,
          fontSize: theme.typography.sizes.sm,
          fontWeight: theme.typography.weights.medium,
          fontFamily: theme.typography.fontFamily,
          marginBottom: theme.spacing[2],
        }}
      >
        {label}
        {required && (
          <Text style={{ color: theme.colors.error }}> *</Text>
        )}
      </Text>

      <RNTextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.placeholder}
        multiline={multiline}
        maxLength={maxLength}
        editable={editable}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: !editable }}
        style={[
          styles.input,
          {
            color: theme.colors.textPrimary,
            backgroundColor: editable ? theme.colors.surface : `${theme.colors.disabled}30`,
            borderColor,
            borderRadius: theme.borderRadius.md,
            fontSize: theme.typography.sizes.base,
            fontFamily: theme.typography.fontFamily,
            paddingHorizontal: theme.spacing[4],
            paddingVertical: theme.spacing[3],
          },
          multiline && styles.multiline,
        ]}
      />

      <View style={styles.footer}>
        {hasError ? (
          <Text
            accessibilityRole="alert"
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[1],
              flex: 1,
            }}
          >
            {error}
          </Text>
        ) : helpText != null ? (
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[1],
              flex: 1,
            }}
          >
            {helpText}
          </Text>
        ) : (
          <View style={{ flex: 1 }} />
        )}

        {maxLength != null && (
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamilyMono,
              marginTop: theme.spacing[1],
              marginLeft: theme.spacing[3],
            }}
            accessibilityLabel={`${value.length} of ${maxLength} characters`}
          >
            {value.length}/{maxLength}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
});
