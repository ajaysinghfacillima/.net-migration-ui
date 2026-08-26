## Step 1 - Title

Autonomous .NET 10 Migration Tool

## Step 2 - Branding & Theme

- Brand / Logo: **Not specified**
- Primary color: `neutral blue primary`
- Secondary color: `neutral gray secondary`
- Button style: Solid primary buttons for submission and confirmation; outlined secondary buttons for back, cancel, and non-destructive actions; visible hover, focus, disabled, and loading states.
- Background / surface treatment: Light gray application background with white card surfaces, restrained elevation, and high-contrast status indicators.
- Typography: Professional sans-serif interface typography with clear page-title, section-heading, label, body, code/technical-metadata, and status hierarchy.
- Additional guidelines: Use accessible contrast, persistent correlation and execution identifiers where relevant, and user-safe controlled error messaging that does not expose credentials, secrets, internal diagnostics, or untrusted source content. Clearly distinguish technical completion from business, UAT, security-risk, operational, release, and production approval.

## Step 3 - Navigation Matrix

```markdown
| From Screen (UniqueID) | To Screen (UniqueID) | Navigation Type | Trigger Event   | User Role Required |
| ---------------------- | -------------------- | --------------- | --------------- | ------------------ |
| SCR_009 | SCR_006 | back | Dismiss cancellation confirmation | Execution Owner or Authorised Operations User |
| SCR_009 | SCR_006 | submit | Confirm cancellation request with reason | Execution Owner or Authorised Operations User |
```

## Step 4 - Individual Screen Specifications

Screen Name: Migration Source Submission
UniqueID: SCR_001
Description: Allows an authorised user to select a local upload, GitHub repository, Git bundle, or other enabled source provider, select an execution profile, and start a migration execution.
URL/Route: /migrations/new

Key Elements:

- Global Navigation — Migrations / New Migration (ID: nav_migrations_new)
- Screen Title and Guidance (ID: migration_submission_heading)
- Source Provider Selector (ID: source_provider_selector)
- Local Source Package Upload Zone (ID: local_upload_dropzone)
- GitHub Repository Reference Field (ID: github_repository_reference)
- Source Revision Field — branch, tag, or commit where supported (ID: source_revision_input)
- Approved Connection / Credential Reference Selector (ID: credential_reference_selector)
- Provider-Specific Source Reference Field (ID: provider_source_reference_input)
- Execution Profile Selector (ID: execution_profile_selector)
- Execution Profile Version Display (ID: execution_profile_version_display)
- Requested Artifact Name Field (ID: requested_artifact_name_input)
- Source Acquisition and Policy Guidance (ID: source_policy_guidance)
- Submission Error Summary (ID: submission_error_summary)
- Start Migration Button (ID: start_migration_button)
- Cancel / Clear Form Action (ID: clear_submission_form_button)

Layout & Structure:

- Display the persistent application navigation with the active path **Migrations > New Migration**.
- Place the page title, concise purpose text, and source-handling guidance at the top of the main content area.
- Use a centred, single-column form card on desktop, with source-provider selection as the first control.
- Render only the fields required for the selected source provider:
  - **Local System:** approved package drag-and-drop/upload control; do not request a local filesystem path.
  - **GitHub:** repository reference, optional branch/tag/commit, and approved delegated connection or credential reference.
  - **Git bundle / other enabled provider:** provider-specific reference and only configuration-approved fields.
- Place execution-profile selection after the source section, followed by optional requested artifact name.
- Keep the primary **Start Migration** CTA right-aligned at the bottom of the form on desktop and full-width on mobile; provide a secondary clear/cancel action.
- On tablet and mobile, stack all fields vertically, make upload controls full width, and keep inline validation immediately adjacent to the relevant field.

Data & State:

- Source provider options are supplied by configuration and the active execution-profile/provider enablement rules. Only Local System, GitHub, Git bundle, and registered approved providers may be displayed.
- Execution profile options and immutable profile versions are retrieved from the approved Recipe and Policy Catalogue/configuration source available to the authorised requestor.
- The selected provider determines the visible source-input fields and their validation rules.
- Local uploads are represented as approved uploaded-package references after upload validation; the UI must not expose or transmit arbitrary user-local filesystem paths.
- GitHub and other remote source selections use approved provider references, optional requested revision, and approved delegated connection or credential-reference metadata. Raw credentials must never be entered, displayed, or persisted by this screen.
- Maintain a client-side draft state for selected provider, source reference/upload, revision, credential reference, execution profile, profile version, and requested artifact name.
- On successful submission, the API creates an execution with initial `Submitted` state and returns execution ID, repository fingerprint, idempotency key, and trace ID. The provided UI model does not define a destination screen for this submit action; retain the submission result as controlled confirmation/status feedback until a defined navigation target is supplied.
- Submit requests include an idempotency key and correlation identifier generated or propagated by the application.

Interactions & Navigation:

- Selecting a source provider updates the form to show only that provider’s required fields; no screen navigation occurs.
- Uploading a local source package validates the package and obtains an approved upload reference before migration submission; no screen navigation occurs.
- Selecting an execution profile loads the applicable immutable profile version and provider constraints; no screen navigation occurs.
- Clicking **Start Migration** submits the standard migration request for the **Authorised Requestor** role using the selected source, execution profile, and optional artifact name.
- On accepted submission, create the migration execution in `Submitted` state. No target `UniqueID` is defined in the supplied JSON navigation data, so this action must not claim navigation to an unspecified screen.
- Clicking **Clear Form** removes unsaved provider, source, profile, and artifact-name selections; no screen navigation occurs.

Validation, Empty, Loading & Error States:

- Require an authenticated and authorised user with the **Authorised Requestor** role before rendering actionable submission controls.
- Require a source provider and enforce that the provider is enabled for the selected execution profile.
- Require a valid source reference for the chosen provider:
  - **Local System:** require an approved package upload that meets configured file type, size, integrity-metadata, and source-policy restrictions.
  - **GitHub:** require a valid approved repository reference; validate optional branch, tag, or commit syntax where supplied.
  - **Other providers:** require the configured provider-specific source reference.
- Require an execution profile and resolved profile version.
- Validate requested artifact name only when supplied, using configured naming restrictions.
- Reject raw passwords, tokens, private keys, and other credentials in all text fields. Credential selection must use an approved connection or secret reference only.
- Disable **Start Migration** while required data is missing, a local package upload is pending, provider validation is in progress, or a submission is already in flight.
- Empty state: if no additional source providers or execution profiles are enabled, display a controlled informational message and disable submission while retaining any available supported options.
- Loading state: show skeletons or progress indicators while loading enabled providers, provider connections, and execution profiles; show upload progress and integrity-validation status for local packages.
- Error state: present controlled, user-safe errors for invalid input, unsupported provider, inaccessible repository, failed authentication/authorisation, revision mismatch, prohibited or incomplete source, duplicate/idempotent submission, and system failure. Show the returned trace ID where available, but do not expose secrets, raw credentials, internal diagnostics, or sensitive repository details.


----- SCREEN_SPEC_SEPARATOR ------------------------------------------------

Screen Name: Migration Execution Status
UniqueID: SCR_002
Description: Displays authorised migration execution state, phase outcomes, findings, terminal technical result, and available execution actions for a selected migration execution. Access is restricted to the authorised requestor, execution owner, authorised operations role, or authorised audit role. This screen reports technical execution status only and does not grant business, UAT, security-risk, operational, release, or production approval.
URL/Route: /migrations/{executionId}

Key Elements:

- Global Navigation / Migrations > Executions Indicator (ID: migration_executions_nav)
- Execution Header (ID: execution_header)
- Execution ID Display (ID: execution_id)
- Current Status Badge (ID: execution_status_badge)
- Terminal Result Badge (ID: terminal_result_badge)
- Source Summary Panel (ID: source_summary_panel)
- Source Provider Field (ID: source_provider_value)
- Source Reference Field (ID: source_reference_value)
- Requested and Resolved Revision Fields (ID: source_revision_values)
- Repository Fingerprint Field (ID: repository_fingerprint_value)
- Execution Profile Summary (ID: execution_profile_summary)
- Execution Profile ID and Version Fields (ID: execution_profile_values)
- Correlation / Trace ID Field (ID: correlation_id_value)
- Execution Timeline / State Progression (ID: execution_timeline)
- Current Phase Card (ID: current_phase_card)
- Phase Outcomes List (ID: phase_outcomes_list)
- Findings Summary Panel (ID: findings_summary_panel)
- Findings List (ID: findings_list)
- Technical Completion Summary (ID: technical_completion_summary)
- Artifact Manifest Panel (ID: artifact_manifest_panel)
- Evidence Manifest Panel (ID: evidence_manifest_panel)
- Cancellation Reason Input (ID: cancellation_reason_input)
- Cancel Execution Button (ID: cancel_execution_button)
- Cancellation Status Message (ID: cancellation_status_message)
- Refresh Status Button (ID: refresh_execution_status_button)
- Download Artifact Action (ID: download_artifact_action)
- View / Download Evidence Action (ID: view_evidence_action)
- Controlled Error Alert (ID: execution_error_alert)
- Loading Indicator (ID: execution_status_loading_indicator)

Layout & Structure:

- Use the persistent application navigation with the active path shown as **Migrations > Executions**. The primary content area is scoped to one `executionId`.
- Place an execution header at the top with the execution ID, current persisted state, latest update timestamp, and a prominent terminal-result badge when the execution reaches `Completed`, `CompletedWithWarnings`, `Failed`, `Cancelled`, or `TimedOut`.
- Present an execution summary row below the header containing source provider, resolved source revision where available, repository fingerprint, execution-profile ID/version, and correlation ID. Do not display raw credentials, secret values, or sensitive diagnostic details.
- Display the state progression as a horizontal timeline on desktop and a vertical ordered timeline on tablet/mobile. Include only applicable persisted states: `Submitted`, `Ingesting`, `BaselineCapturing` when required, `Analysing`, `Planning`, `Transforming`, `Building`, `Remediating` when applicable, `Testing`, `Validating`, and a terminal state.
- Place the current phase outcome and high-level phase history in the main column. Each phase row shows state, outcome, attempt information where available, completion time, and a safe summary.
- Place findings, artifact access, evidence access, and authorised execution actions in a secondary column on desktop. Stack these sections below phase outcomes on tablet and mobile.
- Show the cancellation control only for non-terminal executions and only when the viewer has cancellation permission as the requester, execution owner, or authorised operations user.
- Keep artifact and evidence retrieval actions visible only when authorised manifests or restricted retrieval references are available.
- Use expandable detail sections for dense operational metadata on smaller screens; preserve status, current phase, terminal result, and cancellation state at the top without requiring expansion.

Data & State:

- Retrieve the execution record from `GET /api/migrations/{executionId}` and display persisted execution state, state version, execution-profile details, source metadata, phase outcomes, findings, artifact references, evidence reference, and terminal reason where present.
- Display source-acquisition data supplied through the execution record: source type/provider, non-secret source reference metadata, requested revision, resolved immutable revision, acquisition status, integrity hash or repository fingerprint, and acquisition timestamp where available.
- Display execution identity data: execution ID, repository fingerprint, input commit when applicable, execution-profile ID and immutable version, created/updated timestamps, retry lineage when applicable, and correlation/trace ID.
- Represent the current state using the MLD state machine. The state can progress through `Submitted`, `Ingesting`, optional `BaselineCapturing`, `Analysing`, `Planning`, `Transforming`, `Building`, optional iterative `Remediating`, `Testing`, `Validating`, and one terminal result.
- Surface technical findings from source acquisition, ingestion, analysis, planning, transformation, build, scan, test, remediation, baseline, validation, artifact publication, and evidence publication. Findings must use safe diagnostic summaries and controlled reason codes; sensitive technical diagnostics remain protected.
- For `Completed`, show that all mandatory technical build, test, scan, package, baseline, contract, behaviour, artifact, evidence, and reproducibility checks passed as required by the execution profile.
- For `CompletedWithWarnings`, show only explicitly execution-profile-authorised non-blocking warnings. Do not present this result for an Assessment Only classification without an explicitly approved autonomous migration recipe.
- For `Failed`, `Cancelled`, or `TimedOut`, show terminal reason, safe recovery/governance finding where supplied, last safe checkpoint reference where supplied, and evidence availability. Do not imply that a user can resume, approve, or override the controlled terminal decision from this screen.
- Refresh retrieves the latest persisted state. While a non-terminal execution is active, the UI may poll or refresh at an implementation-defined interval without changing the state locally; the Migration Orchestrator remains the sole authority for state transitions.
- Retrieve authorised artifact data through `GET /api/migrations/{executionId}/artifacts` and authorised evidence data through `GET /api/migrations/{executionId}/evidence` only after the user invokes the relevant retrieval action or when the screen’s initial execution response provides authorised manifest references.

Interactions & Navigation:

- Following successful migration submission, automatically navigate to SCR_002 using the returned `executionId`; this is the authoritative incoming flow with navigation type `auto-redirect` and trigger event `Migration submission succeeds`.
- Select **Refresh Status** to reload the current execution record from `GET /api/migrations/{executionId}` and retain the user on SCR_002.
- Select **Cancel Execution** to reveal or enable the cancellation reason input, then submit `POST /api/migrations/{executionId}/cancel`. On accepted cancellation request, remain on SCR_002 and show the accepted request state while the orchestrator completes controlled termination.
- Select **Download Artifact** to request the authorised immutable artifact manifest and signed/restricted retrieval reference from `GET /api/migrations/{executionId}/artifacts`; remain on SCR_002.
- Select **View / Download Evidence** to request the authorised evidence manifest and integrity hashes from `GET /api/migrations/{executionId}/evidence`; remain on SCR_002.
- Expand a phase outcome or finding to view its safe summary, timestamp, validation linkage, and relevant manifest/reference identifiers; remain on SCR_002.
- Do not provide controls for production deployment, production data migration, release approval, business approval, UAT approval, security-risk acceptance, operational acceptance, or terminal-state override, because these actions are outside the tool boundary.

Validation, Empty, Loading & Error States:

- Validate that `executionId` is present in the route and conforms to the server-recognised execution identifier format before retrieving data. If invalid, show a controlled invalid-request error without exposing internal implementation detail.
- Require a non-empty cancellation reason before enabling cancellation submission. Show inline validation when the reason is missing. Do not submit cancellation unless the execution is non-terminal and the user has explicit cancellation permission.
- Disable cancellation controls for terminal states and show an explanatory message that cancellation is unavailable because the execution has reached a terminal result.
- On initial load, show a page-level loading indicator with structured placeholders for the header, execution timeline, phase outcomes, and findings. Preserve already loaded screen data during manual refresh and indicate refresh activity without replacing the content.
- If phase data is not yet available for a newly submitted execution, show a neutral empty state such as “Execution accepted; phase results will appear when scheduling begins,” with the current `Submitted` state and refresh action.
- If no findings exist, show “No findings reported for the current execution state.” Do not imply final validation success unless the terminal state confirms it.
- If artifact or evidence manifests are not yet published, show “Artifacts/Evidence not available until authorised publication completes” and disable the corresponding retrieval action.
- For `401` or `403`, show an access-denied state indicating that execution status, artifacts, or evidence require an authorised requester, operations, or audit role.
- For `404`, show a controlled not-found state indicating that the execution does not exist or is unavailable to the current user.
- For `409` on cancellation, show the current terminal or conflicting execution state and instruct the user to refresh; do not retry automatically.
- For API, provider, or retrieval failures, display the standard safe error message with trace ID, code, and message when supplied. Do not expose raw provider credentials, secrets, repository contents, command lines containing secrets, or protected diagnostics.


----- SCREEN_SPEC_SEPARATOR ------------------------------------------------

Screen Name: Migration Artifact Manifest
UniqueID: SCR_003
Description: Displays authorised immutable migration artifacts and restricted retrieval references for an execution.
URL/Route: /migrations/{executionId}/artifacts

Key Elements:

- Execution Context Header (ID: artifact_execution_context_header)
- Execution ID Display (ID: execution_id_display)
- Current Technical Status Badge (ID: execution_status_badge)
- Artifact Manifest Summary (ID: artifact_manifest_summary)
- Artifact Manifest Integrity Hash (ID: artifact_manifest_integrity_hash)
- Artifact List (ID: artifact_list)
- Artifact Type Column (ID: artifact_type_column)
- Artifact Name Column (ID: artifact_name_column)
- Artifact Integrity Hash Column (ID: artifact_integrity_hash_column)
- Artifact Availability / Retrieval Restriction Column (ID: artifact_access_column)
- Artifact Retrieval Action (ID: artifact_retrieval_action)
- Evidence Reference Link (ID: evidence_reference_link)
- Back to Execution Status Action (ID: back_to_execution_status_action)
- Restricted Access Notice (ID: restricted_access_notice)
- Controlled Error Alert (ID: artifact_error_alert)

Layout & Structure:

- Use a focused execution-detail page with no global navigation entry, because this screen is reached from an execution-specific “View Artifacts” action.
- Place the execution context header at the top, showing the execution ID and current technical status. Do not present technical completion as business, UAT, security-risk, operational, release, or production approval.
- Below the header, display a compact manifest summary card containing the immutable manifest reference, publication status, and manifest integrity hash.
- Present the artifact list as the primary content region in a responsive table. Each row represents one authorised immutable artifact and includes artifact type, name, integrity hash, access restriction/status, and a retrieval action when permitted.
- Show a restricted access notice above the table, explaining that retrieval uses authorised signed or restricted references and that access is role-controlled.
- Place the Evidence Reference Link and Back to Execution Status Action below or beside the summary, depending on available viewport width.
- On desktop and tablet, use a full table with all metadata columns visible. On mobile, convert each artifact row into a stacked card; retain artifact name, type, access status, integrity hash, and retrieval action in each card.
- Use a neutral application surface with clear status contrast, visible keyboard focus states, and non-colour-only status indicators.

Data & State:

- Retrieve data from `GET /api/migrations/{executionId}/artifacts` after confirming the viewer is an Authorised Requestor, Authorised Operations Role, or Authorised Audit Role.
- Display the immutable artifact manifest and authorised retrieval references returned for the selected execution.
- Artifact entries may include migrated source packages, controlled patches/diffs, build outputs, reports, binaries, authorised schema or data-transformation scripts, rollback scripts, reconciliation checks, and other approved migration outputs.
- Display integrity hashes supplied by the Artifact Store so users can verify artifact identity and integrity without altering the artifact.
- Show the current execution status as contextual information only; artifact availability may depend on successful controlled publication and the single-publication lock.
- Preserve the route execution ID as the active screen context. Do not allow editing of artifact metadata, hashes, manifests, or retrieval restrictions.
- When an authorised retrieval reference is selected, record the retrieval request through standard audit and correlation controls without exposing secrets, raw provider credentials, or internal storage paths.
- If the manifest is refreshed, reload the authorised server response and replace the displayed list only after successful response validation.

Interactions & Navigation:

- From the execution status screen, selecting the “View Artifacts” action opens this screen, SCR_003, using the execution-specific artifacts route.
- Select an enabled Artifact Retrieval Action to open the authorised signed or restricted retrieval reference for that artifact; remain in SCR_003 unless the browser or client handles the download externally.
- Select the Evidence Reference Link to navigate to the execution’s authorised evidence view, if available in the configured UI flow.
- Select Back to Execution Status Action to return to the execution status screen that initiated the “View Artifacts” action.
- If access is denied, unavailable, or the execution ID is invalid, do not navigate to another screen; display the controlled error state within SCR_003.

Validation, Empty, Loading & Error States:

- Validate that `executionId` is present in the route and is a valid execution identifier before requesting the manifest.
- Enforce server-side authorisation for Authorised Requestor, Authorised Operations Role, or Authorised Audit Role. Hide or disable retrieval actions when the returned manifest does not grant retrieval access; do not rely on client-side role checks alone.
- Treat artifact names, manifest content, source-derived labels, and metadata as display data only; do not execute embedded links, scripts, commands, or source content.
- Loading state: show an execution-context skeleton and artifact-table/card placeholders while the authorised manifest request is in progress. Disable retrieval and navigation actions that depend on manifest data.
- Empty state: when the execution is authorised but no published artifacts are available, show “No authorised artifacts are currently available for this execution,” retain the execution context, and provide the Back to Execution Status Action.
- Access-denied state: show a safe message that the viewer is not authorised to view this execution’s artifact manifest. Do not reveal artifact names, hashes, storage locations, or retrieval references.
- Not-found state: when the execution does not exist or cannot be resolved, show a controlled “Execution not found or unavailable” message without technical internals.
- Controlled API error state: for API failures, display the safe error message and trace ID returned by the standard error contract where provided. Do not expose internal diagnostics, storage paths, secret values, or credentials.
- Integrity or publication failure state: when the artifact manifest cannot be validated, is unavailable, or publication failed, show that artifacts cannot be presented and advise returning to execution status for controlled findings; do not provide retrieval actions.


----- SCREEN_SPEC_SEPARATOR ------------------------------------------------

Screen Name: Migration Evidence Manifest
UniqueID: SCR_004
Description: Displays the authorised immutable execution evidence manifest and integrity hashes for a selected migration execution. This transient, execution-context screen supports evidence review by an Authorised Requestor, Authorised Operations Role, or Authorised Audit Role; it does not grant technical, business, UAT, security-risk, operational, release, or production approval.
URL/Route: /migrations/{executionId}/evidence

Key Elements:

- Execution Context Header (ID: execution_context_header)
- Execution ID Display (ID: execution_id_display)
- Current Execution State Badge (ID: execution_state_badge)
- Evidence Manifest Status (ID: evidence_manifest_status)
- Integrity Summary Panel (ID: integrity_summary_panel)
- Evidence Manifest Hash (ID: evidence_manifest_hash)
- Repository Fingerprint Display (ID: repository_fingerprint_display)
- Correlation ID Display (ID: correlation_id_display)
- Evidence Records Table (ID: evidence_records_table)
- Evidence Category Filter (ID: evidence_category_filter)
- Evidence Search Field (ID: evidence_search_field)
- Evidence Record Detail Panel (ID: evidence_record_detail_panel)
- Artifact and Evidence Reference Links (ID: artifact_evidence_reference_links)
- Restricted Retrieval Link List (ID: restricted_retrieval_link_list)
- Copy Integrity Hash Action (ID: copy_integrity_hash_action)
- Refresh Evidence Action (ID: refresh_evidence_action)
- Back to Migration Status Action (ID: back_to_migration_status_action)
- Access Denied Message (ID: access_denied_message)
- Controlled Error Alert (ID: controlled_error_alert)

Layout & Structure:

- Use an execution-context header at the top with the execution ID, current persisted migration state, and evidence-manifest availability status.
- Place an integrity summary directly below the header. Show the evidence manifest hash, repository fingerprint, correlation ID, manifest publication timestamp where available, and an immutable/read-only indicator.
- Use the main content area for a searchable and filterable evidence-record table. Each row represents an authorised evidence entry, such as source acquisition, source scans, state transitions, checkpoint records, Codex invocation evidence, patch lineage, build and test results, validation outcomes, cleanup evidence, or terminal decision evidence.
- Open the selected evidence record in an adjacent desktop detail panel or an inline expandable row. Detail content includes record type, timestamp, phase/state, relevant identifiers and hashes, safe diagnostic summary, and authorised retrieval references where available.
- Place retrieval references beneath the selected record details. Do not expose secret values, raw provider credentials, or restricted technical diagnostics.
- Provide a back action in the header that returns to the execution status context from which the user opened evidence. This screen is not included in global navigation because it is reached from a specific migration execution.
- On desktop, display the evidence table and selected-record panel side by side. On tablet, retain the table with a collapsible detail panel. On mobile, stack the summary, filters, table/list, and detail view; open record details as a full-width inline section.

Data & State:

- Load authorised data from `GET /api/migrations/{executionId}/evidence`, using the execution ID in the route and the authenticated user context.
- Display the immutable evidence manifest and integrity hashes returned by the Evidence Store, including authorised evidence references and terminal-status-linked evidence where the execution has reached a terminal state.
- Evidence records may include execution identity, source provider/channel metadata, requested and resolved revision metadata, source fingerprint, profile and policy manifest hashes, state transitions, phase attempts, checkpoints, approved Codex invocation metadata and hashes, token/cost telemetry where authorised, diagnostics, patch and rollback lineage, build/test/scan/baseline results, validation decision, artifact publication, cancellation/timeout evidence, and workspace cleanup results.
- Never display secret material, raw access tokens, raw provider credentials, or unredacted sensitive source content. Retrieval references must remain signed or restricted according to backend authorisation.
- Initial state is loading while the evidence manifest is retrieved. On successful retrieval, show the integrity summary and evidence-record list.
- Evidence filters and search update the displayed record set locally when the complete authorised manifest is loaded; preserve selected filter and search state while viewing record details.
- If evidence publication is not yet available for a non-terminal or in-progress execution, show the current availability status and any authorised partial evidence returned by the API. Do not imply that technical completion has occurred.
- Refresh reloads the manifest and retains the current filters when possible. If the manifest has been updated, reconcile the selected record against the refreshed data and clear the detail panel only if that record is no longer available.

Interactions & Navigation:

- The user reaches this screen from the execution context via the “View Evidence” action, consistent with the source JSON navigation trigger for SCR_004.
- Select an evidence category or enter text in the evidence search field to filter the visible evidence records; remain on SCR_004.
- Select an evidence record to expand or open its authorised detail panel; remain on SCR_004.
- Click an authorised artifact or evidence retrieval reference to open the protected retrieval destination supplied by the backend; remain within the SCR_004 execution context unless the retrieval URL is handled externally.
- Click “Copy integrity hash” to copy the selected manifest, evidence-record, or repository integrity hash; remain on SCR_004.
- Click “Refresh Evidence” to request the latest authorised evidence manifest for the same execution; remain on SCR_004.
- Click “Back to Migration Status” to return to the originating execution-status screen; target screen UniqueID is not specified in the supplied JSON fragment, so this action must use the browser/history or originating execution-context route without introducing an unsupported screen identifier.

Validation, Empty, Loading & Error States:

- Require a valid `executionId` route parameter before requesting evidence. Do not render evidence data when the identifier is missing or malformed.
- Enforce backend access control for Authorised Requestor, Authorised Operations Role, and Authorised Audit Role. Show an access-denied message for unauthenticated or unauthorised users without revealing whether protected evidence exists.
- Treat all evidence-manifest content as read-only. No user-editable evidence fields or approval controls are present.
- Loading state: show skeleton rows for the integrity summary and evidence table, with a non-sensitive “Loading authorised evidence manifest” status.
- Empty state: if the request succeeds but no authorised evidence records are available, show “No authorised evidence is currently available for this execution,” retain execution context, and provide refresh capability when appropriate.
- Filtered-empty state: show “No evidence records match the selected filters or search” with an action to clear filters.
- In-progress state: if the manifest is partial or pending publication, show a neutral status message explaining that execution evidence is collected as phases run and may not yet be complete.
- Controlled error state: render the standard safe error response using `traceId`, `code`, and user-safe `message`; do not expose raw diagnostics, provider details, secret data, or internal storage paths.
- Not-found state: if the execution does not exist or is not visible to the requester, show a generic unavailable message and provide the back action.
- Retrieval-link failure: if a signed or restricted retrieval reference has expired or cannot be opened, show a safe inline error and allow the user to refresh SCR_004 to obtain a current authorised reference.


----- SCREEN_SPEC_SEPARATOR ------------------------------------------------

Screen Name: Cancel Migration Confirmation
UniqueID: SCR_009
Description: Transient confirmation state requiring an authorised requester, execution owner, or operations user to provide a cancellation reason before a cancellation request is accepted.
URL/Route: /migrations/{executionId}/cancel

Key Elements:

- Cancellation Confirmation Dialog (ID: cancel_migration_dialog)
- Warning Icon (ID: cancellation_warning_icon)
- Dialog Title (ID: cancel_migration_title)
- Cancellation Impact Message (ID: cancellation_impact_message)
- Execution Identifier Display (ID: execution_id_display)
- Current Execution State Display (ID: execution_state_display)
- Cancellation Reason Label (ID: cancellation_reason_label)
- Cancellation Reason Text Area (ID: cancellation_reason_input)
- Reason Character Counter (ID: cancellation_reason_counter)
- Dismiss Button (ID: dismiss_cancellation_button)
- Confirm Cancellation Button (ID: confirm_cancellation_button)
- Inline Validation Message (ID: cancellation_validation_message)
- Submission Error Message (ID: cancellation_submission_error)

Layout & Structure:

- Render as a focused modal dialog over SCR_006, with the underlying migration-status content visually dimmed and non-interactive while the dialog is open.
- Place a warning icon, title, and concise message at the top: cancellation stops new scheduling, propagates termination to active work, preserves the last safe checkpoint, and triggers workspace cleanup or quarantine with evidence capture.
- Display the execution ID and current persisted execution state in a compact read-only context area so the user can verify the execution being cancelled.
- Place the required cancellation-reason text area in the main dialog body, below the cancellation impact message.
- Use a footer action row with the secondary “Dismiss” action on the left and the destructive primary “Confirm cancellation” action on the right.
- On desktop and tablet, constrain the dialog to a readable centered width. On mobile, present it as a full-width bottom sheet or full-screen dialog with actions fixed at the bottom.

Data & State:

- Obtain execution ID, current execution state, requester permissions, and correlation context from the migration execution currently displayed on SCR_006.
- Show the cancellation reason only in the client-side form until submitted; do not prepopulate it from prior data.
- The cancellation request maps to `POST /api/migrations/{executionId}/cancel` with `{ "reason": "string" }`.
- A successful API acceptance returns the execution ID, cancellation-request timestamp, and current state. The orchestrator subsequently stops new scheduling, propagates cancellation to active workers and Codex CLI, preserves the last safe checkpoint, records cleanup or quarantine evidence, and transitions the execution to terminal `Cancelled` after completion.
- This confirmation state is available only to an execution owner, requester with cancellation permission, or authorised operations user. It is not a persistent navigation destination.

Interactions & Navigation:

- Select “Dismiss” to close the confirmation dialog without creating a cancellation request and navigate back to SCR_006.
- Select “Confirm cancellation” with a valid reason to submit the cancellation request. When the request is accepted, close the dialog and navigate to SCR_006, where the execution status refreshes to show cancellation requested and later the terminal `Cancelled` state.
- Disable the confirm action while the submission is in progress to prevent duplicate requests.
- Do not provide a modal close control that bypasses the dismiss behaviour; any close gesture or Escape action must behave as “Dismiss cancellation confirmation” and navigate to SCR_006.
- If the user no longer has cancellation permission, prevent submission and retain the dialog with a controlled access error; no navigation occurs.

Validation, Empty, Loading & Error States:

- Cancellation reason is required and must contain meaningful non-whitespace text before confirmation is enabled.
- Trim leading and trailing whitespace before submission. Enforce any configured maximum length and show an inline validation message when exceeded.
- Show inline validation beneath the reason field when the user attempts confirmation without a reason.
- Loading state: after confirmation, show a progress indicator in the confirm button, disable both dialog actions and the reason field, and announce that the cancellation request is being submitted.
- Authorisation error: show a safe message that the user is not permitted to cancel this execution; do not expose policy, identity, or technical diagnostic detail.
- Terminal-state conflict: if the API returns a conflict because the execution is already terminal, show a safe message that cancellation cannot be requested and provide the dismiss action back to SCR_006.
- Not-found error: show a safe message that the migration execution is unavailable, retain dismiss behaviour to SCR_006, and include the trace ID when supplied by the controlled error response.
- Controlled system or network error: preserve the entered reason, re-enable actions, and show a retry-safe error message with the returned trace ID where available.
- No empty-data state applies beyond unavailable execution context; if execution ID or state cannot be loaded, do not allow submission and return the user to SCR_006 via the dismiss action.

# Traceability Table
PrevStepID | PrevStepText | ThisStepID | ThisStepText
----- | ----- | ---- | ------
MID_LEVEL_DESIGN-0001 | The tool does not grant business, UAT, security-risk, operational, release, or production approval. | TEXT_UI-0001 | All migration screens shall clearly distinguish technical execution status or artifact availability from business, UAT, security-risk, operational, release, and production approval, and shall provide no approval controls.
MID_LEVEL_DESIGN-0002 | It does not autonomously execute production data migration. | TEXT_UI-0002 | The UI shall not provide controls to execute production data migration or imply that migration artifacts can be applied to production by this tool.
MID_LEVEL_DESIGN-0027 | Requires authorised requester or authorised operational/audit role. | TEXT_UI-0003 | Migration submission controls shall be actionable only for an authenticated Authorised Requestor, and execution, artifact, and evidence views shall enforce the authorised requester, operations, or audit access model.
MID_LEVEL_DESIGN-0028 | Only the requester with cancellation permission, execution owner, or authorised operations role may request cancellation. | TEXT_UI-0004 | Cancellation controls and the cancellation confirmation dialog shall be available only to an execution owner, requester with explicit cancellation permission, or authorised operations user.
MID_LEVEL_DESIGN-0029 | Returns authorised immutable artifact manifest and signed/restricted retrieval references. | TEXT_UI-0005 | The execution status and artifact manifest screens shall display artifact retrieval actions only when the backend returns an authorised immutable manifest and signed or restricted retrieval reference.
MID_LEVEL_DESIGN-0035 | Reject before processing with controlled validation error; do not expose sensitive technical detail. | TEXT_UI-0006 | Submission, execution, artifact, evidence, and cancellation errors shall use controlled user-safe messages with trace ID, code, and message where supplied, without exposing secrets, credentials, internal diagnostics, or sensitive source details.
MID_LEVEL_DESIGN-0040 | Persisted states are Submitted, Ingesting, BaselineCapturing, Analysing, Planning, Transforming, Building, Remediating, Testing, Validating, Completed, CompletedWithWarnings, Failed, Cancelled, or TimedOut. | TEXT_UI-0007 | The execution status screen shall render the persisted migration state progression, including applicable phase states and exactly one terminal result where the execution is terminal.
MID_LEVEL_DESIGN-0051 | Completed, CompletedWithWarnings, Failed, Cancelled, or TimedOut. | TEXT_UI-0008 | The execution status screen shall show a prominent terminal-result badge and safe terminal outcome summary for Completed, CompletedWithWarnings, Failed, Cancelled, or TimedOut executions.
MID_LEVEL_DESIGN-0052 | All mandatory criteria pass and only profile-authorised non-blocking warnings remain. | TEXT_UI-0009 | For CompletedWithWarnings, the UI shall show only warnings authorised as non-blocking by the execution profile and shall state that mandatory technical checks passed.
MID_LEVEL_DESIGN-0053 | This state is not available for Assessment Only classifications lacking an explicitly approved autonomous migration recipe. | TEXT_UI-0010 | The UI shall not present CompletedWithWarnings for an Assessment Only execution unless the execution record confirms an explicitly approved autonomous migration recipe.
MID_LEVEL_DESIGN-0062 | Enforce approved requester, operator, auditor, and administrator policies; cancellation requires explicit permission. | TEXT_UI-0011 | The UI shall enforce backend-authorised role and permission outcomes for submission, status access, artifact access, evidence access, and cancellation, and shall not rely on client-side checks alone.
MID_LEVEL_DESIGN-0063 | Require Idempotency-Key for submission; atomically bind it to source fingerprint, commit, profile version, and request principal. | TEXT_UI-0012 | Migration submission shall include an idempotency key and correlation identifier, retain returned execution identity details, and present a controlled duplicate or idempotent-submission outcome when applicable.
MID_LEVEL_DESIGN-0064 | They cannot alter system prompts, allowed commands, model/provider choice, profile, package policy, validation rules, or security controls. | TEXT_UI-0013 | The submission UI shall permit selection only from approved execution profiles and immutable profile versions and shall not expose controls to alter prompts, commands, models, package policy, validation rules, or security controls.
MID_LEVEL_DESIGN-0067 | Observability/Audit must record execution identity, source fingerprint, state transitions, phase attempts, checkpoints, Codex calls, prompt/context identifiers and hashes, model/provider/endpoint, token usage, costs, diagnostics, patch fingerprints, validations, artifact publication, evidence publication, cleanup, and terminal decision. | TEXT_UI-0014 | The execution and evidence screens shall display authorised execution identity, correlation identifiers, source fingerprint, state and phase outcomes, checkpoints, findings, publication status, cleanup, and terminal-decision evidence using safe summaries.
MID_LEVEL_DESIGN-0074 | Cancellation stops new scheduling, persists cancellation request/state, propagates cancellation to workers and Codex CLI, terminates child processes after profile grace period, preserves the last safe checkpoint, and preserves cleanup/quarantine evidence. | TEXT_UI-0015 | The cancellation confirmation dialog shall explain that cancellation stops scheduling, terminates active work, preserves the last safe checkpoint, and records cleanup or quarantine evidence; after acceptance, the status screen shall show cancellation-request progress until terminal Cancelled.
MID_LEVEL_DESIGN-0078 | The Autonomous Migration Tool may generate data-migration artifacts only when authorised by the execution profile and Data-Domain Register. | TEXT_UI-0016 | Artifact views shall present schema or data-migration artifacts only when they are included in the authorised immutable artifact manifest and shall not offer execution or approval controls for them.
MID_LEVEL_DESIGN-0080 | Every artifact must identify source/target assumptions, transaction boundaries, rollback method, reconciliation rules, integrity hash, and required human approvals. | TEXT_UI-0017 | The artifact manifest screen shall display authorised artifact identity, type, name, integrity hash, access status, and available manifest metadata without allowing artifact metadata or approval requirements to be edited.
MID_LEVEL_DESIGN-0086 | Each execution receives a unique workspace identity with a read-only immutable input copy and a writable migration workspace. | TEXT_UI-0018 | The UI shall display execution identity and source integrity metadata supplied by the execution record but shall not expose workspace paths or provide direct workspace access.
MID_LEVEL_DESIGN-0088 | Secure cleanup removes temporary material, records results, and preserves only approved artifacts/evidence. | TEXT_UI-0019 | For terminal failures, cancellations, and timeouts, the execution and evidence views shall display authorised cleanup or quarantine evidence and last safe checkpoint references where available.
MID_LEVEL_DESIGN-0107 | Migration execution may be scheduled asynchronously through an approved queue. | TEXT_UI-0020 | After an accepted migration request, the UI shall show the execution in Submitted status and a neutral message that phase results will appear when scheduling begins.
MID_LEVEL_DESIGN-0109 | Only the Migration Orchestrator may transition state. | TEXT_UI-0021 | Refresh and polling on the execution status screen shall retrieve persisted server state without locally changing execution state, and the UI shall provide no state-transition override controls.
MID_LEVEL_DESIGN-0126 | Completed requires all profile-mandatory build, test, scan, package, baseline, contract, behaviour, artifact, evidence, and clean-workspace reproducibility checks to pass. | TEXT_UI-0022 | For Completed, the execution status screen shall state that all execution-profile-mandatory build, test, scan, package, baseline, contract, behaviour, artifact, evidence, and reproducibility checks passed.
MID_LEVEL_DESIGN-0128 | Failed applies to mandatory validation failure, policy rejection, unsupported controlled-failure criterion, retry exhaustion, stagnation, untrustworthy mandatory baseline, failed mandatory dependency provisioning, or other controlled failure. | TEXT_UI-0023 | For Failed executions, the UI shall show the safe terminal reason and any authorised recovery or governance finding without offering resume, approval, override, or uncontrolled retry actions.
MID_LEVEL_DESIGN-0129 | Cancelled applies only after authorised cancellation is persisted and active work is terminated, checkpointed, cleaned/quarantined, and evidenced. | TEXT_UI-0024 | The UI shall treat Cancelled as terminal only when returned by the persisted execution record and shall show authorised cancellation, checkpoint, cleanup or quarantine, and evidence information where available.
MID_LEVEL_DESIGN-0133 | Access is restricted by requester, operator, auditor, and service roles; artifact and evidence publication is protected by the single-publication lock. | TEXT_UI-0025 | Artifact and evidence retrieval actions shall remain hidden or disabled until authorised publication and access references are available, and the UI shall show a controlled unavailable message before publication completes.
MID_LEVEL_DESIGN-0134 | The Migration Request API/UI provides a user-facing source-selection and submission flow so users can provide code without manually calling the migration API. | TEXT_UI-0026 | The Migration Source Submission screen shall provide an authorised user-facing form to select a source provider, provide a valid source reference or approved upload, select an execution profile, optionally name requested artifacts, and start a migration without manually calling the API.
MID_LEVEL_DESIGN-0135 | The Source Acquisition Adapter acquires local-system upload, GitHub, Git bundle, or another approved provider source and normalises it into a common immutable source package/reference before ingestion. | TEXT_UI-0027 | The source submission UI shall offer only configured Local System, GitHub, Git bundle, and registered approved providers, render provider-specific inputs, and submit provider references for normalised source acquisition.
MID_LEVEL_DESIGN-0136 | Local-system code is transferred through the approved upload flow, while GitHub and other remote providers are fetched only through approved provider connections; the acquired source is converted into an immutable source package/reference. | TEXT_UI-0028 | Local System submission shall use an approved package upload reference and shall never request or transmit an arbitrary local filesystem path; remote providers shall use approved provider references and approved delegated connections or credential references.
MID_LEVEL_DESIGN-0137 | Each enabled source provider requires approved authentication/authorisation, immutable revision resolution, source-integrity validation, provider audit evidence, and controlled failure for inaccessible sources. | TEXT_UI-0029 | The submission UI shall validate enabled-provider eligibility, approved credential-reference selection, source reference, optional revision syntax, upload integrity status, and controlled inaccessible-source or authorisation errors without accepting raw credentials.
MID_LEVEL_DESIGN-0138 | Human users use the web-based Migration Request UI to select Local System, GitHub, or another enabled provider, while API/CI/CD integration remains available against the same backend migration contract. | TEXT_UI-0030 | The web-based Migration Source Submission screen shall support Local System, GitHub, and other enabled source selection through the standard migration request contract while preserving the same backend execution model used by API or CI/CD clients.
MID_LEVEL_DESIGN-0139 | Source-provider-specific acquisition is isolated behind the Source Acquisition Adapter; downstream discovery, migration, build, test, validation, artifact, evidence, and audit processing remains provider-agnostic. | TEXT_UI-0031 | Provider selection shall change only source-input fields and validation rules; execution status, phases, findings, artifacts, evidence, and audit presentation shall remain provider-agnostic after submission.