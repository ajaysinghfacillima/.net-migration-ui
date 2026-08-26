import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface IntegrityHashProps {
  hash: string;
  label?: string;
  truncated?: boolean;
  onCopy?: () => void;
  testID?: string;
}

const truncateHash = (hash: string): string => {
  if (hash.length <= 16) {
    return hash;
  }
  return `${hash.slice(0, 8)}\u2026${hash.slice(-8)}`;
};

export const IntegrityHash: React.FC<IntegrityHashProps> = ({
  hash,
  label,
  truncated = false,
  onCopy,
  testID,
}) => {
  const theme = useTheme();
  const displayHash = truncated ? truncateHash(hash) : hash;

  return (
    <View
      testID={testID}
      accessibilityRole="text"
      accessibilityLabel={`${label ?? 'Hash'}: ${hash}`}
      style={[
        styles.container,
        {
          backgroundColor: `${theme.colors.secondary}10`,
          borderRadius: theme.borderRadius.sm,
          padding: theme.spacing[3],
        },
      ]}
    >
      {label != null && (
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weights.medium,
            marginBottom: theme.spacing[1],
          }}
        >
          {label}
        </Text>
      )}
      <View style={styles.hashRow}>
        <Text
          style={[
            styles.hashText,
            {
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamilyMono,
            },
          ]}
          selectable
          numberOfLines={truncated ? 1 : undefined}
        >
          {displayHash}
        </Text>
        {onCopy != null && (
          <Pressable
            onPress={onCopy}
            accessibilityRole="button"
            accessibilityLabel="Copy hash"
            hitSlop={8}
            style={({ pressed }) => [
              styles.copyButton,
              {
                opacity: pressed ? 0.6 : 1,
                marginLeft: theme.spacing[3],
              },
            ]}
          >
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weights.medium,
              }}
            >
              Copy
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  hashRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hashText: {
    flex: 1,
  },
  copyButton: {},
});
