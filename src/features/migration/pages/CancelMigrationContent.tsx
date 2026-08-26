// TR: LLD-SCR009
// Cancel Migration Confirmation screen (modal overlay)
// Route: CancelMigration, params: { executionId: string }
// Thin wrapper that uses CancelMigrationDialog component.

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AccessibilityInfo,
  findNodeHandle,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { useTheme } from '@/shared/hooks/useTheme';
import { generateCorrelationId } from '@/shared/hooks/useCorrelationId';
import { cancelExecution, fetchExecutionStatus } from '@/features/migration/services';
import { clearCancellationState, clearExecutionStatus } from '@/features/migration/store';
import { isTerminalState } from '@/features/migration/types';
import { StatusBadge } from '@/shared/ui';
import { isValidUuid } from '@/shared/utils/validators';
import { isValidCancellationReason } from '@/shared/utils/validators';

// ─── Navigation Types ─────────────────────────────────────────────

type RootStackParamList = {
  MigrationSubmission: undefined;
  ExecutionStatus: { executionId: string };
  ArtifactManifest: { executionId: string };
  EvidenceManifest: { executionId: string };
  CancelMigration: { executionId: string };
};

type ScreenRouteProp = RouteProp<RootStackParamList, 'CancelMigration'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CancelMigration'>;

// ─── Component ────────────────────────────────────────────────────

const SCR009Screen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ScreenRouteProp>();
  const theme = useTheme();

  const { executionId } = route.params;
  const isValidExecutionId = isValidUuid(executionId);

  // Redux state
  const executionStatus = useAppSelector((state) => state.executionStatus);
  const cancellationState = useAppSelector((state) => state.cancellation);

  const currentState = executionStatus.data?.state ?? null;
  const isTerminal = currentState ? isTerminalState(currentState) : false;
  // API_002 may expose the preferred capabilities object or the compatible
  // cancellation.permissions object. Both are backend-authoritative; absence
  // of either remains deny-by-default.
  const canCancel = executionStatus.data?.capabilities
    ? executionStatus.data.capabilities.canCancel === true
    : executionStatus.data?.cancellation?.permissions?.canCancel === true;

  // Local state
  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState<string | null>(null);
  const reasonInputRef = useRef<TextInput>(null);
  const dismissButtonRef = useRef<React.ElementRef<typeof Pressable>>(null);
  const pollRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelControllerRef = useRef<AbortController | null>(null);

  // This screen is rendered as a transparent modal route rather than through
  // React Native's Modal, so it owns the equivalent focus behavior.
  useEffect(() => {
    const timeout = setTimeout(() => {
      reasonInputRef.current?.focus();
      const node = findNodeHandle(reasonInputRef.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  // Clean up on unmount
  useEffect(() => {
    if (!isValidExecutionId) return;
    const controller = new AbortController();
    void fetchExecutionStatus(dispatch, executionId, generateCorrelationId(), true, true, controller.signal);
    return () => {
      controller.abort();
      cancelControllerRef.current?.abort();
    };
  }, [dispatch, executionId, isValidExecutionId]);

  useEffect(() => {
    return () => {
      dispatch(clearCancellationState());
      dispatch(clearExecutionStatus());
    };
  }, [dispatch]);

  useEffect(() => {
    if (!cancellationState.data || isTerminal || !isValidExecutionId) return;
    const controller = new AbortController();
    const refresh = () => {
      if (!controller.signal.aborted) void fetchExecutionStatus(dispatch, executionId, generateCorrelationId(), true, true, controller.signal);
    };
    refresh();
    pollRef.current = setInterval(refresh, 2000);
    return () => {
      controller.abort();
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [cancellationState.data, dispatch, executionId, isTerminal, isValidExecutionId, currentState]);

  // Handle confirm cancellation
  const handleConfirm = useCallback(async () => {
    const validation = isValidCancellationReason(reason);
    setReasonError(validation.error);
    if (!isValidExecutionId || !validation.valid || isTerminal || !canCancel) return;

    const correlationId = generateCorrelationId();
    cancelControllerRef.current?.abort();
    const controller = new AbortController();
    cancelControllerRef.current = controller;
    const cancelled = await cancelExecution(dispatch, executionId, reason.trim(), correlationId, controller.signal);
    if (!cancelled) return;

    // HTTP 202 means accepted, not cancelled. Remain on this route while the
    // status refresh observes the backend-owned terminal state.
  }, [dispatch, executionId, isValidExecutionId, reason, isTerminal, canCancel]);

  // Handle dismiss
  const handleDismiss = useCallback(() => {
    // Return focus to a stable route control before leaving the modal route.
    const node = findNodeHandle(dismissButtonRef.current);
    if (node) AccessibilityInfo.setAccessibilityFocus(node);
    navigation.goBack();
  }, [navigation]);

  // ─── Render ─────────────────────────────────────────────────────

  return (
    <View
      style={[localStyles.overlay, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
      testID="scr009-overlay"
      accessibilityRole="none"
      accessibilityViewIsModal
    >
      <View
        style={[
          localStyles.dialog,
          {
            backgroundColor: theme.colors.background,
            borderRadius: theme.borderRadius.lg,
            padding: theme.spacing[6],
            margin: theme.spacing[5],
            maxWidth: 500,
            width: '100%',
          },
        ]}
        accessibilityRole="alert"
        accessibilityLabel="Cancel migration confirmation dialog"
        testID="scr009-dialog"
      >
        {!isValidExecutionId ? (
          <Text accessibilityRole="alert" style={{ color: theme.colors.error }} testID="scr009-invalid-id">
            The migration execution link is invalid.
          </Text>
        ) : executionStatus.loading && !executionStatus.data ? (
          <ActivityIndicator testID="scr009-loading" accessibilityLabel="Loading cancellation permissions" />
        ) : executionStatus.data && !canCancel ? (
          <Text accessibilityRole="alert" testID="scr009-access-denied" style={{ color: theme.colors.error }}>You are not authorised to cancel this execution.</Text>
        ) : null}

        {/* Dialog Title */}
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.lg,
            fontWeight: theme.typography.weights.bold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[3],
          }}
          accessibilityRole="header"
          testID="scr009-title"
        >
          Cancel Migration Execution
        </Text>

        {/* Execution ID */}
        <View style={{ marginBottom: theme.spacing[3] }}>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            Execution ID
          </Text>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[1],
            }}
            selectable
            testID="scr009-execution-id"
          >
            {executionId}
          </Text>
        </View>

        {/* Current State */}
        {currentState && (
          <View style={{ marginBottom: theme.spacing[4] }}>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginBottom: theme.spacing[1],
              }}
            >
              Current State
            </Text>
            <StatusBadge
              status={currentState}
              variant={isTerminal ? 'error' : 'info'}
              size="sm"
              testID="scr009-state-badge"
            />
          </View>
        )}

        {/* Warning text */}
        <View
          style={[
            localStyles.warningPanel,
            {
              backgroundColor: `${theme.colors.warning}10`,
              borderColor: theme.colors.warning,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[3],
              marginBottom: theme.spacing[4],
            },
          ]}
          accessibilityRole="alert"
          testID="scr009-warning"
        >
          <Text
            style={{
              color: theme.colors.warning,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {isTerminal
              ? 'This execution has already reached a terminal state and cannot be cancelled.'
              : 'Cancellation will request the execution to stop at the next safe checkpoint. This action cannot be undone.'}
          </Text>
        </View>

        {/* Cancellation Reason Input */}
        {!isTerminal && (
          <View style={{ marginBottom: theme.spacing[4] }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                fontFamily: theme.typography.fontFamily,
                marginBottom: theme.spacing[2],
              }}
            >
              Cancellation Reason
            </Text>
            <TextInput
              ref={reasonInputRef}
              value={reason}
              onChangeText={(value) => {
                setReason(value);
                if (reasonError) setReasonError(isValidCancellationReason(value).error);
              }}
              placeholder="Provide a reason for cancellation"
              placeholderTextColor={theme.colors.textSecondary}
              accessibilityLabel="Cancellation reason"
              testID="scr009-reason-input"
              multiline
              maxLength={2000}
              numberOfLines={3}
              style={{
                color: theme.colors.text,
                borderColor: theme.colors.border,
                borderWidth: 1,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing[3],
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
                backgroundColor: theme.colors.surface,
                minHeight: 80,
                textAlignVertical: 'top',
              }}
            />
            {reasonError && (
              <Text accessibilityRole="alert" style={{ color: theme.colors.error, marginTop: theme.spacing[1] }} testID="scr009-reason-error">
                {reasonError}
              </Text>
            )}
          </View>
        )}

        {/* Error message */}
        {cancellationState.error && (
          <View
            style={[
              localStyles.errorPanel,
              {
                backgroundColor: `${theme.colors.error}10`,
                borderColor: theme.colors.error,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing[3],
                marginBottom: theme.spacing[4],
              },
            ]}
            accessibilityRole="alert"
            testID="scr009-error"
          >
            <Text
              style={{
                color: theme.colors.error,
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {typeof cancellationState.error === 'string' ? cancellationState.error : cancellationState.error.message}
            </Text>
          </View>
        )}

        {/* Success message */}
        {cancellationState.data && !cancellationState.error && (
          <View
            style={{
              backgroundColor: `${theme.colors.success}10`,
              borderColor: theme.colors.success,
              borderWidth: 1,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[3],
              marginBottom: theme.spacing[4],
            }}
            accessibilityRole="alert"
            testID="scr009-success"
          >
            <Text
              style={{
                color: theme.colors.success,
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              Cancellation request submitted successfully.
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={localStyles.buttonRow}>
          <Pressable
            ref={dismissButtonRef}
            onPress={handleDismiss}
            accessibilityRole="button"
            accessibilityLabel="Dismiss cancellation dialog"
            testID="scr009-dismiss"
            style={[
              localStyles.secondaryButton,
              {
                borderColor: theme.colors.secondary,
                borderRadius: theme.borderRadius.md,
                paddingVertical: theme.spacing[3],
                paddingHorizontal: theme.spacing[5],
                marginRight: theme.spacing[3],
              },
            ]}
          >
            <Text
              style={{
                color: theme.colors.secondary,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {cancellationState.data ? 'Close' : 'Dismiss'}
            </Text>
          </Pressable>

          {!isTerminal && !cancellationState.data && (
            <Pressable
              onPress={handleConfirm}
              disabled={!isValidExecutionId || !canCancel || !reason.trim() || cancellationState.loading}
              accessibilityRole="button"
              accessibilityLabel="Confirm cancellation"
              accessibilityState={{ disabled: !isValidExecutionId || !canCancel || !reason.trim() || cancellationState.loading }}
              testID="scr009-confirm"
              style={[
                localStyles.dangerButton,
                {
                  backgroundColor:
                    !reason.trim() || cancellationState.loading
                      ? `${theme.colors.error}40`
                      : theme.colors.error,
                  borderRadius: theme.borderRadius.md,
                  paddingVertical: theme.spacing[3],
                  paddingHorizontal: theme.spacing[5],
                  flex: 1,
                },
              ]}
            >
              {cancellationState.loading ? (
                <ActivityIndicator
                  size="small"
                  color={theme.colors.onPrimary}
                  accessibilityLabel="Processing cancellation"
                />
              ) : (
                <Text
                  style={{
                    color: theme.colors.onPrimary,
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.semibold,
                    fontFamily: theme.typography.fontFamily,
                  }}
                >
                  Confirm Cancellation
                </Text>
              )}
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────

const localStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dialog: {
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  warningPanel: {
    borderWidth: 1,
  },
  errorPanel: {
    borderWidth: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  secondaryButton: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SCR009Screen;
