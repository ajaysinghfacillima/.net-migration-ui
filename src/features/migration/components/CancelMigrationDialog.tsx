// TR: LLD-0009
import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  AccessibilityInfo,
  View,
  Text,
  Modal,
  Pressable,
  TextInput as RNTextInput,
  ActivityIndicator,
  StyleSheet,
  findNodeHandle,
} from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { isValidCancellationReason } from '@/shared/utils/validators';

export interface CancelMigrationDialogProps {
  visible: boolean;
  executionId: string;
  currentState: string;
  loading: boolean;
  error: string | null;
  onConfirm: (reason: string) => void;
  onDismiss: () => void;
  /** The control that opened the dialog; focus returns here when it closes. */
  returnFocusRef?: React.RefObject<React.ElementRef<typeof Pressable>>;
  testID?: string;
}

const MAX_REASON_LENGTH = 2000;

const isValidReason = (reason: string): boolean => {
  return isValidCancellationReason(reason).valid;
};

export const CancelMigrationDialog: React.FC<CancelMigrationDialogProps> = ({
  visible,
  executionId,
  currentState,
  loading,
  error,
  onConfirm,
  onDismiss,
  returnFocusRef,
  testID,
}) => {
  const theme = useTheme();
  const [reason, setReason] = useState('');
  const [touched, setTouched] = useState(false);
  const reasonInputRef = useRef<RNTextInput>(null);

  useEffect(() => {
    if (!visible) return;
    const timeout = setTimeout(() => {
      reasonInputRef.current?.focus();
      const node = findNodeHandle(reasonInputRef.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    }, 0);
    return () => clearTimeout(timeout);
  }, [visible]);

  const valid = isValidReason(reason);
  const showValidation = touched && !valid;

  const handleConfirm = useCallback(() => {
    setTouched(true);
    if (valid) {
      onConfirm(reason.trim());
    }
  }, [reason, valid, onConfirm]);

  const handleDismiss = useCallback(() => {
    setReason('');
    setTouched(false);
    onDismiss();
    const node = findNodeHandle(returnFocusRef?.current ?? null);
    if (node) AccessibilityInfo.setAccessibilityFocus(node);
  }, [onDismiss, returnFocusRef]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleDismiss}
    >
      <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
        <View
          testID={testID}
          accessibilityRole="alert"
          accessibilityViewIsModal
          accessibilityLabel="Confirm cancellation dialog"
          style={[
            styles.dialog,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.xl,
              padding: theme.spacing[7],
              ...theme.shadows.lg,
              maxWidth: 480,
              width: '90%',
            },
          ]}
        >
          {/* Header */}
          <View style={styles.headerRow}>
            <Text
              style={[styles.warningIcon, {
                color: theme.colors.warning,
                fontSize: theme.typography.sizes.xxl,
                marginRight: theme.spacing[3],
              }]}
              accessibilityLabel="Warning icon"
            >
              {'\u26A0'}
            </Text>
            <Text
              style={[styles.title, {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.sizes.xl,
                fontWeight: theme.typography.weights.bold,
                fontFamily: theme.typography.fontFamily,
              }]}
            >
              Confirm cancellation
            </Text>
          </View>

          {/* Impact message */}
          <Text
            style={[styles.impactMessage, {
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[5],
              lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
            }]}
          >
            Cancelling this migration will stop all in-progress work. Existing checkpoints
            and completed phases will be preserved for review.
          </Text>

          {/* Execution info */}
          <View
            style={[
              styles.infoBox,
              {
                backgroundColor: `${theme.colors.secondary}10`,
                borderRadius: theme.borderRadius.sm,
                padding: theme.spacing[3],
                marginTop: theme.spacing[4],
              },
            ]}
          >
            <Text
              style={[styles.executionInfo, {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamilyMono,
              }]}
            >
              Execution: {executionId}
            </Text>
            <Text
              style={[styles.executionInfoLine, {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamilyMono,
                marginTop: theme.spacing[1],
              }]}
            >
              Current state: {currentState}
            </Text>
          </View>

          {/* Reason input */}
          <Text
            style={[styles.reasonLabel, {
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[5],
              marginBottom: theme.spacing[2],
            }]}
          >
            Reason for cancellation <Text style={[styles.requiredMark, { color: theme.colors.error }]}>*</Text>
          </Text>
          <RNTextInput
            ref={reasonInputRef}
            value={reason}
            onChangeText={(text) => {
              setReason(text);
              if (!touched) {
                setTouched(true);
              }
            }}
            placeholder="Provide a reason for cancelling this migration..."
            placeholderTextColor={theme.colors.placeholder}
            multiline
            maxLength={MAX_REASON_LENGTH}
            editable={!loading}
            accessibilityLabel="Cancellation reason"
            accessibilityHint="Required. Press Escape or use Dismiss to close this dialog."
            style={[
              styles.textArea,
              {
                color: theme.colors.textPrimary,
                backgroundColor: theme.colors.background,
                borderColor: showValidation ? theme.colors.error : theme.colors.border,
                borderRadius: theme.borderRadius.md,
                fontSize: theme.typography.sizes.base,
                fontFamily: theme.typography.fontFamily,
                padding: theme.spacing[4],
              },
            ]}
          />

          {/* Character counter */}
          <View style={styles.counterRow}>
            {showValidation && (
              <Text
                accessibilityRole="alert"
                style={[styles.validationText, {
                  color: theme.colors.error,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  flex: 1,
                }]}
              >
                {isValidCancellationReason(reason).error ?? 'Cancellation reason is invalid.'}
              </Text>
            )}
            {!showValidation && <View style={styles.counterSpacer} />}
            <Text
              style={[styles.counterText, {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamilyMono,
                marginLeft: theme.spacing[3],
              }]}
              accessibilityLabel={`${reason.length} of ${MAX_REASON_LENGTH} characters`}
            >
              {reason.length}/{MAX_REASON_LENGTH}
            </Text>
          </View>

          {/* Error display */}
          {error != null && (
            <View
              accessibilityRole="alert"
              style={[
                styles.errorBox,
                {
                  backgroundColor: `${theme.colors.error}10`,
                  borderRadius: theme.borderRadius.sm,
                  padding: theme.spacing[3],
                  marginTop: theme.spacing[4],
                },
              ]}
            >
              <Text
                style={[styles.errorText, {
                  color: theme.colors.error,
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamily,
                }]}
              >
                {error}
              </Text>
            </View>
          )}

          {/* Actions */}
          <View style={[styles.actions, { marginTop: theme.spacing[6] }]}>
            <Pressable
              onPress={handleDismiss}
              disabled={loading}
              accessibilityRole="button"
              accessibilityLabel="Dismiss cancellation"
              style={({ pressed }) => [
                styles.dismissButton,
                {
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  borderRadius: theme.borderRadius.md,
                  paddingVertical: theme.spacing[3],
                  paddingHorizontal: theme.spacing[5],
                  backgroundColor: pressed ? `${theme.colors.secondary}10` : 'transparent',
                  opacity: loading ? 0.5 : 1,
                  marginRight: theme.spacing[3],
                },
              ]}
            >
              <Text
                style={[styles.dismissText, {
                  color: theme.colors.textPrimary,
                  fontSize: theme.typography.sizes.base,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                }]}
              >
                Dismiss
              </Text>
            </Pressable>

            <Pressable
              onPress={handleConfirm}
              disabled={loading || !valid}
              accessibilityRole="button"
              accessibilityLabel="Confirm cancellation"
              accessibilityState={{ disabled: loading || !valid }}
              style={({ pressed }) => [
                styles.confirmButton,
                {
                  backgroundColor:
                    loading || !valid
                      ? `${theme.colors.error}60`
                      : pressed
                        ? `${theme.colors.error}CC`
                        : theme.colors.error,
                  borderRadius: theme.borderRadius.md,
                  paddingVertical: theme.spacing[3],
                  paddingHorizontal: theme.spacing[5],
                },
              ]}
            >
              {loading ? (
                <ActivityIndicator
                  size="small"
                  color={theme.colors.textInverse}
                  style={[styles.spinner, { marginRight: theme.spacing[2] }]}
                />
              ) : null}
              <Text
                style={[styles.confirmText, {
                  color: theme.colors.textInverse,
                  fontSize: theme.typography.sizes.base,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                }]}
              >
                Confirm cancellation
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dialog: {},
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoBox: {},
  warningIcon: {},
  title: {},
  impactMessage: {},
  executionInfo: {},
  executionInfoLine: {},
  reasonLabel: {},
  requiredMark: {},
  validationText: { flex: 1 },
  counterSpacer: { flex: 1 },
  counterText: {},
  errorText: {},
  spinner: {},
  confirmText: {},
  dismissText: {},
  textArea: {
    borderWidth: 1,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
  },
  errorBox: {},
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  dismissButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
