// Navigation type definitions for the Autonomous .NET 10 Migration Tool

export type RootStackParamList = {
  SignInRequired: undefined;
  AuthCallback: { callbackUrl?: string } | undefined;
  NotFound: undefined;
  MigrationSubmission: undefined;
  ExecutionStatus: { executionId: string };
  ArtifactManifest: { executionId: string };
  EvidenceManifest: { executionId: string };
  CancelMigration: { executionId: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
