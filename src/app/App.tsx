import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppRuntime } from './AppRuntime';
import { AppShell, ProtectedRoute } from './components/AppShell';
import { SignIn, AuthCallback } from './components/AuthScreens';
import { SubmissionScreen } from './components/SubmissionScreen';
import {
  ExecutionScreen,
  ArtifactManifestScreen,
  EvidenceManifestScreen,
} from './components/ExecutionScreens';
import { CancelScreen } from './components/CancelScreen';

export default function App(): React.ReactElement {
  return (
    <AppRuntime>
      <BrowserRouter>
        <Routes>
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route element={<AppShell />}>
            <Route
              path="/migrations/new"
              element={
                <ProtectedRoute capability="submitMigration">
                  <SubmissionScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/migrations/:executionId"
              element={
                <ProtectedRoute capability="viewExecution">
                  <ExecutionScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/migrations/:executionId/artifacts"
              element={
                <ProtectedRoute capability="viewArtifacts">
                  <ArtifactManifestScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/migrations/:executionId/evidence"
              element={
                <ProtectedRoute capability="viewEvidence">
                  <EvidenceManifestScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/migrations/:executionId/cancel"
              element={
                <ProtectedRoute capability="cancelExecution">
                  <CancelScreen />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/migrations/new" replace />} />
        </Routes>
      </BrowserRouter>
    </AppRuntime>
  );
}
