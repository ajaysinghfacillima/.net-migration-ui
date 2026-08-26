import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, View, Text, Pressable, Modal, ScrollView, StyleSheet, findNodeHandle } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface AppSelectOption {
  label: string;
  value: string;
}

export interface AppSelectProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: AppSelectOption[];
  placeholder?: string;
  required?: boolean;
  error?: string;
  testID?: string;
}

export const AppSelect: React.FC<AppSelectProps> = ({
  label,
  value,
  onValueChange,
  options,
  placeholder = 'Select an option',
  required = false,
  error,
  testID,
}) => {
  const theme = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const selectorRef = useRef<React.ElementRef<typeof Pressable>>(null);
  const firstOptionRef = useRef<React.ElementRef<typeof Pressable>>(null);
  const hasError = error != null && error.length > 0;

  const selectedOption = options.find((opt) => opt.value === value);
  const displayText = selectedOption?.label ?? placeholder;

  const handleSelect = (optionValue: string) => {
    onValueChange(optionValue);
    close();
  };

  const close = () => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      const node = findNodeHandle(selectorRef.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    });
  };

  useEffect(() => {
    if (!isOpen) return;
    const timeout = setTimeout(() => {
      const node = findNodeHandle(firstOptionRef.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    }, 0);
    return () => clearTimeout(timeout);
  }, [isOpen]);

  return (
    <View testID={testID} style={styles.container}>
      <Text
        style={[styles.label, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.medium, fontFamily: theme.typography.fontFamily, marginBottom: theme.spacing[2] }]}
      >
        {label}
        {required && (
          <Text style={[styles.requiredMark, { color: theme.colors.error }]}> *</Text>
        )}
      </Text>

      <Pressable
        ref={selectorRef}
        onPress={() => setIsOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${displayText}`}
        accessibilityState={{ expanded: isOpen }}
        style={({ pressed }) => [
          styles.selector,
          {
            backgroundColor: pressed
              ? `${theme.colors.primary}05`
              : theme.colors.surface,
            borderColor: hasError ? theme.colors.error : theme.colors.border,
            borderRadius: theme.borderRadius.md,
            paddingHorizontal: theme.spacing[4],
            paddingVertical: theme.spacing[3],
          },
        ]}
      >
        <Text
          style={[styles.displayText, { color: selectedOption ? theme.colors.textPrimary : theme.colors.placeholder, fontSize: theme.typography.sizes.base, fontFamily: theme.typography.fontFamily }]}
        >
          {displayText}
        </Text>
        <Text
          style={[styles.chevron, { color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm, marginLeft: theme.spacing[2] }]}
        >
          {'\u25BC'}
        </Text>
      </Pressable>

      {hasError && (
        <Text
          accessibilityRole="alert"
          style={[styles.error, { color: theme.colors.error, fontSize: theme.typography.sizes.xs, fontFamily: theme.typography.fontFamily, marginTop: theme.spacing[1] }]}
        >
          {error}
        </Text>
      )}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <Pressable
          style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Close dropdown"
        >
          <View
            accessibilityRole="none"
            accessibilityViewIsModal
            accessibilityLabel={`${label} options`}
            onStartShouldSetResponder={() => true}
            style={[
              styles.dropdown,
              {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.lg,
                ...theme.shadows.lg,
                maxHeight: 300,
              },
            ]}
          >
            <Text
              style={[styles.modalTitle, {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
                paddingHorizontal: theme.spacing[5],
                paddingTop: theme.spacing[4],
                paddingBottom: theme.spacing[3],
              }]}
            >
              {label}
            </Text>
            <ScrollView>
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <Pressable
                    ref={option.value === options[0]?.value ? firstOptionRef : undefined}
                    key={option.value}
                    onPress={() => handleSelect(option.value)}
                    accessibilityRole="button"
                    accessibilityLabel={option.label}
                    accessibilityState={{ selected: isSelected }}
                    style={({ pressed }) => [
                      styles.option,
                      {
                        backgroundColor: pressed
                          ? `${theme.colors.primary}15`
                          : isSelected
                            ? `${theme.colors.primary}10`
                            : 'transparent',
                        paddingHorizontal: theme.spacing[5],
                        paddingVertical: theme.spacing[4],
                      },
                    ]}
                  >
                    <Text
                      style={[styles.optionText, {
                        color: isSelected
                          ? theme.colors.primary
                          : theme.colors.textPrimary,
                        fontSize: theme.typography.sizes.base,
                        fontFamily: theme.typography.fontFamily,
                        fontWeight: isSelected
                          ? theme.typography.weights.semibold
                          : theme.typography.weights.regular,
                      }]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {},
  displayText: { flex: 1 },
  chevron: {},
  error: {},
  requiredMark: {},
  modalTitle: {},
  optionText: {},
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  dropdown: {
    width: '100%',
    maxWidth: 400,
  },
  option: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
});
