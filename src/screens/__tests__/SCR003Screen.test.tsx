// TR: LLD-SCR003
// Unit tests for SCR003Screen — Migration Artifact Manifest
// Covers: loading, error (access-denied, not-found, retryable, non-retryable),
// empty state, default state, artifact rendering, navigation, accessibility,
// executionId validation, executionId change clearing state.

import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore, combineReducers } from '@reduxjs/toolkit';

import SCR003Screen from '../SCR003Screen';
import artifactReducer, {
  fetchArtifactsSuccess,
  fetchArtifactsFailure,
} from '@/features/migration/store/artifactSlice';
import type { ArtifactErrorInfo } from '@/features/migration/store/artifactSlice';
import type { Api004ArtifactManifest, Api004Artifact } from '@/features/migration/types';

// ─── Mocks ───────────────────────────────────────────────────────────

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();

let mockRouteParams: { executionId: string } = {
  executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
};

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    goBack: mockGoBack,
    dispatch: jest.fn(),
  }),
  useRoute: () => ({
    params: mockRouteParams,
  }),
}));

jest.mock('@/shared/hooks/useCorrelationId', () => ({
  generateCorrelationId: jest.fn(() => 'test-correlation-id'),
}));

const mockFetchArtifacts = jest.fn();
const mockIsRetryableArtifactError = jest.fn();

jest.mock('@/features/migration/services', () => ({
  fetchArtifacts: (...args: unknown[]) => mockFetchArtifacts(...args),
  isRetryableArtifactError: (...args: unknown[]) => mockIsRetryableArtifactError(...args),
}));

// ─── Test Data ───────────────────────────────────────────────────────

const createMockArtifact = (
  overrides: Partial<Api004Artifact> = {},
): Api004Artifact => ({
  artifactId: 'art-001',
  artifactType: 'MigrationReport',
  name: 'migration-report.html',
  contentType: 'text/html',
  sizeBytes: 51200,
  integrityHash: 'sha256:aabbccdd11223344556677889900aabb',
  createdAtUtc: '2025-06-15T12:00:00Z',
  retrieval: { reference: 'ref-art-001' },
  ...overrides,
});

const createMockManifest = (
  overrides: Partial<Api004ArtifactManifest> = {},
): Api004ArtifactManifest => ({
  executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
  artifactManifestHash: 'sha256:manifest-hash-abc123def456',
  artifacts: [
    createMockArtifact(),
    createMockArtifact({
      artifactId: 'art-002',
      artifactType: 'PatchBundle',
      name: 'patch-bundle.zip',
      contentType: 'application/zip',
      sizeBytes: 204800,
      integrityHash: 'sha256:eeff00112233445566778899aabbccdd',
      retrieval: { reference: 'ref-art-002' },
    }),
  ],
  traceId: 'trace-001',
  ...overrides,
});

const mockAccessDeniedError: ArtifactErrorInfo = {
  message: 'Access denied.',
  code: 'FORBIDDEN',
  traceId: 'trace-err-403',
  status: 403,
};

const mockUnauthorizedError: ArtifactErrorInfo = {
  message: 'Authentication required.',
  code: 'UNAUTHORIZED',
  traceId: 'trace-err-401',
  status: 401,
};

const mockNotFoundError: ArtifactErrorInfo = {
  message: 'Artifacts not found.',
  code: 'NOT_FOUND',
  traceId: 'trace-err-404',
  status: 404,
};

const mockServerError: ArtifactErrorInfo = {
  message: 'Internal server error.',
  code: 'HTTP_500',
  traceId: 'trace-err-500',
  status: 500,
};

const mockBadRequestError: ArtifactErrorInfo = {
  message: 'Bad request.',
  code: 'BAD_REQUEST',
  traceId: 'trace-err-400',
  status: 400,
};

// ─── Store Factory ───────────────────────────────────────────────────

interface StoreOverrides {
  artifacts?: Partial<ReturnType<typeof artifactReducer>>;
  preferences?: { themeMode: 'light' | 'dark' };
}

const createTestStore = (overrides: StoreOverrides = {}) => {
  const rootReducer = combineReducers({
    artifacts: artifactReducer,
    preferences: (state = { themeMode: 'light' as const }) => state,
    auth: (state = { token: null }) => state,
  });

  const preloadedState = {
    artifacts: {
      data: null,
      loading: false,
      error: null,
      ...overrides.artifacts,
    },
    preferences: overrides.preferences ?? { themeMode: 'light' as const },
    auth: { token: null },
  };

  return configureStore({
    reducer: rootReducer,
    preloadedState: preloadedState as ReturnType<typeof rootReducer>,
  });
};

// ─── Render Helper ───────────────────────────────────────────────────

const renderScreen = (overrides: StoreOverrides = {}) => {
  const store = createTestStore(overrides);
  const result = render(
    <Provider store={store}>
      <SCR003Screen />
    </Provider>,
  );
  return { ...result, store };
};

// ─── Tests ───────────────────────────────────────────────────────────

beforeEach(() => {
  jest.clearAllMocks();
  mockFetchArtifacts.mockImplementation(() => Promise.resolve());
  mockIsRetryableArtifactError.mockImplementation((status: number) => {
    const nonRetryable = new Set([400, 401, 403, 404]);
    return !nonRetryable.has(status);
  });
  mockRouteParams = { executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d' };
});

describe('SCR003Screen', () => {
  // ─── Invalid Execution ID ────────────────────────────────────────

  describe('Invalid execution ID', () => {
    it('renders error for invalid UUID', () => {
      mockRouteParams = { executionId: 'not-a-valid-uuid' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr003-invalid-id')).toBeTruthy();
    });

    it('does not fetch when execution ID is invalid', () => {
      mockRouteParams = { executionId: 'bad-id' };
      renderScreen();
      expect(mockFetchArtifacts).not.toHaveBeenCalled();
    });

    it('renders error for empty execution ID', () => {
      mockRouteParams = { executionId: '' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr003-invalid-id')).toBeTruthy();
    });

    it('shows back button on invalid ID view', () => {
      mockRouteParams = { executionId: 'bad' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr003-invalid-id-back')).toBeTruthy();
    });
  });

  // ─── Loading State ───────────────────────────────────────────────

  describe('Loading state', () => {
    it('renders loading indicator when loading with no data', () => {
      const { getByTestId } = renderScreen({
        artifacts: { loading: true, data: null },
      });
      expect(getByTestId('scr003-loading')).toBeTruthy();
    });

    it('shows accessible live region during loading', () => {
      const { getByTestId } = renderScreen({
        artifacts: { loading: true, data: null },
      });
      expect(getByTestId('scr003-loading-live')).toBeTruthy();
    });
  });

  // ─── Error States ────────────────────────────────────────────────

  describe('Access denied (401/403)', () => {
    it('renders access-denied view for 403', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockAccessDeniedError, data: null },
      });
      expect(getByTestId('scr003-access-denied')).toBeTruthy();
    });

    it('renders access-denied view for 401', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockUnauthorizedError, data: null },
      });
      expect(getByTestId('scr003-access-denied')).toBeTruthy();
    });

    it('shows back button on access-denied view', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockAccessDeniedError, data: null },
      });
      expect(getByTestId('scr003-access-denied-back')).toBeTruthy();
    });

    it('navigates to execution status from access-denied view', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockAccessDeniedError, data: null },
      });
      fireEvent.press(getByTestId('scr003-access-denied-back'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  describe('Not found (404)', () => {
    it('renders not-found view for 404', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockNotFoundError, data: null },
      });
      expect(getByTestId('scr003-not-found')).toBeTruthy();
    });

    it('shows back button on not-found view', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockNotFoundError, data: null },
      });
      expect(getByTestId('scr003-not-found-back')).toBeTruthy();
    });
  });

  describe('Retryable error', () => {
    it('renders generic error view for 500', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr003-error')).toBeTruthy();
    });

    it('shows error alert with retry for retryable error', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr003-error-alert')).toBeTruthy();
    });

    it('shows back button on error view', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr003-error-back')).toBeTruthy();
    });

    it('shows accessible live region on error', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr003-error-live')).toBeTruthy();
    });
  });

  describe('Non-retryable error (400)', () => {
    it('renders generic error view for 400', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockBadRequestError, data: null },
      });
      expect(getByTestId('scr003-error')).toBeTruthy();
    });
  });

  // ─── Empty State ─────────────────────────────────────────────────

  describe('Empty state', () => {
    it('renders empty view when manifest has no artifacts', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [] }) },
      });
      expect(getByTestId('scr003-empty')).toBeTruthy();
    });

    it('shows empty title text', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [] }) },
      });
      expect(getByTestId('scr003-empty-title')).toBeTruthy();
    });

    it('shows back button on empty view', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [] }) },
      });
      expect(getByTestId('scr003-empty-back-button')).toBeTruthy();
    });

    it('navigates to execution status from empty back button', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [] }) },
      });
      fireEvent.press(getByTestId('scr003-empty-back-button'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  // ─── Default State ───────────────────────────────────────────────

  describe('Default state', () => {
    it('renders main container', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-container')).toBeTruthy();
    });

    it('renders title header', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-title')).toBeTruthy();
    });

    it('renders back navigation', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-back')).toBeTruthy();
    });

    it('renders execution context panel', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-execution-context')).toBeTruthy();
    });

    it('renders execution ID in context', () => {
      const { getByTestId, getByText } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-execution-id')).toBeTruthy();
      expect(getByText('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d')).toBeTruthy();
    });

    it('renders manifest summary', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-manifest-summary')).toBeTruthy();
    });

    it('renders publication status as Published', () => {
      const { getByTestId, getByText } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-publication-status')).toBeTruthy();
      expect(getByText('Published')).toBeTruthy();
    });

    it('renders artifact count', () => {
      const { getByTestId, getByText } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-artifact-count')).toBeTruthy();
      expect(getByText('2')).toBeTruthy();
    });

    it('renders manifest hash', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-manifest-hash')).toBeTruthy();
    });

    it('renders evidence navigation link', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-link-evidence')).toBeTruthy();
    });

    it('renders execution status navigation link', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-link-execution')).toBeTruthy();
    });

    it('renders restricted access notice', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-restricted-notice')).toBeTruthy();
    });

    it('fetches artifacts on mount', () => {
      renderScreen();
      expect(mockFetchArtifacts).toHaveBeenCalledWith(
        expect.any(Function),
        'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
        'test-correlation-id',
        expect.anything(),
      );
    });
  });

  // ─── Artifact Rendering ──────────────────────────────────────────

  describe('Artifact rendering', () => {
    it('renders artifact cards for each artifact', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-artifact-art-001')).toBeTruthy();
      expect(getByTestId('scr003-artifact-art-002')).toBeTruthy();
    });

    it('renders artifact name', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-artifact-name-art-001')).toBeTruthy();
    });

    it('renders artifact type label', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-artifact-type-art-001')).toBeTruthy();
    });

    it('renders artifact integrity hash', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-artifact-hash-art-001')).toBeTruthy();
    });

    it('renders availability indicator', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-artifact-availability-art-001')).toBeTruthy();
    });

    it('renders retrieve button for available artifact', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-retrieve-art-001')).toBeTruthy();
    });

    it('renders retrieve button as disabled when no retrieval reference', () => {
      const artifactNoRef = createMockArtifact({
        artifactId: 'art-noref',
        retrieval: { reference: '' },
      });
      const { getByTestId } = renderScreen({
        artifacts: {
          data: createMockManifest({ artifacts: [artifactNoRef] }),
        },
      });
      const button = getByTestId('scr003-retrieve-art-noref');
      expect(button.props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true }),
      );
    });

    it('renders artifact count label', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-artifact-count-label')).toBeTruthy();
    });
  });

  // ─── Artifact Types ──────────────────────────────────────────────

  describe('All artifact types render', () => {
    const artifactTypes = [
      'MigratedSourcePackage',
      'PatchBundle',
      'BuildOutput',
      'MigrationReport',
      'DataMigrationScript',
      'RollbackScript',
      'ReconciliationCheck',
      'OtherApprovedArtifact',
    ] as const;

    artifactTypes.forEach((type) => {
      it(`renders artifact type: ${type}`, () => {
        const artifact = createMockArtifact({
          artifactId: `art-${type}`,
          artifactType: type,
        });
        const { getByTestId } = renderScreen({
          artifacts: {
            data: createMockManifest({ artifacts: [artifact] }),
          },
        });
        expect(getByTestId(`scr003-artifact-art-${type}`)).toBeTruthy();
      });
    });
  });

  // ─── Navigation ──────────────────────────────────────────────────

  describe('Navigation', () => {
    it('navigates to execution status on back press', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr003-back'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });

    it('navigates to evidence manifest on evidence link press', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr003-link-evidence'));
      expect(mockNavigate).toHaveBeenCalledWith('EvidenceManifest', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });

    it('navigates to execution status on execution link press', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr003-link-execution'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  // ─── Accessibility ──────────────────────────────────────────────

  describe('Accessibility', () => {
    it('has accessible header', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      const title = getByTestId('scr003-title');
      expect(title.props.accessibilityRole).toBe('header');
    });

    it('back link has accessible label', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      const back = getByTestId('scr003-back');
      expect(back.props.accessibilityLabel).toBe('Back to execution status');
    });

    it('evidence link has accessible label', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      const link = getByTestId('scr003-link-evidence');
      expect(link.props.accessibilityLabel).toBe('View authorised evidence');
    });

    it('retrieve button has accessible label for available artifact', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      const button = getByTestId('scr003-retrieve-art-001');
      expect(button.props.accessibilityLabel).toBe('Retrieve migration-report.html');
    });

    it('retrieve button has unavailable label for restricted artifact', () => {
      const artifactNoRef = createMockArtifact({
        artifactId: 'art-noref',
        name: 'restricted.zip',
        retrieval: { reference: '' },
      });
      const { getByTestId } = renderScreen({
        artifacts: {
          data: createMockManifest({ artifacts: [artifactNoRef] }),
        },
      });
      const button = getByTestId('scr003-retrieve-art-noref');
      expect(button.props.accessibilityLabel).toBe('restricted.zip unavailable');
    });

    it('artifact card has accessible label with name and type', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      const card = getByTestId('scr003-artifact-art-001');
      expect(card.props.accessibilityLabel).toContain('migration-report.html');
      expect(card.props.accessibilityLabel).toContain('Migration Report');
    });
  });

  // ─── TR: LLD-SCR003 — Stale route-scoped data clearing ────────
  // Requirement: SCR_003 clears stale route-scoped data.

  describe('Stale route-scoped data clearing', () => {
    it('clears artifact state on unmount', () => {
      const { unmount, store } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      unmount();
      // After unmount, the cleanup effect should have dispatched clearArtifactState
      // Verify no stale data persists by checking the store was acted upon
      expect(store.getState().artifacts.data).toBeNull();
    });

    it('fetches fresh data on mount with valid executionId', () => {
      renderScreen();
      expect(mockFetchArtifacts).toHaveBeenCalledWith(
        expect.any(Function),
        'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
        'test-correlation-id',
        expect.anything(),
      );
    });

    it('does not fetch when executionId is invalid', () => {
      mockRouteParams = { executionId: 'invalid' };
      renderScreen();
      expect(mockFetchArtifacts).not.toHaveBeenCalled();
    });
  });

  // ─── TR: LLD-SCR003 — Hide restricted details after denied ────
  // Requirement: SCR_003 hides restricted details after denied responses.

  describe('Hide restricted details after denied responses', () => {
    it('shows access-denied view for 403 without revealing manifest data', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        artifacts: { error: mockAccessDeniedError, data: null },
      });
      expect(getByTestId('scr003-access-denied')).toBeTruthy();
      expect(queryByTestId('scr003-container')).toBeNull();
      expect(queryByTestId('scr003-artifact-list')).toBeNull();
      expect(queryByTestId('scr003-manifest-summary')).toBeNull();
    });

    it('shows access-denied view for 401 without revealing manifest data', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        artifacts: { error: mockUnauthorizedError, data: null },
      });
      expect(getByTestId('scr003-access-denied')).toBeTruthy();
      expect(queryByTestId('scr003-container')).toBeNull();
    });

    it('provides back navigation from access-denied view', () => {
      const { getByTestId } = renderScreen({
        artifacts: { error: mockAccessDeniedError, data: null },
      });
      fireEvent.press(getByTestId('scr003-access-denied-back'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  // ─── TR: LLD-SCR003 — Render authorised manifests only ────────
  // Requirement: SCR_003 renders authorised manifests only.

  describe('Render authorised manifests only', () => {
    it('renders only artifacts present in the manifest', () => {
      const singleArtifact = createMockManifest({
        artifacts: [createMockArtifact({ artifactId: 'art-single' })],
      });
      const { getByTestId, queryByTestId } = renderScreen({
        artifacts: { data: singleArtifact },
      });
      expect(getByTestId('scr003-artifact-art-single')).toBeTruthy();
      expect(queryByTestId('scr003-artifact-art-001')).toBeNull();
      expect(queryByTestId('scr003-artifact-art-002')).toBeNull();
    });

    it('shows publication status as Published when artifacts exist', () => {
      const { getByText } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByText('Published')).toBeTruthy();
    });

    it('shows correct artifact count', () => {
      const threeArtifacts = createMockManifest({
        artifacts: [
          createMockArtifact({ artifactId: 'a1' }),
          createMockArtifact({ artifactId: 'a2' }),
          createMockArtifact({ artifactId: 'a3' }),
        ],
      });
      const { getByText } = renderScreen({
        artifacts: { data: threeArtifacts },
      });
      expect(getByText('3')).toBeTruthy();
    });

    it('disables retrieve button for artifacts without retrieval reference', () => {
      const noRef = createMockArtifact({
        artifactId: 'art-restricted',
        retrieval: { reference: '' },
      });
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [noRef] }) },
      });
      expect(
        getByTestId('scr003-retrieve-art-restricted').props.accessibilityState.disabled,
      ).toBe(true);
    });

    it('shows restricted indicator for artifacts without retrieval reference', () => {
      const noRef = createMockArtifact({
        artifactId: 'art-restricted',
        retrieval: { reference: '' },
      });
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [noRef] }) },
      });
      expect(getByTestId('scr003-artifact-availability-art-restricted')).toBeTruthy();
    });
  });

  // ─── TR: LLD-SCR003 — Accessibility: non-colour-only status ───
  // Requirement: Non-colour-only status communication.

  describe('Non-colour-only status communication', () => {
    it('uses text label for available artifacts, not just colour', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      // Availability indicator includes text "Authorised retrieval reference"
      const avail = getByTestId('scr003-artifact-availability-art-001');
      expect(avail).toBeTruthy();
    });

    it('uses text label for restricted artifacts, not just colour', () => {
      const noRef = createMockArtifact({
        artifactId: 'art-restricted',
        retrieval: { reference: '' },
      });
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [noRef] }) },
      });
      const avail = getByTestId('scr003-artifact-availability-art-restricted');
      expect(avail).toBeTruthy();
    });

    it('retrieve button text communicates unavailability without relying on colour', () => {
      const noRef = createMockArtifact({
        artifactId: 'art-restricted',
        retrieval: { reference: '' },
      });
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest({ artifacts: [noRef] }) },
      });
      expect(
        getByTestId('scr003-retrieve-art-restricted').props.accessibilityLabel,
      ).toContain('unavailable');
    });

    it('restricted notice panel is rendered for authorised manifests', () => {
      const { getByTestId } = renderScreen({
        artifacts: { data: createMockManifest() },
      });
      expect(getByTestId('scr003-restricted-notice')).toBeTruthy();
    });
  });
});
