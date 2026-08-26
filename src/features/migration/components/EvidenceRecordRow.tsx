import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { IntegrityHash } from '@/shared/ui/IntegrityHash';

export interface EvidenceRecordRowProps {
  recordId: string;
  evidenceType: string;
  description: string;
  integrityHash: string;
  createdAtUtc: string;
  onSelect?: () => void;
  selected?: boolean;
  testID?: string;
}

export const EvidenceRecordRow: React.FC<EvidenceRecordRowProps> = ({
  recordId,
  evidenceType,
  description,
  integrityHash,
  createdAtUtc,
  onSelect,
  selected = false,
  testID,
}) => {
  const theme = useTheme();

  return (
    <Pressable
      testID={testID}
      onPress={onSelect}
      disabled={onSelect == null}
      accessibilityRole="button"
      accessibilityLabel={`Evidence record ${recordId}: ${evidenceType}`}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: selected
            ? `${theme.colors.primary}10`
            : pressed
              ? `${theme.colors.primary}05`
              : theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          borderWidth: selected ? 2 : 1,
          borderColor: selected ? theme.colors.primary : theme.colors.border,
          padding: theme.spacing[4],
          marginBottom: theme.spacing[3],
        },
      ]}
    >
      <View style={styles.headerRow}>
        <View
          style={[
            styles.typeBadge,
            {
              backgroundColor: `${theme.colors.info}15`,
              borderRadius: theme.borderRadius.sm,
              paddingHorizontal: theme.spacing[3],
              paddingVertical: theme.spacing[1],
            },
          ]}
        >
          <Text
            style={{
              color: theme.colors.info,
              fontSize: theme.typography.sizes.xs,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {evidenceType}
          </Text>
        </View>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamilyMono,
            marginLeft: theme.spacing[3],
          }}
        >
          {recordId}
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
        numberOfLines={2}
      >
        {description}
      </Text>

      <View style={{ marginTop: theme.spacing[3] }}>
        <IntegrityHash hash={integrityHash} truncated />
      </View>

      <Text
        style={{
          color: theme.colors.textSecondary,
          fontSize: theme.typography.sizes.xs,
          fontFamily: theme.typography.fontFamily,
          marginTop: theme.spacing[2],
        }}
      >
        Created: {createdAtUtc}
      </Text>

      {onSelect != null && (
        <View style={[styles.selectIndicator, { marginTop: theme.spacing[3] }]}>
          <Text
            style={{
              color: selected ? theme.colors.primary : theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {selected ? '\u2713 Selected' : 'Select'}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {},
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeBadge: {},
  selectIndicator: {
    alignSelf: 'flex-start',
  },
});
