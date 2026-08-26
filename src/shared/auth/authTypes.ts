export type AuthStatus = 'unknown' | 'redirecting' | 'processingCallback' | 'authenticated' | 'refreshing' | 'unauthenticated' | 'failed';

export interface AuthSession {
  accessToken: string;
  expiresAt: number;
  principalId: string;
  roles: string[];
  permissions: string[];
  scope?: AuthScope;
}

export interface AuthScope {
  tenantId: string;
  projectId: string;
}

export type Capability = 'submitMigration' | 'viewExecution' | 'viewArtifacts' | 'viewEvidence' | 'cancelExecution';

export interface WorkflowCapabilities {
  canCancel: boolean;
  canViewArtifacts: boolean;
  canViewEvidence: boolean;
}

export interface AuthProviderAdapter {
  startLogin(returnPath?: string): Promise<void>;
  processCallback(callbackUrl: string): Promise<AuthSession>;
  refreshSession(): Promise<AuthSession>;
  logout(): Promise<void>;
}
