-- v3 AUTHORITATIVE COMPLETE SNAPSHOT
-- Combines v1, v2 and v3 data-model requirements.
-- Deploy this v3 script as the complete schema definition. Do not run v1, v2 and v3 sequentially as cumulative CREATE scripts.
SET NOCOUNT ON;
SET XACT_ABORT ON;

IF NOT EXISTS (SELECT 1 FROM sys.schemas WHERE name = N'mig') EXEC(N'CREATE SCHEMA [mig] AUTHORIZATION [dbo]');
IF NOT EXISTS (SELECT 1 FROM sys.schemas WHERE name = N'audit') EXEC(N'CREATE SCHEMA [audit] AUTHORIZATION [dbo]');
GO

IF OBJECT_ID(N'mig.Finding', N'U') IS NOT NULL DROP TABLE [mig].[Finding];
IF OBJECT_ID(N'mig.ValidationResult', N'U') IS NOT NULL DROP TABLE [mig].[ValidationResult];
IF OBJECT_ID(N'mig.CodexInvocation', N'U') IS NOT NULL DROP TABLE [mig].[CodexInvocation];
IF OBJECT_ID(N'mig.Patch', N'U') IS NOT NULL DROP TABLE [mig].[Patch];
IF OBJECT_ID(N'mig.CodexTransmissionManifestEntry', N'U') IS NOT NULL DROP TABLE [mig].[CodexTransmissionManifestEntry];
IF OBJECT_ID(N'mig.CodexSubmissionManifestFile', N'U') IS NOT NULL DROP TABLE [mig].[CodexSubmissionManifestFile];
IF OBJECT_ID(N'mig.CodexSubmissionFileManifest', N'U') IS NOT NULL DROP TABLE [mig].[CodexSubmissionFileManifest];
IF OBJECT_ID(N'mig.CodexCliTransmittedFile', N'U') IS NOT NULL DROP TABLE [mig].[CodexCliTransmittedFile];
IF OBJECT_ID(N'mig.WorkspaceCheckpoint', N'U') IS NOT NULL DROP TABLE [mig].[WorkspaceCheckpoint];
IF OBJECT_ID(N'mig.TestEvidenceRecord', N'U') IS NOT NULL DROP TABLE [mig].[TestEvidenceRecord];
IF OBJECT_ID(N'mig.TestEvidence', N'U') IS NOT NULL DROP TABLE [mig].[TestEvidence];
IF OBJECT_ID(N'mig.TestDependencyProvisioning', N'U') IS NOT NULL DROP TABLE [mig].[TestDependencyProvisioning];
IF OBJECT_ID(N'mig.SourceAcquisition', N'U') IS NOT NULL DROP TABLE [mig].[SourceAcquisition];
IF OBJECT_ID(N'mig.ProtectedStorageRecord', N'U') IS NOT NULL DROP TABLE [mig].[ProtectedStorageRecord];
IF OBJECT_ID(N'mig.ProtectedStorageObject', N'U') IS NOT NULL DROP TABLE [mig].[ProtectedStorageObject];
IF OBJECT_ID(N'mig.MigrationPlan', N'U') IS NOT NULL DROP TABLE [mig].[MigrationPlan];
IF OBJECT_ID(N'mig.MigrationArtifact', N'U') IS NOT NULL DROP TABLE [mig].[MigrationArtifact];
IF OBJECT_ID(N'mig.IdempotencyRegistration', N'U') IS NOT NULL DROP TABLE [mig].[IdempotencyRegistration];
IF OBJECT_ID(N'mig.ExternalToolingInvocation', N'U') IS NOT NULL DROP TABLE [mig].[ExternalToolingInvocation];
IF OBJECT_ID(N'mig.ExecutionWorkspace', N'U') IS NOT NULL DROP TABLE [mig].[ExecutionWorkspace];
IF OBJECT_ID(N'mig.ExecutionStorageObject', N'U') IS NOT NULL DROP TABLE [mig].[ExecutionStorageObject];
IF OBJECT_ID(N'mig.ExecutionStateTransition', N'U') IS NOT NULL DROP TABLE [mig].[ExecutionStateTransition];
IF OBJECT_ID(N'mig.ExecutionCancellationRequest', N'U') IS NOT NULL DROP TABLE [mig].[ExecutionCancellationRequest];
IF OBJECT_ID(N'mig.EvidenceRecord', N'U') IS NOT NULL DROP TABLE [mig].[EvidenceRecord];
IF OBJECT_ID(N'mig.EvidenceManifest', N'U') IS NOT NULL DROP TABLE [mig].[EvidenceManifest];
IF OBJECT_ID(N'mig.CodexCliInvocation', N'U') IS NOT NULL DROP TABLE [mig].[CodexCliInvocation];
IF OBJECT_ID(N'audit.AuditEvent', N'U') IS NOT NULL DROP TABLE [audit].[AuditEvent];
IF OBJECT_ID(N'mig.Artifact', N'U') IS NOT NULL DROP TABLE [mig].[Artifact];
IF OBJECT_ID(N'mig.MigrationExecution', N'U') IS NOT NULL DROP TABLE [mig].[MigrationExecution];
IF OBJECT_ID(N'mig.SourceProvider', N'U') IS NOT NULL DROP TABLE [mig].[SourceProvider];
IF OBJECT_ID(N'mig.PackageFeedConfiguration', N'U') IS NOT NULL DROP TABLE [mig].[PackageFeedConfiguration];
IF OBJECT_ID(N'mig.OpenAiCodexProviderConfiguration', N'U') IS NOT NULL DROP TABLE [mig].[OpenAiCodexProviderConfiguration];
IF OBJECT_ID(N'mig.ExecutionProfile', N'U') IS NOT NULL DROP TABLE [mig].[ExecutionProfile];
IF OBJECT_ID(N'mig.CodexCliCancellationExitCodeMap', N'U') IS NOT NULL DROP TABLE [mig].[CodexCliCancellationExitCodeMap];
GO

CREATE TABLE [mig].[CodexCliCancellationExitCodeMap] (
    [ExecutionProfileId] uniqueidentifier NOT NULL,
    [ExecutionProfileVersion] nvarchar(100) NOT NULL,
    [CodexCliVersion] nvarchar(100) NOT NULL,
    [ExitCode] int NOT NULL,
    [CancellationGracePeriodSeconds] int NOT NULL,
    [ForceTerminationPolicy] nvarchar(50) NOT NULL,
    CONSTRAINT [PK_CodexCliCancellationExitCodeMap] PRIMARY KEY ([ExecutionProfileId], [ExecutionProfileVersion], [ExitCode])
);

CREATE UNIQUE INDEX [UX_CodexCliCancellationExitCodeMap_Profile_ExitCode] ON [mig].[CodexCliCancellationExitCodeMap] ([ExecutionProfileId], [ExecutionProfileVersion], [ExitCode]);

CREATE TABLE [mig].[ExecutionProfile] (
    [ProfileId] uniqueidentifier NOT NULL,
    [ProfileVersion] nvarchar(50) NOT NULL,
    [ProfileName] nvarchar(200) NOT NULL,
    [Status] nvarchar(30) NOT NULL DEFAULT ('Draft'),
    [SupportedProjectTypesJson] nvarchar(max) NOT NULL,
    [AllowedRiskLevelsJson] nvarchar(max) NOT NULL,
    [PackagePolicyJson] nvarchar(max) NOT NULL,
    [BuildCommandsJson] nvarchar(max) NOT NULL,
    [TestCommandsJson] nvarchar(max) NOT NULL,
    [ValidationRequirementsJson] nvarchar(max) NOT NULL,
    [RetryLimitsJson] nvarchar(max) NOT NULL,
    [TimeoutsJson] nvarchar(max) NOT NULL,
    [TokenLimitsJson] nvarchar(max) NOT NULL,
    [CostLimitsJson] nvarchar(max) NOT NULL,
    [ConcurrencyJson] nvarchar(max) NOT NULL,
    [CancellationPolicyJson] nvarchar(max) NOT NULL,
    [CompletionCriteriaJson] nvarchar(max) NOT NULL,
    [CodexCliVersion] nvarchar(100) NOT NULL,
    [CodexCliBinaryHash] char(64) NOT NULL,
    [IntegrityHash] char(64) NOT NULL,
    [EffectiveFromUtc] datetime2(7) NOT NULL,
    [RetiredAtUtc] datetime2(7) NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [CreatedBy] nvarchar(200) NOT NULL,
    CONSTRAINT [PK_ExecutionProfile] PRIMARY KEY ([ProfileId]),
    CONSTRAINT [UQ_ExecutionProfile_ProfileVersion] UNIQUE ([ProfileName], [ProfileVersion]),
    CONSTRAINT [UQ_ExecutionProfile_IntegrityHash] UNIQUE ([IntegrityHash]),
    CONSTRAINT [CK_ExecutionProfile_Status] CHECK (Status IN ('Draft','Approved','Retired')),
    CONSTRAINT [CK_ExecutionProfile_Json] CHECK (ISJSON(SupportedProjectTypesJson)=1 AND ISJSON(AllowedRiskLevelsJson)=1 AND ISJSON(PackagePolicyJson)=1 AND ISJSON(BuildCommandsJson)=1 AND ISJSON(TestCommandsJson)=1 AND ISJSON(ValidationRequirementsJson)=1 AND ISJSON(RetryLimitsJson)=1 AND ISJSON(TimeoutsJson)=1 AND ISJSON(TokenLimitsJson)=1 AND ISJSON(CostLimitsJson)=1 AND ISJSON(ConcurrencyJson)=1 AND ISJSON(CancellationPolicyJson)=1 AND ISJSON(CompletionCriteriaJson)=1)
);

CREATE INDEX [IX_ExecutionProfile_Status_EffectiveFrom] ON [mig].[ExecutionProfile] ([Status], [EffectiveFromUtc]);

CREATE TABLE [mig].[OpenAiCodexProviderConfiguration] (
    [OpenAiCodexProviderConfigurationId] uniqueidentifier NOT NULL,
    [Endpoint] nvarchar(2048) NOT NULL,
    [PrimaryModel] nvarchar(300) NOT NULL,
    [FallbackModel] nvarchar(300) NULL,
    [AuthenticationSecretReference] nvarchar(500) NOT NULL,
    [EgressRouteReference] nvarchar(500) NOT NULL,
    [ResidencyPolicyReference] nvarchar(500) NOT NULL,
    [RetentionPolicyReference] nvarchar(500) NOT NULL,
    [TrainingUsePolicyReference] nvarchar(500) NOT NULL,
    [CodexCliVersion] nvarchar(100) NOT NULL,
    [CodexCliBinaryHash] nvarchar(128) NOT NULL,
    [ApprovalReference] nvarchar(500) NOT NULL,
    CONSTRAINT [PK_OpenAiCodexProviderConfiguration] PRIMARY KEY ([OpenAiCodexProviderConfigurationId])
);

CREATE TABLE [mig].[PackageFeedConfiguration] (
    [PackageFeedConfigurationId] uniqueidentifier NOT NULL,
    [ExecutionProfileId] nvarchar(200) NOT NULL,
    [ExecutionProfileVersion] nvarchar(100) NOT NULL,
    [FeedName] nvarchar(200) NOT NULL,
    [ProviderName] nvarchar(300) NOT NULL,
    [Endpoint] nvarchar(2048) NOT NULL,
    [Protocol] nvarchar(100) NOT NULL,
    [AuthenticationSecretReference] nvarchar(500) NULL,
    [PackagePolicyJson] nvarchar(max) NOT NULL,
    [IsEnabled] bit NOT NULL DEFAULT (1),
    CONSTRAINT [PK_PackageFeedConfiguration] PRIMARY KEY ([PackageFeedConfigurationId]),
    CONSTRAINT [UQ_PackageFeedConfiguration_Profile_Feed] UNIQUE ([ExecutionProfileId], [ExecutionProfileVersion], [FeedName])
);

CREATE TABLE [mig].[SourceProvider] (
    [SourceProviderId] uniqueidentifier NOT NULL,
    [ProviderCode] nvarchar(50) NOT NULL,
    [ProviderName] nvarchar(200) NOT NULL,
    [ProviderType] nvarchar(50) NOT NULL,
    [IsEnabled] bit NOT NULL DEFAULT (0),
    [ConfigurationJson] nvarchar(max) NOT NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [UpdatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_SourceProvider] PRIMARY KEY ([SourceProviderId]),
    CONSTRAINT [UQ_SourceProvider_ProviderCode] UNIQUE ([ProviderCode]),
    CONSTRAINT [CK_SourceProvider_Type] CHECK (ProviderType IN ('localUpload','github','gitBundle','registeredProvider')),
    CONSTRAINT [CK_SourceProvider_ConfigurationJson] CHECK (ISJSON(ConfigurationJson)=1)
);

CREATE INDEX [IX_SourceProvider_IsEnabled] ON [mig].[SourceProvider] ([IsEnabled]);

CREATE TABLE [mig].[MigrationExecution] (
    [ExecutionId] uniqueidentifier NOT NULL,
    [ProfileId] uniqueidentifier NOT NULL,
    [RequesterPrincipalId] nvarchar(300) NOT NULL,
    [RequestedArtifactName] nvarchar(260) NULL,
    [RepositoryFingerprint] char(64) NULL,
    [InputCommit] nvarchar(200) NULL,
    [State] nvarchar(40) NOT NULL DEFAULT ('Submitted'),
    [StateVersion] int NOT NULL DEFAULT (1),
    [RetryOfExecutionId] uniqueidentifier NULL,
    [CorrelationId] nvarchar(128) NOT NULL,
    [TerminalReasonCode] nvarchar(100) NULL,
    [TerminalReasonSummary] nvarchar(2000) NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [UpdatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [TerminalAtUtc] datetime2(7) NULL,
    [RowVersion] rowversion NOT NULL,
    [CancellationRequestedAtUtc] datetime2(7) NULL,
    [CancellationRequestedByPrincipalId] nvarchar(300) NULL,
    [CancellationReason] nvarchar(2000) NULL,
    [OpenAiCodexProviderConfigurationId] uniqueidentifier NULL,
    CONSTRAINT [PK_MigrationExecution] PRIMARY KEY ([ExecutionId]),
    CONSTRAINT [UQ_MigrationExecution_CorrelationId] UNIQUE ([CorrelationId]),
    CONSTRAINT [CK_MigrationExecution_State] CHECK (State IN ('Submitted','Ingesting','BaselineCapturing','Analysing','Planning','Transforming','Building','Remediating','Testing','Validating','Completed','CompletedWithWarnings','Failed','Cancelled','TimedOut')),
    CONSTRAINT [CK_MigrationExecution_StateVersion] CHECK (StateVersion > 0),
    CONSTRAINT [CK_MigrationExecution_CancellationRequestCompleteness] CHECK ((CancellationRequestedAtUtc IS NULL AND CancellationRequestedByPrincipalId IS NULL AND CancellationReason IS NULL) OR (CancellationRequestedAtUtc IS NOT NULL AND CancellationRequestedByPrincipalId IS NOT NULL AND NULLIF(LTRIM(RTRIM(CancellationReason)), '') IS NOT NULL)),
    CONSTRAINT [FK_MigrationExecution_Profile] FOREIGN KEY ([ProfileId]) REFERENCES [mig].[ExecutionProfile] ([ProfileId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_MigrationExecution_RetryOf] FOREIGN KEY ([RetryOfExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_MigrationExecution_OpenAiCodexProviderConfiguration] FOREIGN KEY ([OpenAiCodexProviderConfigurationId]) REFERENCES [mig].[OpenAiCodexProviderConfiguration] ([OpenAiCodexProviderConfigurationId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_MigrationExecution_State_UpdatedAt] ON [mig].[MigrationExecution] ([State], [UpdatedAtUtc]);
CREATE INDEX [IX_MigrationExecution_Profile_CreatedAt] ON [mig].[MigrationExecution] ([ProfileId], [CreatedAtUtc]);
CREATE INDEX [IX_MigrationExecution_Requester_CreatedAt] ON [mig].[MigrationExecution] ([RequesterPrincipalId], [CreatedAtUtc]);
CREATE INDEX [IX_MigrationExecution_OpenAiCodexProviderConfigurationId] ON [mig].[MigrationExecution] ([OpenAiCodexProviderConfigurationId]);
CREATE INDEX [IX_MigrationExecution_CorrelationId] ON [mig].[MigrationExecution] ([CorrelationId]);

CREATE TABLE [mig].[Artifact] (
    [ArtifactId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [ArtifactType] nvarchar(50) NOT NULL,
    [ArtifactName] nvarchar(500) NOT NULL,
    [StorageReference] nvarchar(2048) NOT NULL,
    [ContentHash] char(64) NOT NULL,
    [ContentLengthBytes] bigint NOT NULL,
    [Classification] nvarchar(50) NOT NULL,
    [IsImmutable] bit NOT NULL DEFAULT (1),
    [PublishedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_Artifact] PRIMARY KEY ([ArtifactId]),
    CONSTRAINT [UQ_Artifact_ExecutionTypeName] UNIQUE ([ExecutionId], [ArtifactType], [ArtifactName]),
    CONSTRAINT [UQ_Artifact_StorageReference] UNIQUE ([StorageReference]),
    CONSTRAINT [CK_Artifact_Type] CHECK (ArtifactType IN ('MigratedSource','PatchDiff','BuildOutput','MigrationScript','TransformationScript','RollbackScript','ReconciliationCheck','DatabaseValidationArtifact','Report','Manifest')),
    CONSTRAINT [CK_Artifact_ContentLength] CHECK (ContentLengthBytes >= 0),
    CONSTRAINT [FK_Artifact_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_Artifact_Execution_Type] ON [mig].[Artifact] ([ExecutionId], [ArtifactType]);

CREATE TABLE [audit].[AuditEvent] (
    [AuditEventId] bigint IDENTITY(1,1) NOT NULL,
    [ExecutionId] uniqueidentifier NULL,
    [CorrelationId] nvarchar(128) NOT NULL,
    [EventType] nvarchar(100) NOT NULL,
    [EventCategory] nvarchar(50) NOT NULL,
    [ActorType] nvarchar(30) NOT NULL,
    [ActorId] nvarchar(300) NOT NULL,
    [Source] nvarchar(300) NOT NULL,
    [Outcome] nvarchar(30) NOT NULL,
    [CorrelationReference] nvarchar(200) NULL,
    [BeforeValueJson] nvarchar(max) NULL,
    [AfterValueJson] nvarchar(max) NULL,
    [EventDataJson] nvarchar(max) NOT NULL,
    [OccurredAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [RecordHash] char(64) NOT NULL,
    [PreviousRecordHash] char(64) NULL,
    CONSTRAINT [PK_AuditEvent] PRIMARY KEY ([AuditEventId]),
    CONSTRAINT [UQ_AuditEvent_RecordHash] UNIQUE ([RecordHash]),
    CONSTRAINT [CK_AuditEvent_ActorType] CHECK (ActorType IN ('User','Service','System','Operator')),
    CONSTRAINT [CK_AuditEvent_Outcome] CHECK (Outcome IN ('Succeeded','Failed','Denied','Accepted','Rejected','Warning')),
    CONSTRAINT [CK_AuditEvent_Json] CHECK (ISJSON(EventDataJson)=1 AND (BeforeValueJson IS NULL OR ISJSON(BeforeValueJson)=1) AND (AfterValueJson IS NULL OR ISJSON(AfterValueJson)=1)),
    CONSTRAINT [FK_AuditEvent_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_AuditEvent_Execution_OccurredAt] ON [audit].[AuditEvent] ([ExecutionId], [OccurredAtUtc]);
CREATE INDEX [IX_AuditEvent_Correlation_OccurredAt] ON [audit].[AuditEvent] ([CorrelationId], [OccurredAtUtc]);
CREATE INDEX [IX_AuditEvent_EventType_OccurredAt] ON [audit].[AuditEvent] ([EventType], [OccurredAtUtc]);

CREATE TABLE [mig].[CodexCliInvocation] (
    [CodexCliInvocationId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [InvocationSequence] int NOT NULL,
    [AttemptNumber] int NOT NULL DEFAULT (0),
    [InvocationType] nvarchar(50) NULL,
    [InvocationStatus] nvarchar(30) NOT NULL,
    [CorrelationId] nvarchar(128) NULL,
    [CliVersion] nvarchar(100) NOT NULL,
    [CliBinaryHash] nvarchar(128) NOT NULL,
    [ProviderName] nvarchar(100) NOT NULL,
    [EndpointReference] nvarchar(500) NOT NULL,
    [ModelIdentifier] nvarchar(200) NOT NULL,
    [FallbackModelIdentifier] nvarchar(200) NULL,
    [IsFallbackModel] bit NOT NULL DEFAULT (0),
    [AuthenticationSecretReference] nvarchar(500) NULL,
    [PromptIdentifier] nvarchar(200) NOT NULL,
    [PromptVersion] nvarchar(100) NOT NULL,
    [PromptHash] nvarchar(128) NOT NULL,
    [ContextManifestHash] nvarchar(128) NOT NULL,
    [SubmissionApprovalReference] nvarchar(500) NULL,
    [SubmissionDisposition] nvarchar(30) NULL,
    [RedactionStatus] nvarchar(30) NULL,
    [StructuredResponseSchemaVersion] nvarchar(100) NULL,
    [ResponseHash] nvarchar(128) NULL,
    [StructuredOutputValidated] bit NULL,
    [PolicyValidationPassed] bit NULL,
    [ExitCode] int NULL,
    [FailureCategory] nvarchar(100) NULL,
    [FailureReason] nvarchar(2000) NULL,
    [StartedAtUtc] datetime2(7) NOT NULL,
    [CompletedAtUtc] datetime2(7) NULL,
    [CancellationSignalSentAtUtc] datetime2(7) NULL,
    [ForceTerminatedAtUtc] datetime2(7) NULL,
    [EvidenceManifestReference] nvarchar(1000) NULL,
    [RetryOfCodexCliInvocationId] uniqueidentifier NULL,
    CONSTRAINT [PK_CodexCliInvocation] PRIMARY KEY ([CodexCliInvocationId]),
    CONSTRAINT [CK_CodexCliInvocation_SubmissionDisposition] CHECK (SubmissionDisposition IS NULL OR SubmissionDisposition IN ('Approved','Rejected','Redacted')),
    CONSTRAINT [CK_CodexCliInvocation_Status] CHECK (InvocationStatus IN ('Pending','Running','Succeeded','Completed','Failed','Cancelled','TimedOut','Rejected')),
    CONSTRAINT [FK_CodexCliInvocation_MigrationExecution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_CodexCliInvocation_RetryOf] FOREIGN KEY ([RetryOfCodexCliInvocationId]) REFERENCES [mig].[CodexCliInvocation] ([CodexCliInvocationId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE UNIQUE INDEX [UX_CodexCliInvocation_Execution_Sequence] ON [mig].[CodexCliInvocation] ([ExecutionId], [InvocationSequence]);
CREATE UNIQUE INDEX [UX_CodexCliInvocation_Execution_Sequence_Attempt] ON [mig].[CodexCliInvocation] ([ExecutionId], [InvocationSequence], [AttemptNumber]);

CREATE TABLE [mig].[EvidenceManifest] (
    [EvidenceManifestId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [ManifestVersion] int NOT NULL DEFAULT (1),
    [EvidenceType] nvarchar(50) NOT NULL,
    [StorageReference] nvarchar(2048) NOT NULL,
    [ManifestHash] char(64) NOT NULL,
    [ManifestJson] nvarchar(max) NOT NULL,
    [PublicationStatus] nvarchar(30) NOT NULL DEFAULT ('Pending'),
    [PublishedAtUtc] datetime2(7) NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_EvidenceManifest] PRIMARY KEY ([EvidenceManifestId]),
    CONSTRAINT [UQ_EvidenceManifest_ExecutionTypeVersion] UNIQUE ([ExecutionId], [EvidenceType], [ManifestVersion]),
    CONSTRAINT [UQ_EvidenceManifest_Hash] UNIQUE ([ManifestHash]),
    CONSTRAINT [CK_EvidenceManifest_Type] CHECK (EvidenceType IN ('Execution','SourceAcquisition','Baseline','Patch','Validation','Terminal','Reproducibility','Cleanup','Publication')),
    CONSTRAINT [CK_EvidenceManifest_Status] CHECK (PublicationStatus IN ('Pending','Published','Failed')),
    CONSTRAINT [CK_EvidenceManifest_Json] CHECK (ISJSON(ManifestJson)=1),
    CONSTRAINT [FK_EvidenceManifest_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_EvidenceManifest_Execution_Status] ON [mig].[EvidenceManifest] ([ExecutionId], [PublicationStatus]);

CREATE TABLE [mig].[EvidenceRecord] (
    [EvidenceRecordId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [EvidenceType] nvarchar(100) NOT NULL,
    [StorageObjectReference] nvarchar(2000) NOT NULL,
    [ContentHash] nvarchar(128) NOT NULL,
    [PreviousRecordHash] nvarchar(128) NULL,
    [RecordHash] nvarchar(128) NOT NULL,
    [RecordedAtUtc] datetime2(7) NOT NULL,
    [RecordedByPrincipalId] nvarchar(300) NULL,
    [RetentionUntilUtc] datetime2(7) NULL,
    [LegalHoldAppliedAtUtc] datetime2(7) NULL,
    [LegalHoldAppliedByPrincipalId] nvarchar(300) NULL,
    [LegalHoldReference] nvarchar(300) NULL,
    CONSTRAINT [PK_EvidenceRecord] PRIMARY KEY ([EvidenceRecordId]),
    CONSTRAINT [FK_EvidenceRecord_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE UNIQUE INDEX [UX_EvidenceRecord_Execution_RecordedAt_Record] ON [mig].[EvidenceRecord] ([ExecutionId], [RecordedAtUtc], [EvidenceRecordId]);

CREATE TABLE [mig].[ExecutionCancellationRequest] (
    [CancellationRequestId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [RequestedByPrincipalId] nvarchar(300) NOT NULL,
    [Reason] nvarchar(2000) NOT NULL,
    [RequestStatus] nvarchar(30) NOT NULL DEFAULT ('Requested'),
    [RequestedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [ProcessingStartedAtUtc] datetime2(7) NULL,
    [CompletedAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_ExecutionCancellationRequest] PRIMARY KEY ([CancellationRequestId]),
    CONSTRAINT [UQ_ExecutionCancellationRequest_Execution] UNIQUE ([ExecutionId]),
    CONSTRAINT [CK_ExecutionCancellationRequest_Status] CHECK (RequestStatus IN ('Requested','Processing','Completed','Rejected','Failed')),
    CONSTRAINT [FK_ExecutionCancellationRequest_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_ExecutionCancellationRequest_Status_RequestedAt] ON [mig].[ExecutionCancellationRequest] ([RequestStatus], [RequestedAtUtc]);

CREATE TABLE [mig].[ExecutionStateTransition] (
    [StateTransitionId] bigint IDENTITY(1,1) NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [FromState] nvarchar(40) NULL,
    [ToState] nvarchar(40) NOT NULL,
    [StateVersion] int NOT NULL,
    [TriggerType] nvarchar(100) NOT NULL,
    [ActorType] nvarchar(30) NOT NULL,
    [ActorId] nvarchar(300) NOT NULL,
    [CorrelationId] nvarchar(128) NOT NULL,
    [InputManifestHash] char(64) NULL,
    [OutputManifestHash] char(64) NULL,
    [CheckpointId] uniqueidentifier NULL,
    [ReasonCode] nvarchar(100) NULL,
    [OccurredAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_ExecutionStateTransition] PRIMARY KEY ([StateTransitionId]),
    CONSTRAINT [UQ_ExecutionStateTransition_ExecutionVersion] UNIQUE ([ExecutionId], [StateVersion]),
    CONSTRAINT [CK_ExecutionStateTransition_ActorType] CHECK (ActorType IN ('User','Service','System','Operator')),
    CONSTRAINT [FK_ExecutionStateTransition_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_ExecutionStateTransition_Execution_OccurredAt] ON [mig].[ExecutionStateTransition] ([ExecutionId], [OccurredAtUtc]);
CREATE INDEX [IX_ExecutionStateTransition_Correlation] ON [mig].[ExecutionStateTransition] ([CorrelationId]);

CREATE TABLE [mig].[ExecutionStorageObject] (
    [StorageObjectId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [ObjectCategory] nvarchar(30) NOT NULL,
    [StorageReference] nvarchar(2048) NOT NULL,
    [ContentHash] nvarchar(128) NOT NULL,
    [IsImmutable] bit NOT NULL,
    [LifecycleStatus] nvarchar(30) NOT NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL,
    [CleanedUpAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_ExecutionStorageObject] PRIMARY KEY ([StorageObjectId]),
    CONSTRAINT [CK_ExecutionStorageObject_Category] CHECK (ObjectCategory IN ('Artifact','Evidence','Workspace')),
    CONSTRAINT [FK_ExecutionStorageObject_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_ExecutionStorageObject_Execution_Category] ON [mig].[ExecutionStorageObject] ([ExecutionId], [ObjectCategory]);

CREATE TABLE [mig].[ExecutionWorkspace] (
    [WorkspaceId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [StorageReference] nvarchar(2000) NOT NULL,
    [WorkspaceStatus] nvarchar(30) NOT NULL,
    [LastCheckpointReference] nvarchar(2000) NULL,
    [ProvisionedAtUtc] datetime2(7) NOT NULL,
    [CleanupCompletedAtUtc] datetime2(7) NULL,
    [CleanupFailureReason] nvarchar(2000) NULL,
    CONSTRAINT [PK_ExecutionWorkspace] PRIMARY KEY ([WorkspaceId]),
    CONSTRAINT [FK_ExecutionWorkspace_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE UNIQUE INDEX [UX_ExecutionWorkspace_Execution] ON [mig].[ExecutionWorkspace] ([ExecutionId]);

CREATE TABLE [mig].[ExternalToolingInvocation] (
    [ExternalToolingInvocationId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [InvocationSequence] int NOT NULL,
    [ServiceCapability] nvarchar(30) NOT NULL,
    [InvocationStatus] nvarchar(30) NOT NULL,
    [ProviderName] nvarchar(300) NULL,
    [EndpointReference] nvarchar(2048) NULL,
    [Protocol] nvarchar(100) NULL,
    [AuthenticationSecretReference] nvarchar(500) NULL,
    [ToolName] nvarchar(300) NULL,
    [ToolVersion] nvarchar(100) NULL,
    [RequestManifestReference] nvarchar(2000) NULL,
    [ResultManifestReference] nvarchar(2000) NULL,
    [EvidenceManifestReference] nvarchar(2000) NULL,
    [FailureCategory] nvarchar(100) NULL,
    [FailureReason] nvarchar(2000) NULL,
    [StartedAtUtc] datetime2(7) NOT NULL,
    [CompletedAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_ExternalToolingInvocation] PRIMARY KEY ([ExternalToolingInvocationId]),
    CONSTRAINT [CK_ExternalToolingInvocation_ServiceCapability] CHECK (ServiceCapability IN ('Restore','Build','Package','Scan','Test')),
    CONSTRAINT [CK_ExternalToolingInvocation_Status] CHECK (InvocationStatus IN ('Pending','Running','Succeeded','Failed','Cancelled','TimedOut')),
    CONSTRAINT [FK_ExternalToolingInvocation_MigrationExecution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE UNIQUE INDEX [UX_ExternalToolingInvocation_Execution_Sequence] ON [mig].[ExternalToolingInvocation] ([ExecutionId], [InvocationSequence]);
CREATE INDEX [IX_ExternalToolingInvocation_Execution_Capability_Status] ON [mig].[ExternalToolingInvocation] ([ExecutionId], [ServiceCapability], [InvocationStatus]);

CREATE TABLE [mig].[IdempotencyRegistration] (
    [IdempotencyRegistrationId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [RequesterPrincipalId] nvarchar(300) NOT NULL,
    [IdempotencyKey] nvarchar(255) NOT NULL,
    [RequestFingerprint] char(64) NOT NULL,
    [SourceFingerprint] char(64) NULL,
    [ProfileId] uniqueidentifier NOT NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [ExpiresAtUtc] datetime2(7) NOT NULL,
    CONSTRAINT [PK_IdempotencyRegistration] PRIMARY KEY ([IdempotencyRegistrationId]),
    CONSTRAINT [UQ_IdempotencyRegistration_RequesterKey] UNIQUE ([RequesterPrincipalId], [IdempotencyKey]),
    CONSTRAINT [CK_IdempotencyRegistration_Expiry] CHECK (ExpiresAtUtc > CreatedAtUtc),
    CONSTRAINT [FK_IdempotencyRegistration_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_IdempotencyRegistration_Profile] FOREIGN KEY ([ProfileId]) REFERENCES [mig].[ExecutionProfile] ([ProfileId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_IdempotencyRegistration_ExpiresAt] ON [mig].[IdempotencyRegistration] ([ExpiresAtUtc]);
CREATE INDEX [IX_IdempotencyRegistration_Execution] ON [mig].[IdempotencyRegistration] ([ExecutionId]);

CREATE TABLE [mig].[MigrationArtifact] (
    [ArtifactId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [ArtifactType] nvarchar(50) NOT NULL,
    [ArtifactName] nvarchar(1024) NOT NULL,
    [StorageUri] nvarchar(2048) NOT NULL,
    [IntegrityAlgorithm] nvarchar(50) NOT NULL,
    [IntegrityHash] nvarchar(256) NOT NULL,
    [ManifestHash] nvarchar(256) NOT NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_MigrationArtifact] PRIMARY KEY ([ArtifactId]),
    CONSTRAINT [UQ_MigrationArtifact_Execution_Manifest_Name] UNIQUE ([ExecutionId], [ManifestHash], [ArtifactName]),
    CONSTRAINT [CK_MigrationArtifact_Type] CHECK (ArtifactType IN ('MigratedSourcePackage','BuildOutput','PackageManifest','ReproducibilityMetadata','Patch','Binary','Script','Report')),
    CONSTRAINT [FK_MigrationArtifact_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_MigrationArtifact_Execution_Type_CreatedAt] ON [mig].[MigrationArtifact] ([ExecutionId], [ArtifactType], [CreatedAtUtc]);

CREATE TABLE [mig].[MigrationPlan] (
    [PlanId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [PlanVersion] int NOT NULL DEFAULT (1),
    [SourceProjectType] nvarchar(100) NOT NULL,
    [TargetProjectType] nvarchar(100) NOT NULL,
    [SourceFramework] nvarchar(100) NOT NULL,
    [TargetFramework] nvarchar(100) NOT NULL,
    [SupportClassification] nvarchar(50) NOT NULL,
    [RiskLevel] nvarchar(20) NOT NULL,
    [DependencyTreatmentJson] nvarchar(max) NOT NULL,
    [SelectedRecipesJson] nvarchar(max) NOT NULL,
    [PlannedChangesJson] nvarchar(max) NOT NULL,
    [DependencyOrderJson] nvarchar(max) NOT NULL,
    [RequiredBaselineJson] nvarchar(max) NOT NULL,
    [ValidationPlanJson] nvarchar(max) NOT NULL,
    [ExpectedOutputJson] nvarchar(max) NOT NULL,
    [UnsupportedFindingsJson] nvarchar(max) NOT NULL,
    [ControlledFailureCriteriaJson] nvarchar(max) NOT NULL,
    [PlanHash] char(64) NOT NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_MigrationPlan] PRIMARY KEY ([PlanId]),
    CONSTRAINT [UQ_MigrationPlan_ExecutionVersion] UNIQUE ([ExecutionId], [PlanVersion]),
    CONSTRAINT [UQ_MigrationPlan_PlanHash] UNIQUE ([PlanHash]),
    CONSTRAINT [CK_MigrationPlan_Classification] CHECK (SupportClassification IN ('FullyAutonomous','AutonomousWithApprovedRecipe','AssessmentOnly','Unsupported')),
    CONSTRAINT [CK_MigrationPlan_RiskLevel] CHECK (RiskLevel IN ('Low','Medium','High','Restricted')),
    CONSTRAINT [CK_MigrationPlan_Json] CHECK (ISJSON(DependencyTreatmentJson)=1 AND ISJSON(SelectedRecipesJson)=1 AND ISJSON(PlannedChangesJson)=1 AND ISJSON(DependencyOrderJson)=1 AND ISJSON(RequiredBaselineJson)=1 AND ISJSON(ValidationPlanJson)=1 AND ISJSON(ExpectedOutputJson)=1 AND ISJSON(UnsupportedFindingsJson)=1 AND ISJSON(ControlledFailureCriteriaJson)=1),
    CONSTRAINT [FK_MigrationPlan_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_MigrationPlan_Execution_CreatedAt] ON [mig].[MigrationPlan] ([ExecutionId], [CreatedAtUtc]);

CREATE TABLE [mig].[ProtectedStorageObject] (
    [ProtectedStorageObjectId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [ObjectType] nvarchar(40) NOT NULL,
    [StorageReference] nvarchar(2048) NOT NULL,
    [IntegrityHash] nvarchar(256) NOT NULL,
    [IsImmutable] bit NOT NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL,
    [ExpiresAtUtc] datetime2(7) NULL,
    [CleanupCompletedAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_ProtectedStorageObject] PRIMARY KEY ([ProtectedStorageObjectId]),
    CONSTRAINT [CK_ProtectedStorageObject_Type] CHECK (ObjectType IN ('Artifact','Evidence','AuditTrace','Checkpoint','SourceManifest','Workspace')),
    CONSTRAINT [FK_ProtectedStorageObject_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_ProtectedStorageObject_Execution_Type_CreatedAt] ON [mig].[ProtectedStorageObject] ([ExecutionId], [ObjectType], [CreatedAtUtc]);

CREATE TABLE [mig].[ProtectedStorageRecord] (
    [StorageRecordId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [RecordType] nvarchar(50) NOT NULL,
    [StorageUri] nvarchar(2048) NOT NULL,
    [ContentHash] nvarchar(128) NOT NULL,
    [PreviousContentHash] nvarchar(128) NULL,
    [ManifestJson] nvarchar(max) NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [RetentionUntilUtc] datetime2(7) NULL,
    [LegalHoldApplied] bit NOT NULL DEFAULT (0),
    [PublicationStatus] nvarchar(30) NOT NULL DEFAULT ('Pending'),
    [PublishedAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_ProtectedStorageRecord] PRIMARY KEY ([StorageRecordId]),
    CONSTRAINT [CK_ProtectedStorageRecord_Type] CHECK (RecordType IN ('Artifact','Evidence','SourceManifest','ProfileManifest','Checkpoint','PatchHistory','AuditRecord')),
    CONSTRAINT [CK_ProtectedStorageRecord_PublicationStatus] CHECK (PublicationStatus IN ('Pending','Published','Withheld','Failed')),
    CONSTRAINT [FK_ProtectedStorageRecord_MigrationExecution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_ProtectedStorageRecord_Execution_RecordType_CreatedAt] ON [mig].[ProtectedStorageRecord] ([ExecutionId], [RecordType], [CreatedAtUtc]);

CREATE TABLE [mig].[SourceAcquisition] (
    [SourceAcquisitionId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [SourceProviderId] uniqueidentifier NOT NULL,
    [SourceType] nvarchar(50) NOT NULL,
    [SourceReference] nvarchar(2048) NOT NULL,
    [RequestedRevision] nvarchar(512) NULL,
    [ResolvedRevision] nvarchar(512) NULL,
    [CredentialReference] nvarchar(512) NULL,
    [AcquisitionStatus] nvarchar(30) NOT NULL,
    [IntegrityHash] nvarchar(128) NOT NULL,
    [ProviderMetadataJson] nvarchar(max) NULL,
    [FailureReasonCode] nvarchar(100) NULL,
    [FailureReasonSummary] nvarchar(2000) NULL,
    [RequestedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [AcquiredAtUtc] datetime2(7) NULL,
    [Provider] nvarchar(100) NOT NULL,
    [ProviderMetadata] nvarchar(max) NULL,
    [FailureReason] nvarchar(2000) NULL,
    CONSTRAINT [PK_SourceAcquisition] PRIMARY KEY ([SourceAcquisitionId]),
    CONSTRAINT [UQ_SourceAcquisition_Execution] UNIQUE ([ExecutionId]),
    CONSTRAINT [CK_SourceAcquisition_Status] CHECK (AcquisitionStatus IN ('Requested','Acquiring','Acquired','Failed','Rejected')),
    CONSTRAINT [CK_SourceAcquisition_MetadataJson] CHECK (ProviderMetadataJson IS NULL OR ISJSON(ProviderMetadataJson)=1),
    CONSTRAINT [FK_SourceAcquisition_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_SourceAcquisition_Provider] FOREIGN KEY ([SourceProviderId]) REFERENCES [mig].[SourceProvider] ([SourceProviderId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_SourceAcquisition_Status_RequestedAt] ON [mig].[SourceAcquisition] ([AcquisitionStatus], [RequestedAtUtc]);
CREATE INDEX [IX_SourceAcquisition_IntegrityHash] ON [mig].[SourceAcquisition] ([IntegrityHash]);
CREATE UNIQUE INDEX [UX_SourceAcquisition_Execution] ON [mig].[SourceAcquisition] ([ExecutionId]);

CREATE TABLE [mig].[TestDependencyProvisioning] (
    [ProvisioningId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [ProvisioningStatus] nvarchar(30) NOT NULL,
    [DependencyManifest] nvarchar(max) NOT NULL,
    [HealthCheckResults] nvarchar(max) NULL,
    [ProvisionedAtUtc] datetime2(7) NULL,
    [TeardownStartedAtUtc] datetime2(7) NULL,
    [TeardownCompletedAtUtc] datetime2(7) NULL,
    [CleanupStatus] nvarchar(30) NOT NULL,
    [FailureReason] nvarchar(2000) NULL,
    CONSTRAINT [PK_TestDependencyProvisioning] PRIMARY KEY ([ProvisioningId]),
    CONSTRAINT [UQ_TestDependencyProvisioning_Execution] UNIQUE ([ExecutionId]),
    CONSTRAINT [FK_TestDependencyProvisioning_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_TestDependencyProvisioning_Status_Cleanup] ON [mig].[TestDependencyProvisioning] ([ProvisioningStatus], [CleanupStatus]);

CREATE TABLE [mig].[TestEvidence] (
    [TestEvidenceId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [TestIdentifier] nvarchar(300) NOT NULL,
    [TestType] nvarchar(50) NULL,
    [RequirementIdentifiers] nvarchar(max) NULL,
    [Inputs] nvarchar(max) NULL,
    [Preconditions] nvarchar(max) NULL,
    [ExpectedResults] nvarchar(max) NULL,
    [ActualResults] nvarchar(max) NULL,
    [EvidenceRepositoryUri] nvarchar(2048) NOT NULL,
    [EvidenceManifest] nvarchar(max) NULL,
    [DefectReferences] nvarchar(max) NULL,
    [TesterPrincipalId] nvarchar(300) NULL,
    [ExecutedAtUtc] datetime2(7) NOT NULL,
    [ExecutionStatus] nvarchar(50) NOT NULL,
    [ApprovalRecords] nvarchar(max) NULL,
    [IntegrityHash] nvarchar(128) NOT NULL,
    [IntegrityMetadata] nvarchar(max) NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_TestEvidence] PRIMARY KEY ([TestEvidenceId]),
    CONSTRAINT [FK_TestEvidence_MigrationExecution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_TestEvidence_Execution_TestIdentifier] ON [mig].[TestEvidence] ([ExecutionId], [TestIdentifier]);
CREATE INDEX [IX_TestEvidence_Execution_ExecutedAt] ON [mig].[TestEvidence] ([ExecutionId], [ExecutedAtUtc]);

CREATE TABLE [mig].[TestEvidenceRecord] (
    [TestEvidenceId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [TestIdentifier] nvarchar(300) NOT NULL,
    [Inputs] nvarchar(max) NULL,
    [ExpectedResult] nvarchar(max) NULL,
    [ActualResult] nvarchar(max) NULL,
    [LogReference] nvarchar(2000) NULL,
    [ScreenshotReferences] nvarchar(max) NULL,
    [DefectReferences] nvarchar(max) NULL,
    [TesterPrincipalId] nvarchar(300) NULL,
    [ExecutedAtUtc] datetime2(7) NOT NULL,
    [ExecutionStatus] nvarchar(50) NOT NULL,
    CONSTRAINT [PK_TestEvidenceRecord] PRIMARY KEY ([TestEvidenceId]),
    CONSTRAINT [FK_TestEvidenceRecord_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE TABLE [mig].[WorkspaceCheckpoint] (
    [CheckpointId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [CheckpointSequence] int NOT NULL,
    [WorkspaceRevisionHash] char(64) NOT NULL,
    [StorageReference] nvarchar(2048) NOT NULL,
    [CreatedForPhase] nvarchar(40) NOT NULL,
    [Status] nvarchar(30) NOT NULL DEFAULT ('Active'),
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [RestoredAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_WorkspaceCheckpoint] PRIMARY KEY ([CheckpointId]),
    CONSTRAINT [UQ_WorkspaceCheckpoint_ExecutionSequence] UNIQUE ([ExecutionId], [CheckpointSequence]),
    CONSTRAINT [CK_WorkspaceCheckpoint_Status] CHECK (Status IN ('Active','Restored','Superseded','Quarantined','Cleaned')),
    CONSTRAINT [CK_WorkspaceCheckpoint_Sequence] CHECK (CheckpointSequence > 0),
    CONSTRAINT [FK_WorkspaceCheckpoint_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_WorkspaceCheckpoint_Execution_Status] ON [mig].[WorkspaceCheckpoint] ([ExecutionId], [Status]);

CREATE TABLE [mig].[CodexCliTransmittedFile] (
    [CodexCliTransmittedFileId] uniqueidentifier NOT NULL,
    [CodexCliInvocationId] uniqueidentifier NOT NULL,
    [FilePath] nvarchar(2000) NOT NULL,
    [FileHash] nvarchar(128) NOT NULL,
    [Classification] nvarchar(100) NOT NULL,
    [RedactionAction] nvarchar(100) NOT NULL,
    [ByteCount] bigint NOT NULL,
    [ApprovedForSubmission] bit NOT NULL,
    [ManifestedAtUtc] datetime2(7) NOT NULL,
    CONSTRAINT [PK_CodexCliTransmittedFile] PRIMARY KEY ([CodexCliTransmittedFileId]),
    CONSTRAINT [FK_CodexCliTransmittedFile_Invocation] FOREIGN KEY ([CodexCliInvocationId]) REFERENCES [mig].[CodexCliInvocation] ([CodexCliInvocationId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE UNIQUE INDEX [UX_CodexCliTransmittedFile_Invocation_Path] ON [mig].[CodexCliTransmittedFile] ([CodexCliInvocationId], [FilePath]);

CREATE TABLE [mig].[CodexSubmissionFileManifest] (
    [CodexSubmissionFileManifestId] uniqueidentifier NOT NULL,
    [CodexCliInvocationId] uniqueidentifier NOT NULL,
    [FilePath] nvarchar(2000) NOT NULL,
    [FileHash] nvarchar(128) NOT NULL,
    [Classification] nvarchar(100) NOT NULL,
    [RedactionAction] nvarchar(100) NOT NULL,
    [ByteCount] bigint NOT NULL,
    [TransmittedAtUtc] datetime2(7) NOT NULL,
    CONSTRAINT [PK_CodexSubmissionFileManifest] PRIMARY KEY ([CodexSubmissionFileManifestId]),
    CONSTRAINT [UQ_CodexSubmissionFileManifest_Invocation_Path_Hash] UNIQUE ([CodexCliInvocationId], [FilePath], [FileHash]),
    CONSTRAINT [FK_CodexSubmissionFileManifest_Invocation] FOREIGN KEY ([CodexCliInvocationId]) REFERENCES [mig].[CodexCliInvocation] ([CodexCliInvocationId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE TABLE [mig].[CodexSubmissionManifestFile] (
    [SubmissionManifestFileId] uniqueidentifier NOT NULL,
    [CodexCliInvocationId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [FilePath] nvarchar(2000) NOT NULL,
    [FileHash] nvarchar(128) NOT NULL,
    [Classification] nvarchar(100) NOT NULL,
    [RedactionAction] nvarchar(100) NOT NULL,
    [ByteCount] bigint NOT NULL,
    [SubmissionApprovalReference] nvarchar(500) NOT NULL,
    [SubmittedAtUtc] datetime2(7) NOT NULL,
    CONSTRAINT [PK_CodexSubmissionManifestFile] PRIMARY KEY ([SubmissionManifestFileId]),
    CONSTRAINT [FK_CodexSubmissionManifestFile_Invocation] FOREIGN KEY ([CodexCliInvocationId]) REFERENCES [mig].[CodexCliInvocation] ([CodexCliInvocationId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_CodexSubmissionManifestFile_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_CodexSubmissionManifestFile_Execution_Invocation] ON [mig].[CodexSubmissionManifestFile] ([ExecutionId], [CodexCliInvocationId]);

CREATE TABLE [mig].[CodexTransmissionManifestEntry] (
    [TransmissionManifestEntryId] uniqueidentifier NOT NULL,
    [CodexCliInvocationId] uniqueidentifier NOT NULL,
    [WorkspaceRelativePath] nvarchar(2000) NOT NULL,
    [FileHash] nvarchar(128) NOT NULL,
    [Classification] nvarchar(100) NOT NULL,
    [RedactionAction] nvarchar(30) NOT NULL,
    [ByteCount] bigint NOT NULL,
    [IncludedInSubmission] bit NOT NULL,
    [ExclusionReason] nvarchar(2000) NULL,
    CONSTRAINT [PK_CodexTransmissionManifestEntry] PRIMARY KEY ([TransmissionManifestEntryId]),
    CONSTRAINT [UQ_CodexTransmissionManifestEntry_Invocation_Path] UNIQUE ([CodexCliInvocationId], [WorkspaceRelativePath]),
    CONSTRAINT [FK_CodexTransmissionManifestEntry_Invocation] FOREIGN KEY ([CodexCliInvocationId]) REFERENCES [mig].[CodexCliInvocation] ([CodexCliInvocationId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE TABLE [mig].[Patch] (
    [PatchId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [CheckpointId] uniqueidentifier NOT NULL,
    [PatchSequence] int NOT NULL,
    [PatchSource] nvarchar(30) NOT NULL,
    [RiskLevel] nvarchar(20) NOT NULL,
    [PatchFingerprint] char(64) NOT NULL,
    [DiffArtifactReference] nvarchar(2048) NOT NULL,
    [CommitIdentifier] nvarchar(200) NULL,
    [ValidationRequirementsJson] nvarchar(max) NOT NULL,
    [PatchStatus] nvarchar(30) NOT NULL DEFAULT ('Proposed'),
    [RejectionReasonCode] nvarchar(100) NULL,
    [AppliedAtUtc] datetime2(7) NULL,
    [RolledBackAtUtc] datetime2(7) NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    CONSTRAINT [PK_Patch] PRIMARY KEY ([PatchId]),
    CONSTRAINT [UQ_Patch_CheckpointFingerprint] UNIQUE ([CheckpointId], [PatchFingerprint]),
    CONSTRAINT [UQ_Patch_ExecutionSequence] UNIQUE ([ExecutionId], [PatchSequence]),
    CONSTRAINT [CK_Patch_Source] CHECK (PatchSource IN ('Deterministic','Roslyn','Codex')),
    CONSTRAINT [CK_Patch_Risk] CHECK (RiskLevel IN ('Low','Medium','High','Restricted')),
    CONSTRAINT [CK_Patch_Status] CHECK (PatchStatus IN ('Proposed','Accepted','Applied','Rejected','RolledBack','ValidationFailed')),
    CONSTRAINT [CK_Patch_ValidationJson] CHECK (ISJSON(ValidationRequirementsJson)=1),
    CONSTRAINT [FK_Patch_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_Patch_Checkpoint] FOREIGN KEY ([CheckpointId]) REFERENCES [mig].[WorkspaceCheckpoint] ([CheckpointId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_Patch_Execution_Status] ON [mig].[Patch] ([ExecutionId], [PatchStatus]);
CREATE INDEX [IX_Patch_Fingerprint] ON [mig].[Patch] ([PatchFingerprint]);

CREATE TABLE [mig].[CodexInvocation] (
    [CodexInvocationId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [PatchId] uniqueidentifier NULL,
    [Phase] nvarchar(40) NOT NULL,
    [PromptIdentifier] nvarchar(200) NOT NULL,
    [PromptVersion] nvarchar(50) NOT NULL,
    [PromptHash] char(64) NOT NULL,
    [ContextManifestHash] char(64) NOT NULL,
    [ProviderName] nvarchar(100) NOT NULL,
    [EndpointReference] nvarchar(500) NOT NULL,
    [ModelIdentifier] nvarchar(200) NOT NULL,
    [CliVersion] nvarchar(100) NOT NULL,
    [ActionType] nvarchar(50) NOT NULL,
    [ResponseHash] char(64) NULL,
    [ResponseJson] nvarchar(max) NULL,
    [ExitCode] int NULL,
    [TokenUsage] int NULL,
    [CostAmount] decimal(19,6) NULL,
    [Status] nvarchar(30) NOT NULL,
    [StartedAtUtc] datetime2(7) NOT NULL,
    [CompletedAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_CodexInvocation] PRIMARY KEY ([CodexInvocationId]),
    CONSTRAINT [CK_CodexInvocation_ActionType] CHECK (ActionType IN ('analysis-only','create file','update file','controlled delete','apply patch','package change','configuration change','migration finding','controlled failure')),
    CONSTRAINT [CK_CodexInvocation_Status] CHECK (Status IN ('Started','Succeeded','Rejected','Failed','Cancelled','TimedOut')),
    CONSTRAINT [CK_CodexInvocation_ResponseJson] CHECK (ResponseJson IS NULL OR ISJSON(ResponseJson)=1),
    CONSTRAINT [CK_CodexInvocation_NonNegativeUsage] CHECK ((TokenUsage IS NULL OR TokenUsage >= 0) AND (CostAmount IS NULL OR CostAmount >= 0)),
    CONSTRAINT [FK_CodexInvocation_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_CodexInvocation_Patch] FOREIGN KEY ([PatchId]) REFERENCES [mig].[Patch] ([PatchId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_CodexInvocation_Execution_Phase] ON [mig].[CodexInvocation] ([ExecutionId], [Phase], [StartedAtUtc]);
CREATE INDEX [IX_CodexInvocation_Status] ON [mig].[CodexInvocation] ([Status], [StartedAtUtc]);

CREATE TABLE [mig].[ValidationResult] (
    [ValidationResultId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [PatchId] uniqueidentifier NULL,
    [ValidationType] nvarchar(50) NOT NULL,
    [ValidationName] nvarchar(300) NOT NULL,
    [Outcome] nvarchar(30) NOT NULL,
    [IsMandatory] bit NOT NULL,
    [DetailsJson] nvarchar(max) NOT NULL,
    [EvidenceHash] char(64) NULL,
    [StartedAtUtc] datetime2(7) NOT NULL,
    [CompletedAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_ValidationResult] PRIMARY KEY ([ValidationResultId]),
    CONSTRAINT [UQ_ValidationResult_ExecutionNameStart] UNIQUE ([ExecutionId], [ValidationName], [StartedAtUtc]),
    CONSTRAINT [CK_ValidationResult_Type] CHECK (ValidationType IN ('Build','Test','Scan','Package','Baseline','Contract','Behaviour','Artifact','Evidence','Reproducibility','Dependency','Security')),
    CONSTRAINT [CK_ValidationResult_Outcome] CHECK (Outcome IN ('Passed','Failed','Warning','Skipped','Blocked','Cancelled','TimedOut')),
    CONSTRAINT [CK_ValidationResult_DetailsJson] CHECK (ISJSON(DetailsJson)=1),
    CONSTRAINT [FK_ValidationResult_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_ValidationResult_Patch] FOREIGN KEY ([PatchId]) REFERENCES [mig].[Patch] ([PatchId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_ValidationResult_Execution_MandatoryOutcome] ON [mig].[ValidationResult] ([ExecutionId], [IsMandatory], [Outcome]);

CREATE TABLE [mig].[Finding] (
    [FindingId] uniqueidentifier NOT NULL,
    [ExecutionId] uniqueidentifier NOT NULL,
    [ValidationResultId] uniqueidentifier NULL,
    [FindingType] nvarchar(50) NOT NULL,
    [Severity] nvarchar(20) NOT NULL,
    [Disposition] nvarchar(40) NOT NULL DEFAULT ('Open'),
    [FindingCode] nvarchar(100) NOT NULL,
    [Summary] nvarchar(2000) NOT NULL,
    [DetailsJson] nvarchar(max) NOT NULL,
    [GovernanceRecommendation] nvarchar(2000) NULL,
    [CreatedAtUtc] datetime2(7) NOT NULL DEFAULT (sysutcdatetime()),
    [ResolvedAtUtc] datetime2(7) NULL,
    CONSTRAINT [PK_Finding] PRIMARY KEY ([FindingId]),
    CONSTRAINT [UQ_Finding_ExecutionCodeSummary] UNIQUE ([ExecutionId], [FindingCode], [Summary]),
    CONSTRAINT [CK_Finding_Severity] CHECK (Severity IN ('Info','Low','Medium','High','Critical')),
    CONSTRAINT [CK_Finding_Disposition] CHECK (Disposition IN ('Open','Resolved','Rejected','RiskAccepted','GovernanceReview')),
    CONSTRAINT [CK_Finding_DetailsJson] CHECK (ISJSON(DetailsJson)=1),
    CONSTRAINT [FK_Finding_Execution] FOREIGN KEY ([ExecutionId]) REFERENCES [mig].[MigrationExecution] ([ExecutionId]) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT [FK_Finding_ValidationResult] FOREIGN KEY ([ValidationResultId]) REFERENCES [mig].[ValidationResult] ([ValidationResultId]) ON DELETE NO ACTION ON UPDATE NO ACTION
);

CREATE INDEX [IX_Finding_Execution_SeverityDisposition] ON [mig].[Finding] ([ExecutionId], [Severity], [Disposition]);

GO
