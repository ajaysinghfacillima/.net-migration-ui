// TR: LLD-SCR001
// Migration Source Submission screen (UC_001, API_001)
// Route: MigrationSubmission (/migrations/new)

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { v4 as uuidv4 } from 'uuid';

import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { useTheme } from '@/shared/hooks/useTheme';
import { generateCorrelationId } from '@/shared/hooks/useCorrelationId';
import {
  createMigration,
  fetchSubmissionOptions,
  validateGovernance,
  selectLocalSourceFile,
  uploadLocalSource,
  validateLocalSourceFile,
  UploadReferenceExpiredError,
} from '@/features/migration/services';
import {
  clearMigrationState,
  clearMigrationError,
} from '@/features/migration/store';
import type { MigrationData } from '@/features/migration/store/migrationSlice';
import type {
  CreateMigrationRequest,
  ExecutionProfile,
  SourceProviderType,
  SourceConnection,
  EnabledSourceProvider,
} from '@/features/migration/types';
import { SOURCE_PROVIDER_LABELS, isValidCommitReference } from '@/features/migration/types';
import { LoadingIndicator } from '@/shared/ui';
import {
  isValidSourceReference,
  isValidArtifactName,
  containsProhibitedContent,
} from '@/shared/utils/validators';

// ─── Navigation Types ─────────────────────────────────────────────

type RootStackParamList = {
  MigrationSubmission: undefined;
  ExecutionStatus: { executionId: string };
  ArtifactManifest: { executionId: string };
  EvidenceManifest: { executionId: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'MigrationSubmission'>;

// ─── Local Form State Types ──────────────────────────────────────

interface FieldErrors {
  sourceReference: string | null;
  revision: string | null;
  inputCommit: string | null;
  credentialReference: string | null;
  executionProfile: string | null;
  requestedArtifactName: string | null;
  uploadReference: string | null;
}

const EMPTY_FIELD_ERRORS: FieldErrors = {
  sourceReference: null,
  revision: null,
  inputCommit: null,
  credentialReference: null,
  executionProfile: null,
  requestedArtifactName: null,
  uploadReference: null,
};

// ─── Component ────────────────────────────────────────────────────

const MigrationSubmissionContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 768;
  const validationSummaryRef = useRef<View>(null);

  // Redux state
  const migrationState = useAppSelector((state) => state.migration);
  const optionsState = useAppSelector((state) => state.submissionOptions);
  const activeScope = useAppSelector((state) => state.auth.scope);

  // Form state
  const [selectedProvider, setSelectedProvider] = useState<SourceProviderType | null>(null);
  const [sourceReference, setSourceReference] = useState('');
  const [revision, setRevision] = useState('');
  const [inputCommit, setInputCommit] = useState('');
  const [credentialRef, setCredentialRef] = useState('');
  const [selectedProfileId, setSelectedProfileId] = useState('');
  const [requestedArtifactName, setRequestedArtifactName] = useState('');
  const [localUploadRef, setLocalUploadRef] = useState<string | null>(null);
  const [uploadState, setUploadState] = useState<'idle' | 'selecting' | 'validating' | 'uploading' | 'completed' | 'cancelled' | 'failed' | 'expired'>('idle');
  // Keeps the confirmation visible while navigation transitions after the
  // Redux result is cleared.
  const [submittedMigration, setSubmittedMigration] = useState<MigrationData | null>(null);

  // Idempotency key - generated once and retained across retries
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => uuidv4());
  const lastPayloadFingerprintRef = useRef<string | null>(null);
  const uploadControllerRef = useRef<AbortController | null>(null);
  const migrationControllerRef = useRef<AbortController | null>(null);

  // Client-side field validation errors
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>(EMPTY_FIELD_ERRORS);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  // Load submission options on mount
  useEffect(() => {
    const controller = new AbortController();
    const correlationId = generateCorrelationId();
    void fetchSubmissionOptions(dispatch, correlationId, controller.signal);

    return () => {
      uploadControllerRef.current?.abort();
      migrationControllerRef.current?.abort();
      controller.abort();
      // Submission state is route-scoped. Clearing it prevents a prior success
      // from navigating immediately when this form is opened again.
      dispatch(clearMigrationState());
    };
  }, [dispatch]);

  // Auto-select default profile when options load
  useEffect(() => {
    if (optionsState.data?.profiles && !selectedProfileId) {
      const defaultProfile = optionsState.data.profiles.find((p) => p.isDefault);
      if (defaultProfile) {
        setSelectedProfileId(defaultProfile.id);
      }
    }
  }, [optionsState.data?.profiles, selectedProfileId]);

  // Navigate on successful submission
  useEffect(() => {
    if (migrationState.data?.executionId && !migrationState.loading && !migrationState.error) {
      const submitted = migrationState.data;
      const { executionId } = submitted;
      // Clear before navigating so this transient result cannot be replayed on
      // a later visit to the submission route.
      setSubmittedMigration(submitted);
      dispatch(clearMigrationState());
      navigation.navigate('ExecutionStatus', {
        executionId,
      });
    }
  }, [dispatch, migrationState.data, migrationState.loading, migrationState.error, navigation]);

  // Enabled source providers from submission options
  const enabledProviders = useMemo<EnabledSourceProvider[]>(() => {
    if (!optionsState.data?.sourceProviders) return [];
    return optionsState.data.sourceProviders.filter((p) => p.enabled);
  }, [optionsState.data?.sourceProviders]);

  // Clear provider-specific fields when source type changes
  const handleProviderChange = useCallback(
    (provider: SourceProviderType) => {
      if (provider === selectedProvider) return;
      // Clear all provider-specific values
      setSourceReference('');
      setRevision('');
      setInputCommit('');
      setCredentialRef('');
      setLocalUploadRef(null);
      setUploadState('idle');
      setFieldErrors(EMPTY_FIELD_ERRORS);
      setHasAttemptedSubmit(false);
      dispatch(clearMigrationError());
      setSelectedProvider(provider);
      setIdempotencyKey(uuidv4());
    },
    [selectedProvider, dispatch],
  );

  // Resolved profile and version
  const resolvedProfile = useMemo<ExecutionProfile | undefined>(() => {
    if (!selectedProfileId || !optionsState.data?.profiles) return undefined;
    return optionsState.data.profiles.find((p) => p.id === selectedProfileId);
  }, [selectedProfileId, optionsState.data?.profiles]);
  const selectedCompatibility = useMemo(() => optionsState.data?.compatibilityRules?.find((rule) => rule.providerType === selectedProvider && rule.profileId === selectedProfileId), [optionsState.data?.compatibilityRules, selectedProvider, selectedProfileId]);

  // Credential references
  const credentialReferences = useMemo<SourceConnection[]>(
    () => optionsState.data?.credentialReferences ?? [],
    [optionsState.data?.credentialReferences],
  );

  // ─── Client-side validation ─────────────────────────────────────

  const validateForm = useCallback((): boolean => {
    const errors: FieldErrors = { ...EMPTY_FIELD_ERRORS };
    let valid = true;

    // Source provider must be selected
    if (!selectedProvider || !enabledProviders.some((provider) => provider.type === selectedProvider && provider.enabled)) {
      errors.sourceReference = 'The selected source provider is no longer available.';
      valid = false;
    }

    // Source reference validation per provider type
    if (selectedProvider === 'localUpload') {
      if (!localUploadRef) {
        errors.uploadReference = 'An approved upload reference is required.';
        valid = false;
      }
    } else if (selectedProvider) {
      if (!sourceReference.trim()) {
        errors.sourceReference = 'Source reference is required.';
        valid = false;
      } else if (!isValidSourceReference(sourceReference.trim())) {
        errors.sourceReference =
          'Source reference contains invalid characters or prohibited content.';
        valid = false;
      } else if (containsProhibitedContent(sourceReference.trim())) {
        errors.sourceReference =
          'Source reference must not contain credentials, tokens, or secrets.';
        valid = false;
      }
    }

    // Revision validation (optional but must be safe if provided)
    if (revision.trim() && !isValidCommitReference(revision.trim())) {
      errors.revision = 'Revision must be a safe immutable reference.';
      valid = false;
    }
    if (inputCommit.trim() && !isValidCommitReference(inputCommit.trim())) {
      errors.inputCommit = 'Input commit must be a safe immutable reference.';
      valid = false;
    }
    if (revision.trim() && inputCommit.trim() && revision.trim() !== inputCommit.trim() && selectedProvider === 'gitBundle') {
      errors.inputCommit = 'Revision and input commit must match for a git bundle.';
      valid = false;
    }

    // Execution profile must be selected with version
    if (!selectedProfileId || !resolvedProfile) {
      errors.executionProfile = 'An approved execution profile is required.';
      valid = false;
    } else if (!resolvedProfile.version) {
      errors.executionProfile = 'The selected profile has no immutable version.';
      valid = false;
    } else if (selectedCompatibility && !selectedCompatibility.enabled) {
      errors.executionProfile = selectedCompatibility.message ?? 'The selected provider and profile are incompatible.';
      valid = false;
    }

    if (credentialRef && !credentialReferences.some((credential) => credential.id === credentialRef && (!selectedProvider || credential.provider.trim().toLowerCase() === selectedProvider.toLowerCase()))) {
      errors.credentialReference = 'Select an approved credential reference.';
      valid = false;
    }

    // Artifact name validation (optional but must be valid if provided)
    if (requestedArtifactName.trim()) {
      if (!isValidArtifactName(requestedArtifactName.trim())) {
        errors.requestedArtifactName =
          'Artifact name contains invalid characters or exceeds maximum length.';
        valid = false;
      }
    }

    setFieldErrors(errors);
    return valid;
  }, [
    selectedProvider,
    enabledProviders,
    sourceReference,
    revision,
    inputCommit,
    selectedProfileId,
    resolvedProfile,
    selectedCompatibility,
    requestedArtifactName,
    localUploadRef,
    credentialRef,
    credentialReferences,
  ]);

  // Check if form can be submitted (lightweight check for button state)
  const isFormValid = useMemo<boolean>(() => {
    if (!selectedProvider || !enabledProviders.some((provider) => provider.type === selectedProvider && provider.enabled)) return false;
    if (!selectedProfileId || !resolvedProfile?.version || selectedCompatibility?.enabled === false) return false;

    if (selectedProvider === 'localUpload') {
      return localUploadRef != null;
    }
    return sourceReference.trim().length > 0;
  }, [selectedProvider, selectedProfileId, resolvedProfile, selectedCompatibility, sourceReference, localUploadRef]);

  // Build source reference from provider fields
  const buildSourceReference = useCallback((): string => {
    if (selectedProvider === 'localUpload') {
      return localUploadRef ?? '';
    }
    return sourceReference.trim();
  }, [selectedProvider, sourceReference, localUploadRef]);

  // Submit handler
  const handleSubmit = useCallback(async () => {
    setHasAttemptedSubmit(true);

    if (!validateForm()) {
      // Focus the validation summary for accessibility
      validationSummaryRef.current?.setNativeProps?.({});
      return;
    }

    if (migrationState.submitting) return;
    if (!selectedProvider || !resolvedProfile) return;

    const request: CreateMigrationRequest = {
      source: {
        type: selectedProvider,
        reference: buildSourceReference(),
        ...(selectedProvider !== 'localUpload' && revision.trim()
          ? { revision: revision.trim() }
          : {}),
        ...(credentialRef ? { credentialReference: credentialRef } : {}),
        ...(selectedProvider !== 'localUpload'
          ? { provider: selectedProvider }
          : {}),
      },
      executionProfileId: selectedProfileId,
      executionProfileVersion: resolvedProfile.version,
      ...(inputCommit.trim() ? { inputCommit: inputCommit.trim() } : {}),
      ...(requestedArtifactName.trim()
        ? { requestedArtifactName: requestedArtifactName.trim() }
        : {}),
    };

    const governance = await validateGovernance(selectedProvider, selectedProfileId, resolvedProfile.version, generateCorrelationId(), activeScope);
    if (!governance.valid) {
      dispatch(clearMigrationError());
      setFieldErrors((current) => ({ ...current, executionProfile: governance.message }));
      setHasAttemptedSubmit(true);
      return;
    }

    const fingerprint = JSON.stringify(request);
    const payloadKey = lastPayloadFingerprintRef.current && lastPayloadFingerprintRef.current !== fingerprint ? uuidv4() : idempotencyKey;
    if (payloadKey !== idempotencyKey) setIdempotencyKey(payloadKey);
    lastPayloadFingerprintRef.current = fingerprint;
    const correlationId = generateCorrelationId();

    migrationControllerRef.current?.abort();
    const controller = new AbortController();
    migrationControllerRef.current = controller;
    await createMigration(dispatch, request, payloadKey, correlationId, controller.signal);
  }, [
    validateForm,
    migrationState.submitting,
    selectedProvider,
    resolvedProfile,
    buildSourceReference,
    revision,
    inputCommit,
    credentialRef,
    selectedProfileId,
    requestedArtifactName,
    idempotencyKey,
    dispatch,
    validateGovernance,
    activeScope,
    enabledProviders,
  ]);

  // Clear form and generate new idempotency key
  const handleClearForm = useCallback(() => {
    setSelectedProvider(null);
    setSourceReference('');
    setRevision('');
    setInputCommit('');
    setCredentialRef('');
    setSelectedProfileId('');
    setRequestedArtifactName('');
    setLocalUploadRef(null);
    setUploadState('idle');
    setSubmittedMigration(null);
    setFieldErrors(EMPTY_FIELD_ERRORS);
    setHasAttemptedSubmit(false);
    setIdempotencyKey(uuidv4());
    dispatch(clearMigrationState());
  }, [dispatch]);

  // API_006 is intentionally completed before API_001 receives the immutable source reference.
  const handleLocalUploadSelect = useCallback(async () => {
    uploadControllerRef.current?.abort();
    const uploadController = new AbortController();
    uploadControllerRef.current = uploadController;
    setFieldErrors((errors) => ({ ...errors, uploadReference: null }));
    setLocalUploadRef(null);
    setUploadState('selecting');
    try {
      const file = await selectLocalSourceFile();
      setUploadState('validating');
      const validationError = validateLocalSourceFile(file);
      if (validationError) {
        setFieldErrors((errors) => ({ ...errors, uploadReference: validationError }));
        setUploadState('failed');
        return;
      }
      setUploadState('uploading');
      const sourceReference = await uploadLocalSource(file, generateCorrelationId(), uploadController.signal);
      setLocalUploadRef(sourceReference);
      setUploadState('completed');
    } catch (error) {
      setUploadState(uploadController.signal.aborted ? 'cancelled' : error instanceof UploadReferenceExpiredError ? 'expired' : 'failed');
      setFieldErrors((errors) => ({
        ...errors,
        uploadReference: error instanceof Error ? error.message : 'The source archive could not be uploaded.',
      }));
    }
  }, []);

  const handleRetryOptions = useCallback(() => {
    void fetchSubmissionOptions(dispatch, generateCorrelationId());
  }, [dispatch]);

  // Map API field errors to inline messages
  const getFieldError = useCallback(
    (fieldPath: string): string | null => {
      // Check client-side errors first
      const clientError = fieldErrors[fieldPath as keyof FieldErrors] ?? null;
      if (clientError) return clientError;

      // Check server-side field errors from the API response
      const serverFieldErrors = migrationState.error?.fieldErrors;
      if (serverFieldErrors) {
        const serverError = serverFieldErrors[fieldPath];
        if (serverError && serverError.length > 0) {
          return serverError[0];
        }
        // Also check nested paths like "source.reference"
        const nestedPath = `source.${fieldPath}`;
        const nestedError = serverFieldErrors[nestedPath];
        if (nestedError && nestedError.length > 0) {
          return nestedError[0];
        }
      }

      return null;
    },
    [fieldErrors, migrationState.error?.fieldErrors],
  );

  // Collect all validation errors for the summary
  const validationSummary = useMemo<string[]>(() => {
    const errors: string[] = [];
    const allFieldErrors = { ...fieldErrors };

    // Add client-side errors
    for (const key of Object.keys(allFieldErrors)) {
      const err = allFieldErrors[key as keyof FieldErrors];
      if (err) errors.push(err);
    }

    // Add server-side field errors
    if (migrationState.error?.fieldErrors) {
      for (const key of Object.keys(migrationState.error.fieldErrors)) {
        const msgs = migrationState.error.fieldErrors[key];
        if (msgs) {
          for (const msg of msgs) {
            if (!errors.includes(msg)) {
              errors.push(msg);
            }
          }
        }
      }
    }

    return errors;
  }, [fieldErrors, migrationState.error?.fieldErrors]);

  // ─── Loading State ────────────────────────────────────────────────

  if (optionsState.loading) {
    return (
      <View
        style={[styles.centeredContainer, { backgroundColor: theme.colors.background }]}
        accessibilityRole="none"
      >
        <LoadingIndicator
          message="Loading submission options..."
          size="large"
          testID="scr001-loading"
        />
      </View>
    );
  }

  // ─── Error State (options fetch failed) ───────────────────────────

  if (optionsState.error && !optionsState.data) {
    return (
      <View style={[styles.centeredContainer, { backgroundColor: theme.colors.background }]}>
        <View
          style={[
            styles.errorPanel,
            {
              backgroundColor: `${theme.colors.error}10`,
              borderColor: theme.colors.error,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[5],
              margin: theme.spacing[5],
            },
          ]}
          accessibilityRole="alert"
          testID="scr001-options-error"
        >
          <Text
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
          >
            Failed to load submission options
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {optionsState.error}
          </Text>
          <Pressable
            onPress={handleRetryOptions}
            accessibilityRole="button"
            accessibilityLabel="Retry loading submission options"
            style={[styles.primaryButton, { marginTop: theme.spacing[4] }]}
            testID="scr001-options-retry"
          >
            <Text style={{ color: theme.colors.onPrimary, fontWeight: theme.typography.weights.semibold }}>
              Retry
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // ─── Empty State (no providers or profiles available) ─────────────

  const hasNoProviders = optionsState.data && enabledProviders.length === 0;
  const hasNoProfiles = optionsState.data && optionsState.data.profiles.length === 0;

  if (hasNoProviders || hasNoProfiles) {
    return (
      <View style={[styles.centeredContainer, { backgroundColor: theme.colors.background }]}>
        <View
          style={[
            styles.emptyPanel,
            {
              padding: theme.spacing[5],
              margin: theme.spacing[5],
            },
          ]}
          accessibilityRole="text"
          testID="scr001-empty"
        >
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.md,
              fontFamily: theme.typography.fontFamily,
              textAlign: 'center',
              marginBottom: theme.spacing[2],
            }}
          >
            {hasNoProviders && hasNoProfiles
              ? 'No source providers or execution profiles are available.'
              : hasNoProviders
                ? 'No enabled source providers are available.'
                : 'No execution profiles are available.'}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              textAlign: 'center',
            }}
          >
            Migration submission cannot be started with your current access and configuration.
            Please contact an authorised operations or platform administrator.
          </Text>
        </View>
      </View>
    );
  }

  // ─── Default State ────────────────────────────────────────────────

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={[styles.contentContainer, { padding: theme.spacing[5] }]}
      testID="scr001-scroll"
      accessibilityLabel="Migration Source Submission form"
    >
      {/* Section Header */}
      <View style={[styles.sectionHeader, { marginBottom: theme.spacing[5] }]}>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.xl,
            fontWeight: theme.typography.weights.bold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[2],
          }}
          accessibilityRole="header"
          testID="scr001-title"
        >
          Migration Source Submission
        </Text>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.sm,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          Submit a source repository or bundle for autonomous .NET 10 migration analysis and
          execution.
        </Text>
      </View>

      {/* Authorised Requestor Info Panel */}
      <View
        style={[
          styles.infoPanel,
          {
            backgroundColor: `${theme.colors.info}10`,
            borderColor: theme.colors.info,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing[4],
            marginBottom: theme.spacing[4],
          },
        ]}
        accessibilityRole="text"
        accessibilityLabel="Authorised requestor information"
        testID="scr001-auth-info"
      >
        <Text
          style={{
            color: theme.colors.info,
            fontSize: theme.typography.sizes.md,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[1],
          }}
        >
          Authorised Requestor
        </Text>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.sm,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          Only authorised requestors may submit migration sources. Your identity is verified through
          your authenticated session.
        </Text>
      </View>

      {/* Source Policy Warning */}
      <View
        style={[
          styles.infoPanel,
          {
            backgroundColor: `${theme.colors.warning}10`,
            borderColor: theme.colors.warning,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing[4],
            marginBottom: theme.spacing[5],
          },
        ]}
        accessibilityRole="alert"
        accessibilityLabel="Source policy guidance"
        testID="scr001-policy-warning"
      >
        <Text
          style={{
            color: theme.colors.warning,
            fontSize: theme.typography.sizes.md,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[1],
          }}
        >
          Source Policy Guidance
        </Text>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.sm,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          Do not include passwords, tokens, API keys, or filesystem paths in any submission fields.
          Credentials must be referenced through registered credential stores only.
        </Text>
      </View>

      {/* Source Provider Selector */}
      <View style={{ marginBottom: theme.spacing[5] }}>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.md,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[3],
          }}
          nativeID="scr001-provider-label"
        >
          Source Provider
        </Text>
        <View
          style={[styles.providerRow, isSmallScreen ? styles.optionGridSmall : styles.optionGridWide]}
          accessibilityRole="radiogroup"
          accessibilityLabelledBy="scr001-provider-label"
        >
          {enabledProviders.map((provider) => {
            const isSelected = selectedProvider === provider.type;
            return (
              <Pressable
                key={provider.type}
                onPress={() => handleProviderChange(provider.type)}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected }}
                accessibilityLabel={provider.label || SOURCE_PROVIDER_LABELS[provider.type]}
                testID={`scr001-provider-${provider.type}`}
                style={[
                  styles.providerButton,
                  {
                    backgroundColor: isSelected
                      ? `${theme.colors.primary}20`
                      : theme.colors.surface,
                    borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                    borderRadius: theme.borderRadius.md,
                    paddingHorizontal: theme.spacing[4],
                    paddingVertical: theme.spacing[3],
                    marginRight: theme.spacing[2],
                    marginBottom: theme.spacing[2],
                  },
                ]}
              >
                <Text
                  style={{
                    color: isSelected ? theme.colors.primary : theme.colors.text,
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: isSelected
                      ? theme.typography.weights.semibold
                      : theme.typography.weights.regular,
                    fontFamily: theme.typography.fontFamily,
                  }}
                >
                  {provider.label || SOURCE_PROVIDER_LABELS[provider.type]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Conditional Panels Based on Provider */}

      {/* Local Upload */}
      {selectedProvider === 'localUpload' && (
        <View style={{ marginBottom: theme.spacing[5] }}>
          <View
            style={[
              styles.uploadDropzone,
              {
                borderColor: getFieldError('uploadReference')
                  ? theme.colors.error
                  : theme.colors.border,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing[6],
                backgroundColor: theme.colors.surface,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Upload source archive. Tap to select a file."
            testID="scr001-upload-dropzone"
          >
            <Pressable
              onPress={handleLocalUploadSelect}
              style={styles.uploadPressable}
              accessibilityRole="button"
              accessibilityLabel="Select file to upload"
            >
              <Text
                style={{
                  color: theme.colors.primary,
                  fontSize: theme.typography.sizes.xl,
                  marginBottom: theme.spacing[2],
                }}
              >
                {'\u2601'}
              </Text>
              {localUploadRef ? (
                <Text
                  style={{
                    color: theme.colors.success,
                    fontSize: theme.typography.sizes.md,
                    fontFamily: theme.typography.fontFamily,
                    textAlign: 'center',
                  }}
                >
                  Upload approved: {localUploadRef}
                </Text>
              ) : (
                <>
                  <Text
                    style={{
                      color: theme.colors.textSecondary,
                      fontSize: theme.typography.sizes.md,
                      fontFamily: theme.typography.fontFamily,
                      textAlign: 'center',
                    }}
                  >
                    Tap to select a source archive for upload
                  </Text>
                  <Text
                    style={{
                      color: theme.colors.textSecondary,
                      fontSize: theme.typography.sizes.xs,
                      fontFamily: theme.typography.fontFamily,
                      marginTop: theme.spacing[1],
                    }}
                  >
                    Supported formats: .zip, .tar.gz
                  </Text>
                </>
              )}
            </Pressable>
          </View>
          {/* Upload progress indicator */}
          {(uploadState === 'selecting' || uploadState === 'validating' || uploadState === 'uploading') && (
            <View
              style={{ marginTop: theme.spacing[2] }}
              accessibilityRole="progressbar"
              accessibilityLabel="Uploading source archive"
              testID="scr001-upload-progress"
            >
              <View
                style={{
                  height: 4,
                  backgroundColor: `${theme.colors.primary}30`,
                  borderRadius: 2,
                }}
              >
              <ActivityIndicator size="small" color={theme.colors.primary} />
              </View>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginTop: theme.spacing[1],
                  textAlign: 'center',
                }}
              >
                Uploading… progress is indeterminate.
              </Text>
            </View>
          )}
          {/* Upload field error */}
          {hasAttemptedSubmit && getFieldError('uploadReference') && (
            <Text
              accessibilityRole="alert"
              style={{
                color: theme.colors.error,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[1],
              }}
              testID="scr001-upload-error"
            >
              {getFieldError('uploadReference')}
            </Text>
          )}
        </View>
      )}

      {/* GitHub Repository */}
      {selectedProvider === 'github' && (
        <View style={{ marginBottom: theme.spacing[5] }}>
          {/* Repository reference */}
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
            nativeID="scr001-repo-label"
          >
            Repository Reference *
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
            nativeID="scr001-repo-help"
          >
            The approved GitHub repository reference (e.g. https://github.com/org/repo).
          </Text>
          <RNTextInput
              value={sourceReference}
              onChangeText={setSourceReference}
              placeholder="e.g. https://github.com/org/repo"
              placeholderTextColor={theme.colors.textSecondary}
              accessibilityLabel="Repository reference URL"
              testID="scr001-repo-url-input"
              autoCapitalize="none"
              autoCorrect={false}
              style={[
                styles.textInputField,
                {
                  color: theme.colors.text,
                  borderColor:
                    hasAttemptedSubmit && getFieldError('sourceReference')
                      ? theme.colors.error
                      : theme.colors.border,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing[3],
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamily,
                  backgroundColor: theme.colors.surface,
                },
              ]}
            />
          {hasAttemptedSubmit && getFieldError('sourceReference') && (
            <Text
              accessibilityRole="alert"
              style={{
                color: theme.colors.error,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[1],
              }}
              testID="scr001-source-error"
            >
              {getFieldError('sourceReference')}
            </Text>
          )}

          {/* Revision */}
          <View style={{ marginTop: theme.spacing[4] }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                fontFamily: theme.typography.fontFamily,
                marginBottom: theme.spacing[2],
              }}
              nativeID="scr001-revision-label"
            >
              Revision (branch, tag, or commit SHA)
            </Text>
            <RNTextInput
              value={revision}
              onChangeText={setRevision}
              placeholder="main"
              placeholderTextColor={theme.colors.textSecondary}
              accessibilityLabel="Revision reference"
              accessibilityLabelledBy="scr001-revision-label"
              testID="scr001-revision"
              autoCapitalize="none"
              autoCorrect={false}
              style={[
                styles.textInputField,
                {
                  color: theme.colors.text,
                  borderColor:
                    hasAttemptedSubmit && getFieldError('revision')
                      ? theme.colors.error
                      : theme.colors.border,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing[3],
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamily,
                  backgroundColor: theme.colors.surface,
                },
              ]}
            />
            {hasAttemptedSubmit && getFieldError('revision') && (
              <Text
                accessibilityRole="alert"
                style={{
                  color: theme.colors.error,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginTop: theme.spacing[1],
                }}
              >
                {getFieldError('revision')}
              </Text>
            )}
          </View>

          {/* Credential reference selector */}
          <View style={{ marginTop: theme.spacing[4] }}>
            <Text style={{ color: theme.colors.text, fontSize: theme.typography.sizes.sm, marginBottom: theme.spacing[2] }}>Input commit (optional)</Text>
            <RNTextInput value={inputCommit} onChangeText={setInputCommit} placeholder="Commit SHA" placeholderTextColor={theme.colors.textSecondary} accessibilityLabel="Input commit" testID="scr001-input-commit" autoCapitalize="none" autoCorrect={false} style={[styles.textInputField, { color: theme.colors.text, borderColor: theme.colors.border, borderRadius: theme.borderRadius.md, padding: theme.spacing[3], backgroundColor: theme.colors.surface }]} />
          </View>

          {/* Credential reference selector */}
          <View style={{ marginTop: theme.spacing[4] }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                fontFamily: theme.typography.fontFamily,
                marginBottom: theme.spacing[2],
              }}
              nativeID="scr001-cred-label"
            >
              Credential Reference (optional)
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginBottom: theme.spacing[2],
              }}
            >
              Select an approved credential reference for private repository access. Never enter raw
              credentials.
            </Text>
            <View
              style={styles.credentialRow}
              accessibilityRole="radiogroup"
              accessibilityLabelledBy="scr001-cred-label"
            >
              {credentialReferences.map((conn) => {
                const isSelected = credentialRef === conn.id;
                return (
                  <Pressable
                    key={conn.id}
                    onPress={() => setCredentialRef(isSelected ? '' : conn.id)}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: isSelected }}
                    accessibilityLabel={`Credential: ${conn.name}`}
                    testID={`scr001-credential-${conn.id}`}
                    style={[
                      styles.providerButton,
                      {
                        backgroundColor: isSelected
                          ? `${theme.colors.primary}20`
                          : theme.colors.surface,
                        borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                        borderRadius: theme.borderRadius.md,
                        paddingHorizontal: theme.spacing[3],
                        paddingVertical: theme.spacing[2],
                        marginRight: theme.spacing[2],
                        marginBottom: theme.spacing[2],
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: isSelected ? theme.colors.primary : theme.colors.text,
                        fontSize: theme.typography.sizes.sm,
                        fontFamily: theme.typography.fontFamily,
                      }}
                    >
                      {conn.name}
                    </Text>
                  </Pressable>
                );
              })}
              {credentialReferences.length === 0 && (
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.sm,
                    fontFamily: theme.typography.fontFamily,
                  }}
                >
                  No registered credentials available.
                </Text>
              )}
            </View>
          </View>
        </View>
      )}

      {/* Git Bundle */}
      {selectedProvider === 'gitBundle' && (
        <View style={{ marginBottom: theme.spacing[5] }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
            nativeID="scr001-bundle-label"
          >
            Bundle Reference *
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
            nativeID="scr001-bundle-help"
          >
            The approved Git bundle reference identifier.
          </Text>
          <RNTextInput
            value={sourceReference}
            onChangeText={setSourceReference}
            placeholder="e.g. bundle://store/my-bundle-id"
            placeholderTextColor={theme.colors.textSecondary}
            accessibilityLabel="Git bundle reference"
            accessibilityLabelledBy="scr001-bundle-label"
            accessibilityHint="The approved Git bundle reference identifier."
            testID="scr001-bundle-ref"
            autoCapitalize="none"
            autoCorrect={false}
            style={[
              styles.textInputField,
              {
                color: theme.colors.text,
                borderColor:
                  hasAttemptedSubmit && getFieldError('sourceReference')
                    ? theme.colors.error
                    : theme.colors.border,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing[3],
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
                backgroundColor: theme.colors.surface,
              },
            ]}
          />
          {hasAttemptedSubmit && getFieldError('sourceReference') && (
            <Text
              accessibilityRole="alert"
              style={{
                color: theme.colors.error,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[1],
              }}
              testID="scr001-source-error"
            >
              {getFieldError('sourceReference')}
            </Text>
          )}
        </View>
      )}

      {/* Registered Provider */}
      {selectedProvider === 'registeredProvider' && (
        <View style={{ marginBottom: theme.spacing[5] }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
            nativeID="scr001-regprov-label"
          >
            Provider Source Reference *
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
            nativeID="scr001-regprov-help"
          >
            The approved registered provider source reference.
          </Text>
          <RNTextInput
            value={sourceReference}
            onChangeText={setSourceReference}
            placeholder="e.g. provider://my-registered-source"
            placeholderTextColor={theme.colors.textSecondary}
            accessibilityLabel="Registered provider source reference"
            accessibilityLabelledBy="scr001-regprov-label"
            accessibilityHint="The approved registered provider source reference."
            testID="scr001-provider-source-ref"
            autoCapitalize="none"
            autoCorrect={false}
            style={[
              styles.textInputField,
              {
                color: theme.colors.text,
                borderColor:
                  hasAttemptedSubmit && getFieldError('sourceReference')
                    ? theme.colors.error
                    : theme.colors.border,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing[3],
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
                backgroundColor: theme.colors.surface,
              },
            ]}
          />
          {hasAttemptedSubmit && getFieldError('sourceReference') && (
            <Text
              accessibilityRole="alert"
              style={{
                color: theme.colors.error,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[1],
              }}
              testID="scr001-source-error"
            >
              {getFieldError('sourceReference')}
            </Text>
          )}
        </View>
      )}

      {/* Execution Profile Selector */}
      <View style={{ marginBottom: theme.spacing[5] }}>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.md,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[3],
          }}
          nativeID="scr001-profile-label"
        >
          Execution Profile *
        </Text>
        <View
          style={[styles.providerRow, isSmallScreen ? styles.optionGridSmall : styles.optionGridWide]}
          accessibilityRole="radiogroup"
          accessibilityLabelledBy="scr001-profile-label"
        >
          {(optionsState.data?.profiles ?? []).map((profile) => {
            const isSelected = selectedProfileId === profile.id;
            return (
              <Pressable
                key={profile.id}
                onPress={() => setSelectedProfileId(profile.id)}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected }}
                accessibilityLabel={`Profile: ${profile.name}${profile.isDefault ? ' (default)' : ''}, version ${profile.version}`}
                testID={`scr001-profile-${profile.id}`}
                style={[
                  styles.providerButton,
                  {
                    backgroundColor: isSelected
                      ? `${theme.colors.primary}20`
                      : theme.colors.surface,
                    borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                    borderRadius: theme.borderRadius.md,
                    paddingHorizontal: theme.spacing[4],
                    paddingVertical: theme.spacing[3],
                    marginRight: theme.spacing[2],
                    marginBottom: theme.spacing[2],
                  },
                ]}
              >
                <Text
                  style={{
                    color: isSelected ? theme.colors.primary : theme.colors.text,
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: isSelected
                      ? theme.typography.weights.semibold
                      : theme.typography.weights.regular,
                    fontFamily: theme.typography.fontFamily,
                  }}
                >
                  {profile.name}
                  {profile.isDefault ? ' (default)' : ''}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {hasAttemptedSubmit && getFieldError('executionProfile') && (
          <Text
            accessibilityRole="alert"
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[1],
            }}
            testID="scr001-profile-error"
          >
            {getFieldError('executionProfile')}
          </Text>
        )}
      </View>

      {/* Immutable Profile Version (read-only) */}
      {resolvedProfile && (
        <View
          style={[
            styles.readOnlyField,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[4],
              marginBottom: theme.spacing[5],
            },
          ]}
          accessibilityRole="text"
          accessibilityLabel={`Immutable profile version: ${resolvedProfile.version}`}
          testID="scr001-profile-version"
        >
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Immutable Profile Version (read-only)
          </Text>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {resolvedProfile.version}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[1],
            }}
          >
            {resolvedProfile.description}
          </Text>
        </View>
      )}

      {/* Requested Artifact Name */}
      <View style={{ marginBottom: theme.spacing[5] }}>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.sm,
            fontWeight: theme.typography.weights.medium,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[2],
          }}
          nativeID="scr001-artifact-label"
        >
          Requested Artifact Name (optional)
        </Text>
        <RNTextInput
          value={requestedArtifactName}
          onChangeText={setRequestedArtifactName}
          placeholder="e.g. my-migration-output"
          placeholderTextColor={theme.colors.textSecondary}
          accessibilityLabel="Requested artifact name"
          accessibilityLabelledBy="scr001-artifact-label"
          testID="scr001-artifact-name"
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={255}
          style={[
            styles.textInputField,
            {
              color: theme.colors.text,
              borderColor:
                hasAttemptedSubmit && getFieldError('requestedArtifactName')
                  ? theme.colors.error
                  : theme.colors.border,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[3],
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              backgroundColor: theme.colors.surface,
            },
          ]}
        />
        {hasAttemptedSubmit && getFieldError('requestedArtifactName') && (
          <Text
            accessibilityRole="alert"
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[1],
            }}
            testID="scr001-artifact-error"
          >
            {getFieldError('requestedArtifactName')}
          </Text>
        )}
      </View>

      {/* Validation Summary */}
      {hasAttemptedSubmit && validationSummary.length > 0 && (
        <View
          ref={validationSummaryRef}
          style={[
            styles.errorPanel,
            {
              backgroundColor: `${theme.colors.error}10`,
              borderColor: theme.colors.error,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[4],
              marginBottom: theme.spacing[4],
            },
          ]}
          accessibilityRole="alert"
          accessibilityLabel="Validation errors"
          testID="scr001-validation-summary"
        >
          <Text
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
          >
            Please correct the following errors:
          </Text>
          {validationSummary.map((err, idx) => (
            <Text
              key={idx}
              style={{
                color: theme.colors.error,
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
                marginBottom: theme.spacing[1],
              }}
            >
              {'\u2022'} {err}
            </Text>
          ))}
        </View>
      )}

      {/* Submission Error */}
      {migrationState.error && !migrationState.error.fieldErrors && (
        <View
          style={[
            styles.errorPanel,
            {
              backgroundColor: `${theme.colors.error}10`,
              borderColor: theme.colors.error,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[4],
              marginBottom: theme.spacing[4],
            },
          ]}
          accessibilityRole="alert"
          testID="scr001-error-summary"
        >
          <Text
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Submission Failed
          </Text>
          <Text
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {migrationState.error.message}
          </Text>
          {migrationState.error.code === 'DUPLICATE_MIGRATION_SUBMISSION' && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[2],
              }}
            >
              A migration with this source has already been submitted.
            </Text>
          )}
          {(migrationState.error.code === 'UNAUTHENTICATED' ||
            migrationState.error.code === 'MIGRATION_SUBMISSION_FORBIDDEN' ||
            migrationState.error.code === 'SOURCE_PROVIDER_NOT_AUTHORISED') && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[2],
              }}
            >
              Please verify your authentication and permissions.
            </Text>
          )}
          {migrationState.error.code === 'MIGRATION_SUBMISSION_FAILED' && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[2],
              }}
            >
              This may be a temporary issue. Please try again.
            </Text>
          )}
        </View>
      )}

      {/* Success Confirmation */}
      {submittedMigration && (
        <View
          style={[
            styles.successPanel,
            {
              backgroundColor: `${theme.colors.success}10`,
              borderColor: theme.colors.success,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[4],
              marginBottom: theme.spacing[4],
            },
          ]}
          accessibilityRole="alert"
          testID="scr001-success"
        >
          <Text
            style={{
              color: theme.colors.success,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Migration Submitted Successfully
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Execution ID: {submittedMigration.executionId}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Idempotency Key: {submittedMigration.idempotencyKey}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[3],
            }}
          >
            Trace ID: {submittedMigration.traceId}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            Navigating to execution status...
          </Text>
        </View>
      )}

      {/* Action Buttons */}
      <View style={[styles.buttonRow, { marginTop: theme.spacing[3] }]}>
        <Pressable
          onPress={handleClearForm}
          accessibilityRole="button"
          accessibilityLabel="Clear form"
          testID="scr001-clear-button"
          style={[
            styles.secondaryButton,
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
              textAlign: 'center',
            }}
          >
            Clear Form
          </Text>
        </Pressable>

        <Pressable
          onPress={handleSubmit}
          disabled={!isFormValid || migrationState.submitting}
          accessibilityRole="button"
          accessibilityLabel="Start migration"
          accessibilityState={{ disabled: !isFormValid || migrationState.submitting }}
          testID="scr001-submit-button"
          style={[
            styles.primaryButton,
            {
              backgroundColor:
                !isFormValid || migrationState.submitting
                  ? `${theme.colors.primary}40`
                  : theme.colors.primary,
              borderRadius: theme.borderRadius.md,
              paddingVertical: theme.spacing[3],
              paddingHorizontal: theme.spacing[5],
              flex: 1,
            },
          ]}
        >
          {migrationState.submitting ? (
            <ActivityIndicator
              size="small"
              color={theme.colors.onPrimary}
              accessibilityLabel="Submitting migration"
            />
          ) : (
            <Text
              style={{
                color: theme.colors.onPrimary,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
                textAlign: 'center',
              }}
            >
              Start Migration
            </Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeader: {},
  infoPanel: {
    borderWidth: 1,
  },
  errorPanel: {
    borderWidth: 1,
  },
  successPanel: {
    borderWidth: 1,
  },
  emptyPanel: {},
  providerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  providerButton: {
    borderWidth: 1,
  },
  optionGridSmall: {
    flexDirection: 'column',
  },
  optionGridWide: {
    flexDirection: 'row',
  },
  credentialRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  textInputField: {
    borderWidth: 1,
  },
  readOnlyField: {
    borderWidth: 1,
  },
  uploadDropzone: {
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  uploadPressable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  primaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MigrationSubmissionContainer;
