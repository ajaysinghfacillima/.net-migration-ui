# Frontend Component Specification

FrontendGeneration: InScope
ComponentId: 265a629d-5db6-482e-b17a-e2f68a13fb06
ComponentName: UI-App
ApplicationType: full_stack
Frontend stack: Not specified by the specification.
Module stack: Frontend framework and styling stack defined by the specification

## Compiled LLD / Component Spec
The following runtime contract is compiled from only the artifacts applicable to the current applicationType and component scope.

```json
{
  "ApplicationType": "full_stack",
  "GenerationRequired": true,
  "SkipReason": null,
  "ComponentId": "265a629d-5db6-482e-b17a-e2f68a13fb06",
  "Screens": [
    {
      "ScreenId": "SCR_001",
      "ScreenName": "Migration Source Submission",
      "RouteUrl": null,
      "MenuLabel": null,
      "NavigationGroup": null,
      "RelatedUseCaseIds": [
        "UC_001"
      ],
      "RelatedApiIds": [
        "API_001"
      ]
    },
    {
      "ScreenId": "SCR_002",
      "ScreenName": "Migration Execution Status",
      "RouteUrl": null,
      "MenuLabel": null,
      "NavigationGroup": null,
      "RelatedUseCaseIds": [
        "UC_002",
        "UC_003"
      ],
      "RelatedApiIds": [
        "API_002",
        "API_003"
      ]
    },
    {
      "ScreenId": "SCR_003",
      "ScreenName": "Migration Artifact Manifest",
      "RouteUrl": null,
      "MenuLabel": null,
      "NavigationGroup": null,
      "RelatedUseCaseIds": [
        "UC_004"
      ],
      "RelatedApiIds": [
        "API_004"
      ]
    },
    {
      "ScreenId": "SCR_004",
      "ScreenName": "Migration Evidence Manifest",
      "RouteUrl": null,
      "MenuLabel": null,
      "NavigationGroup": null,
      "RelatedUseCaseIds": [
        "UC_005"
      ],
      "RelatedApiIds": [
        "API_005"
      ]
    }
  ],
  "Routes": [],
  "Menu": [],
  "BackendIntegrationRelevant": true,
  "ApiIds": [
    "API_001",
    "API_002",
    "API_003",
    "API_004",
    "API_005"
  ],
  "UseCaseIds": [
    "UC_001",
    "UC_002",
    "UC_003",
    "UC_004",
    "UC_005"
  ],
  "Template": {
    "Source": "https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html",
    "Entries": [
      "e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html"
    ],
    "TextContent": "\u003C!DOCTYPE html\u003E\u003Chtml\u003E\u003Chead\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\n  \u003Cmeta charset=\u0022utf-8\u0022\u003E\n  \u003Cmeta name=\u0022viewport\u0022 content=\u0022width=device-width,initial-scale=1\u0022\u003E\n  \u003Ctitle\u003EAutonomous .NET 10 Migration Tool - UI\u003C/title\u003E\n  \u003Clink rel=\u0022preconnect\u0022 href=\u0022https://fonts.googleapis.com\u0022\u003E\n  \u003Clink rel=\u0022preconnect\u0022 href=\u0022https://fonts.gstatic.com\u0022 crossorigin=\u0022\u0022\u003E\n  \u003Clink href=\u0022https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700\u0026amp;display=swap\u0022 rel=\u0022stylesheet\u0022\u003E\n\n  \u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\n  \n\u003Cstyle data-grapesjs-inline=\u00221\u0022\u003E* { box-sizing: border-box; } body {margin: 0;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}:root{--primary-color:neutral blue primary;--secondary-color:neutral gray secondary;--bs-primary:neutral blue primary;--bs-secondary:neutral gray secondary;}body{font-family:Inter, system-ui, -apple-system, \u0022Segoe UI\u0022, sans-serif;--bs-body-font-family:Inter, system-ui, -apple-system, Segoe UI, sans-serif;}[data-theme=\u0022dark\u0022]{color-scheme:dark;background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgb(11, 18, 32);color:rgb(229, 231, 235);}[data-theme=\u0022dark\u0022] .card, [data-theme=\u0022dark\u0022] .modal-content{background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgb(17, 24, 39);border-top-color:rgba(255, 255, 255, 0.08);border-right-color:rgba(255, 255, 255, 0.08);border-bottom-color:rgba(255, 255, 255, 0.08);border-left-color:rgba(255, 255, 255, 0.08);}.cdx-navbar{position:sticky;top:0px;z-index:50;backdrop-filter:blur(8px);background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgba(255, 255, 255, 0.92);border-bottom-width:1px;border-bottom-style:solid;border-bottom-color:rgba(15, 23, 42, 0.08);}[data-theme=\u0022dark\u0022] .cdx-navbar{background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgba(15, 23, 42, 0.92);border-bottom-width:1px;border-bottom-style:solid;border-bottom-color:rgba(148, 163, 184, 0.2);}.cdx-navbar__list{list-style-position:initial;list-style-image:initial;list-style-type:none;margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;padding-top:0px;padding-right:0px;padding-bottom:0px;padding-left:0px;}.cdx-navbar--horizontal .cdx-navbar__list{display:flex;align-items:center;row-gap:0.75rem;column-gap:0.75rem;flex-wrap:wrap;}.cdx-navbar--vertical .cdx-navbar__list{display:flex;flex-direction:column;row-gap:0.25rem;column-gap:0.25rem;}.cdx-navbar li{position:relative;}.cdx-navbar__list button{border-top-width:medium;border-right-width:medium;border-bottom-width:medium;border-left-width:medium;border-top-style:none;border-right-style:none;border-bottom-style:none;border-left-style:none;border-top-color:currentcolor;border-right-color:currentcolor;border-bottom-color:currentcolor;border-left-color:currentcolor;border-image-source:none;border-image-slice:100%;border-image-width:1;border-image-outset:0;border-image-repeat:stretch;background-image:none;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:initial;padding-top:0.25rem;padding-right:0.5rem;padding-bottom:0.25rem;padding-left:0.5rem;border-top-left-radius:999px;border-top-right-radius:999px;border-bottom-right-radius:999px;border-bottom-left-radius:999px;font-size:0.875rem;cursor:pointer;color:inherit;}.cdx-navbar__list button:hover{background-color:rgba(15, 23, 42, 0.06);}[data-theme=\u0022dark\u0022] .cdx-navbar__list button:hover{background-color:rgba(148, 163, 184, 0.24);}#local_upload_dropzone{min-height:150px;cursor:pointer;}#iqp9m{box-shadow:rgba(0, 0, 0, 0.08) 0px 0px 30px;}#confirm_cancellation_button{background-color:rgb(220, 53, 69);border-top-color:rgb(220, 53, 69);border-right-color:rgb(220, 53, 69);border-bottom-color:rgb(220, 53, 69);border-left-color:rgb(220, 53, 69);}#i9quqf9{background-color:rgb(220, 53, 69);border-top-color:rgb(220, 53, 69);border-right-color:rgb(220, 53, 69);border-bottom-color:rgb(220, 53, 69);border-left-color:rgb(220, 53, 69);}\u003C/style\u003E\u003C/head\u003E\u003Cbody\u003E\u003Cbody\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cheader class=\u0022cdx-navbar px-3 py-2 d-flex align-items-center justify-content-between\u0022\u003E\u003Cdiv class=\u0022d-flex align-items-center gap-2\u0022\u003E\u003Ci class=\u0022bi bi-shield-lock fs-5\u0022\u003E\u003C/i\u003E\u003Cstrong\u003EAutonomous .NET 10 Migration Tool\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022d-flex align-items-center gap-2\u0022\u003E\u003Cnav class=\u0022cdx-navbar--horizontal\u0022\u003E\u003Cul class=\u0022cdx-navbar__list\u0022\u003E\u003Cli\u003E\u003Cspan\u003EMigrations\u003C/span\u003E\u003Cul\u003E\u003Cli\u003E\u003Cbutton type=\u0022button\u0022 data-action=\u0022navigate\u0022 data-target-screen=\u0022screen-SCR_002\u0022\u003EExecutions\u003C/button\u003E\u003C/li\u003E\u003Cli\u003E\u003Cbutton type=\u0022button\u0022 data-action=\u0022navigate\u0022 data-target-screen=\u0022screen-SCR_001\u0022\u003ENew Migration\u003C/button\u003E\u003C/li\u003E\u003C/ul\u003E\u003C/li\u003E\u003C/ul\u003E\u003C/nav\u003E\u003Cbutton type=\u0022button\u0022 data-role=\u0022theme-toggle\u0022 class=\u0022btn btn-outline-secondary btn-sm\u0022\u003E\u003Ci class=\u0022bi bi-moon\u0022\u003E\u003C/i\u003E\u003C/button\u003E\u003C/div\u003E\u003C/header\u003E\u003C/div\u003E\u003Cdiv id=\u0022codex-root\u0022\u003E\u003Csection id=\u0022screen-SCR_001\u0022 data-role=\u0022screen\u0022 data-screen-id=\u0022SCR_001\u0022 class=\u0022contact section light-background\u0022\u003E\u003Cdiv class=\u0022page-title dark-background\u0022\u003E\u003Cdiv class=\u0022container d-lg-flex justify-content-between align-items-center\u0022\u003E\u003Ch1 class=\u0022mb-2 mb-lg-0\u0022\u003ENew Migration\u003C/h1\u003E\u003Cnav id=\u0022nav_migrations_new\u0022 aria-label=\u0022Migration navigation\u0022 class=\u0022breadcrumbs\u0022\u003E\u003Col\u003E\u003Cli\u003E\u003Cspan\u003EMigrations\u003C/span\u003E\u003C/li\u003E\u003Cli class=\u0022current\u0022\u003ENew Migration\u003C/li\u003E\u003C/ol\u003E\u003C/nav\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022default\u0022\u003E\u003Cdiv data-aos=\u0022fade-up\u0022 class=\u0022container section-title\u0022\u003E\u003Ch2 id=\u0022migration_submission_heading\u0022\u003EMigration Source Submission\u003C/h2\u003E\u003Cp\u003EChoose an approved source and execution profile to create a migration request. Source packages, repository access, and policy checks are handled using approved references only.\u003C/p\u003E\u003C/div\u003E\u003Cdiv data-aos=\u0022fade-up\u0022 data-aos-delay=\u0022100\u0022 class=\u0022container\u0022\u003E\u003Cdiv class=\u0022row justify-content-center\u0022\u003E\u003Cdiv class=\u0022col-lg-9\u0022\u003E\u003Cdiv id=\u0022iqp9m\u0022 class=\u0022php-email-form\u0022\u003E\u003Cdiv class=\u0022d-flex align-items-start mb-4\u0022\u003E\u003Ci class=\u0022bi bi-shield-check me-3 fs-3\u0022\u003E\u003C/i\u003E\u003Cdiv\u003E\u003Ch4 class=\u0022mb-1\u0022\u003EAuthorised Requestor\u003C/h4\u003E\u003Cp class=\u0022mb-0\u0022\u003EYour submission is checked against the selected source provider and immutable execution-profile policy.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv id=\u0022source_policy_guidance\u0022 class=\u0022info-wrap mb-4\u0022\u003E\u003Cdiv class=\u0022info-item d-flex\u0022\u003E\u003Ci class=\u0022bi bi-info-circle flex-shrink-0\u0022\u003E\u003C/i\u003E\u003Cdiv\u003E\u003Ch3\u003ESource acquisition and policy guidance\u003C/h3\u003E\u003Cp\u003EDo not enter passwords, tokens, private keys, or local filesystem paths. Use approved uploaded-package, repository, and delegated connection references only.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cform id=\u0022migration_submission_form\u0022 novalidate=\u0022\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Clabel for=\u0022source_provider_selector\u0022 class=\u0022pb-2\u0022\u003ESource provider \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cselect id=\u0022source_provider_selector\u0022 name=\u0022source_provider\u0022 required class=\u0022form-control\u0022\u003E\u003Coption value=\u0022\u0022 selected\u003ESelect an enabled source provider\u003C/option\u003E\u003Coption value=\u0022local\u0022\u003ELocal System\u003C/option\u003E\u003Coption value=\u0022github\u0022\u003EGitHub\u003C/option\u003E\u003Coption value=\u0022bundle\u0022\u003EGit bundle\u003C/option\u003E\u003Coption value=\u0022approved\u0022\u003ERegistered approved provider\u003C/option\u003E\u003C/select\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOnly providers enabled for the selected execution profile can be submitted.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022local_source_panel\u0022 data-provider-panel=\u0022local\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Clabel for=\u0022local_upload_dropzone\u0022 class=\u0022pb-2\u0022\u003EApproved source package \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Clabel id=\u0022local_upload_dropzone\u0022 for=\u0022local_upload_input\u0022 class=\u0022form-control d-flex flex-column align-items-center justify-content-center text-center p-4\u0022\u003E\u003Ci class=\u0022bi bi-cloud-arrow-up fs-2 mb-2\u0022\u003E\u003C/i\u003E\u003Cstrong\u003EDrop an approved package here or browse to select\u003C/strong\u003E\u003Cspan class=\u0022mt-1\u0022\u003EConfigured file types, size limits, integrity metadata, and source policy checks apply.\u003C/span\u003E\u003C/label\u003E\u003Cinput id=\u0022local_upload_input\u0022 type=\u0022file\u0022 accept=\u0022.zip,.tar,.gz,.tgz\u0022 aria-describedby=\u0022local_upload_help\u0022 class=\u0022d-none\u0022/\u003E\u003Csmall id=\u0022local_upload_help\u0022 class=\u0022d-block mt-2\u0022\u003EAfter validation, this form stores an approved upload reference; no local path is collected.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022github_source_panel\u0022 data-provider-panel=\u0022github\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Clabel for=\u0022github_repository_reference\u0022 class=\u0022pb-2\u0022\u003EGitHub repository reference \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022github_repository_reference\u0022 name=\u0022github_repository_reference\u0022 placeholder=\u0022organisation/repository\u0022 aria-describedby=\u0022github_repository_help\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall id=\u0022github_repository_help\u0022 class=\u0022d-block mt-2\u0022\u003EEnter an approved repository reference, not a repository URL containing credentials.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6\u0022\u003E\u003Clabel for=\u0022source_revision_input\u0022 class=\u0022pb-2\u0022\u003ERevision\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022source_revision_input\u0022 name=\u0022source_revision\u0022 placeholder=\u0022Branch, tag, or commit\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOptional. Use a valid branch, tag, or commit reference.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6\u0022\u003E\u003Clabel for=\u0022credential_reference_selector\u0022 class=\u0022pb-2\u0022\u003EApproved connection \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cselect id=\u0022credential_reference_selector\u0022 name=\u0022credential_reference\u0022 class=\u0022form-control\u0022\u003E\u003Coption value=\u0022\u0022 selected\u003ESelect an approved connection\u003C/option\u003E\u003Coption value=\u0022github-enterprise-readonly\u0022\u003EGitHub Enterprise \u00B7 Read-only migration access\u003C/option\u003E\u003Coption value=\u0022github-org-connection\u0022\u003EGitHub Organisation \u00B7 Delegated connection\u003C/option\u003E\u003C/select\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003ECredentials are managed separately and are never displayed here.\u003C/small\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv id=\u0022bundle_source_panel\u0022 data-provider-panel=\u0022bundle\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Clabel for=\u0022git_bundle_reference\u0022 class=\u0022pb-2\u0022\u003EGit bundle reference \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022git_bundle_reference\u0022 name=\u0022git_bundle_reference\u0022 placeholder=\u0022Approved bundle reference\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EProvide the approved bundle reference configured for this provider.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022approved_source_panel\u0022 data-provider-panel=\u0022approved\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Clabel for=\u0022provider_source_reference_input\u0022 class=\u0022pb-2\u0022\u003EProvider-specific source reference \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022provider_source_reference_input\u0022 name=\u0022provider_source_reference\u0022 placeholder=\u0022Approved provider source reference\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOnly configuration-approved provider references and fields are accepted.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Chr class=\u0022my-1\u0022/\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-7\u0022\u003E\u003Clabel for=\u0022execution_profile_selector\u0022 class=\u0022pb-2\u0022\u003EExecution profile \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cselect id=\u0022execution_profile_selector\u0022 name=\u0022execution_profile\u0022 required class=\u0022form-control\u0022\u003E\u003Coption value=\u0022\u0022 selected\u003ESelect an approved execution profile\u003C/option\u003E\u003Coption value=\u0022standard\u0022\u003EStandard repository migration\u003C/option\u003E\u003Coption value=\u0022validated\u0022\u003EValidated source migration\u003C/option\u003E\u003Coption value=\u0022archival\u0022\u003EArchive migration\u003C/option\u003E\u003C/select\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EProfiles are supplied by the approved Recipe and Policy Catalogue.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-5\u0022\u003E\u003Clabel for=\u0022execution_profile_version_display\u0022 class=\u0022pb-2\u0022\u003EImmutable profile version\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022execution_profile_version_display\u0022 value=\u0022Select a profile to resolve\u0022 readonly=\u0022\u0022 aria-readonly=\u0022true\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EThe applicable version is resolved after profile selection.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Clabel for=\u0022requested_artifact_name_input\u0022 class=\u0022pb-2\u0022\u003ERequested artifact name\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022requested_artifact_name_input\u0022 name=\u0022requested_artifact_name\u0022 placeholder=\u0022Optional artifact name\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOptional. If supplied, the name must meet configured naming restrictions.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022submission_error_summary\u0022 role=\u0022alert\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Cdiv class=\u0022error-message d-block\u0022\u003EReview the highlighted source and execution-profile fields. Do not include credentials or sensitive repository details in this form.\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Cdiv id=\u0022submission_confirmation\u0022 role=\u0022status\u0022 class=\u0022sent-message d-none\u0022\u003E\n                    Migration request accepted in Submitted state. Execution details will be available when a destination screen is defined.\n                  \u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12 d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-3 pt-2\u0022\u003E\u003Cbutton id=\u0022clear_submission_form_button\u0022 type=\u0022button\u0022 data-action=\u0022clear-form\u0022 class=\u0022btn btn-outline-secondary\u0022\u003EClear Form\u003C/button\u003E\u003Cbutton id=\u0022start_migration_button\u0022 type=\u0022submit\u0022 disabled\u003EStart Migration \u003Ci class=\u0022bi bi-arrow-right ms-1\u0022\u003E\u003C/i\u003E\u003C/button\u003E\u003C/div\u003E\u003C/div\u003E\u003C/form\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022empty\u0022 class=\u0022d-none\u0022\u003E\u003Cdiv class=\u0022container\u0022\u003E\u003Cdiv class=\u0022info-wrap\u0022\u003E\u003Cdiv class=\u0022info-item d-flex\u0022\u003E\u003Ci class=\u0022bi bi-info-circle flex-shrink-0\u0022\u003E\u003C/i\u003E\u003Cdiv\u003E\u003Ch3\u003ENo enabled migration options\u003C/h3\u003E\u003Cp\u003ENo additional source providers or execution profiles are currently enabled for your account. Submission is unavailable until an approved option is assigned.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022loading\u0022 class=\u0022d-none\u0022\u003E\u003Cdiv class=\u0022container\u0022\u003E\u003Cdiv class=\u0022php-email-form\u0022\u003E\u003Cdiv class=\u0022loading d-block\u0022\u003ELoading enabled source providers, connections, and execution profiles\u2026\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022error\u0022 class=\u0022d-none\u0022\u003E\u003Cdiv class=\u0022container\u0022\u003E\u003Cdiv class=\u0022php-email-form\u0022\u003E\u003Cdiv class=\u0022error-message d-block\u0022\u003EWe could not prepare this migration submission. Verify your authorised access and approved source references, then try again. Trace ID: TRC-7A41C9\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/section\u003E\u003Csection id=\u0022screen-SCR_002\u0022 data-role=\u0022screen\u0022 data-screen-id=\u0022SCR_002\u0022 class=\u0022section\u0022\u003E\u003Cdiv class=\u0022page-title dark-background\u0022\u003E\u003Cdiv class=\u0022container d-lg-flex justify-content-between align-items-center\u0022\u003E\u003Cdiv\u003E\u003Cp id=\u0022migration_executions_nav\u0022 class=\u0022mb-1 small\u0022\u003EMigrations \u003Ci class=\u0022bi bi-chevron-right px-1\u0022\u003E\u003C/i\u003E Executions\u003C/p\u003E\u003Ch1 id=\u0022execution_header\u0022 class=\u0022mb-2 mb-lg-0\u0022\u003EMigration execution status\u003C/h1\u003E\u003C/div\u003E\u003Cbutton id=\u0022refresh_execution_status_button\u0022 type=\u0022button\u0022 data-action=\u0022refresh-status\u0022 class=\u0022btn btn-outline-light mt-3 mt-lg-0\u0022\u003E\u003Ci class=\u0022bi bi-arrow-clockwise me-1\u0022\u003E\u003C/i\u003E Refresh status\n      \u003C/button\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022default\u0022 class=\u0022container\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-12\u0022\u003E\u003Cdiv class=\u0022portfolio-info\u0022\u003E\u003Cdiv class=\u0022d-flex flex-column flex-lg-row justify-content-between align-items-lg-start gap-3\u0022\u003E\u003Cdiv\u003E\u003Cp class=\u0022mb-1 text-uppercase small\u0022\u003EExecution ID\u003C/p\u003E\u003Ch3 id=\u0022execution_id\u0022 class=\u0022mb-2\u0022\u003EMIG-2025-0418-8F2C\u003C/h3\u003E\u003Cp class=\u0022mb-0\u0022\u003E\u003Cstrong\u003EState version:\u003C/strong\u003E 18 \u00A0 \u003Cstrong\u003ELast updated:\u003C/strong\u003E 18 Apr 2025, 14:42 UTC\u003C/p\u003E\u003C/div\u003E\u003Cdiv class=\u0022text-lg-end\u0022\u003E\u003Cspan id=\u0022execution_status_badge\u0022 class=\u0022badge text-bg-warning px-3 py-2\u0022\u003ECompleted with warnings\u003C/span\u003E\u003Cdiv class=\u0022mt-2\u0022\u003E\u003Cspan id=\u0022terminal_result_badge\u0022 class=\u0022badge text-bg-dark px-3 py-2\u0022\u003ETerminal result: CompletedWithWarnings\u003C/span\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Chr/\u003E\u003Cp class=\u0022mb-0 small\u0022\u003E\u003Ci class=\u0022bi bi-shield-lock me-1\u0022\u003E\u003C/i\u003ETechnical execution status only. This screen does not grant business, UAT, security-risk, operational, release, or production approval.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-12\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv id=\u0022source_summary_panel\u0022 class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-git me-2\u0022\u003E\u003C/i\u003ESource summary\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003EProvider\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022source_provider_value\u0022\u003EGitHub Enterprise\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003EReference\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022source_reference_value\u0022\u003Eplatform/payments-api\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ERequested / resolved\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022source_revision_values\u0022\u003Erelease/2025.04 / 7af3c9d1e4b8\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ERepository fingerprint\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022repository_fingerprint_value\u0022\u003Esha256:9c72\u20264e1a\u003C/span\u003E\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv id=\u0022execution_profile_summary\u0022 class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-sliders me-2\u0022\u003E\u003C/i\u003EExecution profile\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003EProfile / version\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022execution_profile_values\u0022\u003EEP-MODERNIZE-JAVA / 3.4.1\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003EAcquisition\u003C/strong\u003E\u003Cbr/\u003EVerified \u00B7 18 Apr 2025, 14:11 UTC\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003EInput commit\u003C/strong\u003E\u003Cbr/\u003E7af3c9d1e4b8\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-diagram-3 me-2\u0022\u003E\u003C/i\u003EExecution identity\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003ECorrelation / trace ID\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022correlation_id_value\u0022\u003Etrc-7d1a54c9-8ce2\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ECreated\u003C/strong\u003E\u003Cbr/\u003E18 Apr 2025, 14:08 UTC\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ERetry lineage\u003C/strong\u003E\u003Cbr/\u003EInitial execution\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv id=\u0022technical_completion_summary\u0022 class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-check2-circle me-2\u0022\u003E\u003C/i\u003ETechnical completion\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003ERequired checks\u003C/strong\u003E\u003Cbr/\u003EPassed\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ENon-blocking warnings\u003C/strong\u003E\u003Cbr/\u003E2 profile-authorised\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ELast safe checkpoint\u003C/strong\u003E\u003Cbr/\u003Echkpt-validate-018\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-12\u0022\u003E\u003Cdiv id=\u0022execution_timeline\u0022 class=\u0022portfolio-info\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-signpost-split me-2\u0022\u003E\u003C/i\u003EExecution progression\u003C/h3\u003E\u003Cdiv class=\u0022row gy-3 text-center\u0022\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003ESubmitted\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EIngesting\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EAnalysing\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EPlanning\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003ETransforming\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EBuil"
  }
}
```

## Scoped Screens
| LLD ID | Screen ID | Route | Menu Label | Navigation Group | Source |
|---|---|---|---|---|---|
| LLD-0001 | SCR_001 | Not specified | Not specified | Not specified | action-catalog.json.frontendScreens + frontend_screen detail |
| LLD-0002 | SCR_002 | Not specified | Not specified | Not specified | action-catalog.json.frontendScreens + frontend_screen detail |
| LLD-0003 | SCR_003 | Not specified | Not specified | Not specified | action-catalog.json.frontendScreens + frontend_screen detail |
| LLD-0004 | SCR_004 | Not specified | Not specified | Not specified | action-catalog.json.frontendScreens + frontend_screen detail |

## API Integration
| API ID | Source | Detail Loaded |
|---|---|---|
| API_001 | frontendBackendMappings/component scope | yes |
| API_002 | frontendBackendMappings/component scope | yes |
| API_003 | frontendBackendMappings/component scope | yes |
| API_004 | frontendBackendMappings/component scope | yes |
| API_005 | frontendBackendMappings/component scope | yes |

## Canonical Screen Behavior Contracts
```json
[
  {
    "ItemId": "SCR_001",
    "ItemKind": "frontend_screen",
    "Detail": {
      "screenId": "SCR_001",
      "screenName": "Migration Source Submission",
      "routeUrl": "/migrations/new",
      "purpose": "Allows an authorised requestor to select an enabled migration source provider, supply the source reference and provider-specific details, select an approved execution profile, and create a migration execution.",
      "userRoleAccess": [
        "Authorised Requestor"
      ],
      "uiComponents": [
        "Page heading and migration guidance",
        "Source provider selector",
        "Conditional local upload drop zone and file picker",
        "Conditional GitHub repository source form",
        "Conditional Git bundle source form",
        "Conditional registered provider source form",
        "Execution profile selector",
        "Requested artifact name input",
        "Submission summary panel",
        "Start Migration submit button",
        "Cancel button",
        "Inline validation summary",
        "Accessible error alert region"
      ],
      "inputFields": [
        {
          "name": "source.type",
          "type": "select",
          "required": true
        },
        {
          "name": "source.provider",
          "type": "select",
          "required": true
        },
        {
          "name": "source.reference",
          "type": "file-or-text",
          "required": true
        },
        {
          "name": "source.revision",
          "type": "text",
          "required": false
        },
        {
          "name": "source.credentialReference",
          "type": "select",
          "required": false
        },
        {
          "name": "inputCommit",
          "type": "text",
          "required": false
        },
        {
          "name": "executionProfileId",
          "type": "select",
          "required": true
        },
        {
          "name": "executionProfileVersion",
          "type": "select",
          "required": true
        },
        {
          "name": "requestedArtifactName",
          "type": "text",
          "required": false
        }
      ],
      "fieldValidations": [
        "source.type must be one of the source types enabled by the selected execution profile, including localUpload, github, gitBundle, or another registered provider type.",
        "source.provider is required and must be enabled for the selected source type and execution profile.",
        "For localUpload, the browser-selected package must first be transferred through the API_006 local-upload acquisition flow. That flow validates the package type, size, policy, and integrity metadata and returns an immutable upload artifact reference that is assigned to source.reference before API_001 is submitted; arbitrary client filesystem paths are not accepted.",
        "For github, source.reference must be a valid approved repository reference accessible through the selected approved GitHub connection.",
        "For gitBundle, source.reference must identify an approved Git bundle upload or reference.",
        "For another registered provider, source.reference must satisfy the selected provider adapter reference format.",
        "source.revision is optional, but when supplied must be valid for the selected provider as a branch, tag, commit, version, or immutable revision.",
        "inputCommit, when supplied, must be a valid source commit or revision identifier and must not conflict with the resolved provider revision.",
        "source.credentialReference is required when the selected provider requires a pre-authorised delegated connection or approved secret reference; raw credentials, tokens, private keys, and passwords must not be entered.",
        "executionProfileId and executionProfileVersion must identify an approved compatible immutable execution profile.",
        "requestedArtifactName, if provided, must be non-empty after trimming; artifact naming policy is server-defined by approved configuration.",
        "All validation errors must be shown next to the relevant field and in the validation summary without exposing secrets or internal technical details."
      ],
      "buttonsActions": [
        "Start Migration: validate visible fields, ensure a selected local upload has completed the API_006 pre-submission acquisition flow, construct the API_001 request payload, submit with an idempotency key and correlation identifier, and disable duplicate submission while the request is pending.",
        "Cancel: discard unsaved form state after confirmation when any field has been populated, then remain on the current screen without creating an execution.",
        "Remove Upload: clear the selected local upload and associated source reference.",
        "Change Source Provider: clear provider-specific fields that are invalid for the newly selected source type and provider.",
        "Retry Submission: after a retryable submission failure, resubmit the unchanged request using the original idempotency key only after explicit user action."
      ],
      "apiCallsRequired": [
        "API_007 - GET /api/migration-config/submission-options to load enabled and authorised source providers, safe credential-reference display options, and approved immutable execution-profile/version options.",
        "API_006 - POST /api/migration-sources/local-uploads for a browser-selected local package; validate configured type, size, source policy and integrity and return the immutable sourceReference assigned to source.reference.",
        "API_001 - POST /api/migrations to create a migration execution from the selected immutable source reference and approved execution profile."
      ],
      "requestPayloadForEachApi": [
        {
          "apiId": "API_007",
          "payload": {}
        },
        {
          "apiId": "API_006",
          "payload": {
            "file": "{{browserSelectedLocalPackage}}"
          }
        },
        {
          "apiId": "API_001",
          "payload": {
            "source": {
              "type": "github",
              "provider": "github",
              "reference": "https://github.com/approved-organisation/legacy-application",
              "revision": "main",
              "credentialReference": "github-connection-reference"
            },
            "inputCommit": "optional-resolved-or-supplied-commit",
            "executionProfileId": "approved-profile-id",
            "executionProfileVersion": "approved-profile-version",
            "requestedArtifactName": "optional-migration-artifact-name"
          }
        }
      ],
      "responseHandling": "On HTTP 201, store executionId, state, repositoryFingerprint, idempotencyKey, and traceId from the response; clear the submitted draft; announce successful submission; and automatically navigate to /migrations/{executionId}. For HTTP 400, map field-level validation details to the form and retain all non-secret input. For HTTP 401 or 403, show an access-denied message and do not expose source or policy details. For HTTP 409, show that an equivalent or duplicate migration submission already exists and, when an execution identifier is provided by the controlled error details, offer navigation to that execution. For HTTP 500 or network failures, show a user-safe failure message with the traceId or correlation identifier, retain the form for correction or retry, and do not reveal technical diagnostics.",
      "stateManagement": "Maintain local screen state for selected source type, provider, upload metadata or provider reference, optional revision, credential reference selection, selected execution profile and version, requested artifact name, field validation state, submission status, idempotency key, and correlation identifier. Reset provider-specific state when the source type or provider changes. Do not store file contents, raw credentials, access tokens, private keys, or secret values in browser persistence. Retain non-secret draft values only in memory for the active browser session.",
      "loadingBehavior": "Show a page-level loading indicator while authorised screen bootstrap configuration, including enabled source providers and execution profile options, is being prepared. During local-upload acquisition, show upload progress and prevent Start Migration until the immutable upload artifact reference is available. During submission, disable Start Migration and source/profile inputs, show a progress indicator labelled \u0022Creating migration execution\u0022, preserve the entered values in memory, and prevent duplicate requests. Do not indicate that migration processing has completed; a successful submission only confirms that an execution was created.",
      "errorBehavior": "Display validation errors inline and in a focusable validation summary. Show API and network errors in an assertive accessible alert region with a user-safe explanation and correlation or trace identifier where supplied. Never display credentials, tokens, repository secrets, raw server diagnostics, stack traces, internal policy details, or provider authentication details. Keep retry available only for retryable failures and require explicit user action.",
      "emptyStateBehavior": "When no enabled source providers or no approved execution profiles are available, show a controlled empty state explaining that migration submission cannot be started with the current access and configuration. Hide the Start Migration button and direct the user to contact an authorised operations or platform administrator using the approved support route.",
      "successMessage": "Migration execution created successfully. Redirecting to execution status.",
      "navigationRules": [
        "Expose this screen in the Migrations navigation menu as New Migration.",
        "Navigate to /migrations/{executionId} automatically after API_001 returns HTTP 201.",
        "Cancel discards the unsaved form state after confirmation when required and remains on /migrations/new without creating an execution.",
        "Do not navigate away after validation, authorisation, duplicate, or transient submission errors; preserve valid non-secret form state.",
        "Direct navigation to /migrations/new requires authenticated authorised access."
      ],
      "permissionRules": [
        "Only users assigned the Authorised Requestor role may view and submit this screen.",
        "The client must not treat UI role visibility as sufficient authorisation; API_001 enforces server-side authentication and authorisation.",
        "Source providers, repository connections, credential references, and execution profiles displayed to the user must be restricted to those enabled and authorised for that requestor.",
        "Raw provider credentials, tokens, private keys, passwords, production credentials, and secret values must never be accepted, displayed, persisted, or sent in the request payload.",
        "The screen must not provide source selections or profiles that bypass source-acquisition, source-submission, package, security, or execution-profile policy controls."
      ],
      "responsiveBehavior": "Use a single-column form on small screens and a two-column layout for source details and execution profile details on tablet and desktop widths. The upload drop zone remains fully usable through the file picker on touch and keyboard-only devices. Validation summary, alerts, and submit controls remain visible without horizontal scrolling, and actions stack vertically on narrow viewports.",
      "accessibilityRequirements": [
        "Use semantic form controls with persistent visible labels; do not use placeholder text as the only label.",
        "Associate every field, help text, required indicator, and validation message programmatically using label, aria-describedby, and aria-invalid where applicable.",
        "Make the source provider selector dynamically reveal conditional fields while moving focus only when necessary and announcing changed requirements to screen readers.",
        "Ensure the upload control supports keyboard activation, screen-reader instructions, drag-and-drop alternatives, and a clear selected-file name.",
        "Provide a keyboard-operable validation summary that links to invalid fields and receives focus after failed submission.",
        "Use an aria-live polite region for loading and successful submission updates and an assertive alert region for submission errors.",
        "Maintain visible focus indicators, logical tab order, sufficient colour contrast, and non-colour error indicators.",
        "Ensure disabled controls communicate their disabled state and provide explanatory text when submission is unavailable.",
        "Do not expose secret values, credential references beyond their safe display name, or sensitive technical details to assistive technologies or browser-visible error content."
      ]
    }
  },
  {
    "ItemId": "SCR_002",
    "ItemKind": "frontend_screen",
    "Detail": {
      "screenId": "SCR_002",
      "screenName": "Migration Execution Status",
      "routeUrl": "/migrations/{executionId}",
      "purpose": "Display the authorised migration execution state, phase outcomes, findings, terminal result, artifact and evidence availability, and permitted execution actions for a selected migration execution.",
      "userRoleAccess": [
        "Authorised Requestor",
        "Authorised Operations Role",
        "Authorised Audit Role"
      ],
      "uiComponents": [
        "Execution summary header with execution ID, current state, terminal result, and last updated timestamp",
        "Phase progress timeline for Submitted, Ingesting, BaselineCapturing, Analysing, Planning, Transforming, Building, Remediating, Testing, and Validating",
        "Terminal-state panel for Completed, CompletedWithWarnings, Failed, Cancelled, or TimedOut",
        "Execution metadata panel for repository fingerprint, input commit where available, execution profile ID and version, correlation or trace ID, and execution timestamps",
        "Phase outcomes table with phase name, status, attempt, start time, completion time, and outcome summary",
        "Findings panel grouped by severity and disposition",
        "Artifact reference section with View Artifacts action when authorised and artifacts are available",
        "Evidence reference section with View Evidence action when authorised and evidence is available",
        "Cancellation panel with cancellation reason input and Cancel Execution action when cancellation is permitted",
        "Refresh status action",
        "User-safe error alert with support correlation identifier when available",
        "Loading skeleton for execution summary, phase timeline, and findings"
      ],
      "inputFields": [
        {
          "name": "executionId",
          "type": "route_parameter",
          "required": true
        },
        {
          "name": "cancellationReason",
          "type": "textarea",
          "required": true
        }
      ],
      "fieldValidations": [
        "executionId must be present in the route and be a valid execution identifier before loading the screen.",
        "cancellationReason is required, must contain meaningful non-whitespace text after trimming, and must not exceed 2000 characters.",
        "Cancellation submission is available only when the execution is non-terminal and the current user has cancellation permission.",
        "The screen must not expose secrets, raw provider credentials, sensitive source content, or restricted technical diagnostics."
      ],
      "buttonsActions": [
        "Refresh Status: reload the execution state, phase outcomes, findings, artifact references, and evidence reference using API_002.",
        "Cancel Execution: submit an authorised cancellation request using API_003 after user confirmation; require a meaningful cancellation reason, trim it, and send it as the required reason value.",
        "View Artifacts: available only to Authorised Requestor, Authorised Operations Role, and Authorised Audit Role; navigate to /migrations/{executionId}/artifacts when an authorised artifact reference is available.",
        "View Evidence: available only to Authorised Requestor, Authorised Operations Role, and Authorised Audit Role; navigate to /migrations/{executionId}/evidence when an authorised evidence reference is available."
      ],
      "apiCallsRequired": [
        "API_002 - GET /api/migrations/{executionId} on initial screen load, route executionId change, and manual refresh.",
        "API_003 - POST /api/migrations/{executionId}/cancel when an authorised user confirms cancellation of a non-terminal execution."
      ],
      "requestPayloadForEachApi": [
        {
          "apiId": "API_002",
          "payload": {}
        },
        {
          "apiId": "API_003",
          "payload": {
            "reason": "{{trimmedCancellationReason}}"
          }
        }
      ],
      "responseHandling": "For API_002, bind the authorised execution response to the summary, phase timeline, findings, terminal result, artifact reference, and evidence reference sections. Render status using the persisted migration states Submitted, Ingesting, BaselineCapturing, Analysing, Planning, Transforming, Building, Remediating, Testing, Validating, Completed, CompletedWithWarnings, Failed, Cancelled, and TimedOut. For API_003, show cancellation-request acknowledgement, disable repeated cancellation submission, retain the submitted reason locally, and refresh execution status. Continue status refresh while cancellation is being processed or while the execution is active. Do not represent technical completion as business, UAT, security-risk, operational, release, or production approval.",
      "stateManagement": "Maintain route-scoped execution state keyed by executionId, including execution details, phase outcomes, findings, loading status, refresh status, cancellation request status, cancellation reason, error summary, and correlation identifier. Clear execution-specific state when executionId changes. Preserve the latest successfully loaded execution details if a refresh fails, while marking them as potentially stale.",
      "loadingBehavior": "On initial load and executionId changes, show a page-level loading skeleton. On manual refresh, retain current content and show an inline refresh indicator. While a cancellation request is being submitted, disable the Cancel Execution action and show a cancellation-in-progress indicator. Automatic polling is not enabled until an approved refresh policy defines the interval, eligibility, failure and backoff behaviour, and governing configuration; manual refresh remains available. Stop any approved automatic refresh when a terminal state is received or the user leaves the screen.",
      "errorBehavior": "For unauthenticated or unauthorised responses, show an access-denied message and do not reveal execution details. For not found responses, show that the execution is unavailable or inaccessible. For validation or conflict responses during cancellation, show the returned user-safe message and refresh status because the execution may already be terminal. For other failures, show a clear non-sensitive error message, any supplied trace or correlation identifier, and a Retry action. Log technical details only through authorised observability channels.",
      "emptyStateBehavior": "If API_002 returns an authorised execution with no findings, display \u0027No findings recorded\u0027. If no artifact or evidence reference is available, display that the item is not currently available and hide its navigation action. If phase outcomes are not yet available for an early execution state, display that phase results will appear as execution progresses.",
      "successMessage": "Cancellation request submitted successfully. The execution status will update when controlled termination processing completes.",
      "navigationRules": [
        "After successful submission on SCR_001, automatically navigate to /migrations/{executionId}.",
        "SCR_002 supports authorised deep-link access to /migrations/{executionId}; no unparameterized executions-list route is defined in the catalog.",
        "View Artifacts navigates to /migrations/{executionId}/artifacts only for Authorised Requestor, Authorised Operations Role, or Authorised Audit Role when the API_002 response exposes an authorised artifact reference.",
        "View Evidence navigates to /migrations/{executionId}/evidence only for Authorised Requestor, Authorised Operations Role, or Authorised Audit Role when the API_002 response exposes an authorised evidence reference.",
        "Do not redirect a user away from a terminal execution; retain terminal result, findings, and authorised references for review.",
        "If the execution is inaccessible, unavailable, or the route parameter is invalid, do not navigate to artifact or evidence routes."
      ],
      "permissionRules": [
        "Authorised Requestor may view executions they are authorised to access.",
        "Execution Owner may request cancellation when cancellation permission is granted, but Execution Owner status access is not granted by ownership alone; API_002 viewing requires authorised requester access or an authorised operational or audit role.",
        "Authorised Operations Role may view authorised execution details and request cancellation for non-terminal executions when cancellation permission is granted.",
        "Authorised Audit Role may view authorised execution state, phase outcomes, findings, artifact references, and evidence references but must not be shown the Cancel Execution action unless separately granted cancellation permission.",
        "Cancel Execution must be hidden or disabled for Completed, CompletedWithWarnings, Failed, Cancelled, and TimedOut executions.",
        "View Artifacts and View Evidence must be hidden for Execution Owner because SCR_003 and SCR_004 do not grant that role access.",
        "Artifact and evidence links must be rendered only for Authorised Requestor, Authorised Operations Role, and Authorised Audit Role when the response provides authorised retrieval references; client-side visibility does not replace backend authorisation.",
        "The screen must enforce route-level access and must not rely solely on navigation-menu visibility."
      ],
      "responsiveBehavior": "Preserve approved existing responsive behaviour. Supported screen sizes, devices, browsers, responsive layout requirements, and any changes to the existing user interface are to be confirmed during discovery and require approval where they change approved behaviour.",
      "accessibilityRequirements": [
        "Use semantic page landmarks, a single descriptive page heading, and headings for summary, phases, findings, artifacts, evidence, and actions.",
        "Provide accessible names, instructions, and error descriptions for the cancellation reason field and cancellation confirmation controls.",
        "Expose state changes, refresh completion, cancellation acknowledgement, loading state, and errors through appropriate ARIA live regions without excessive announcements.",
        "Ensure status is communicated by text in addition to colour, icon, or badge styling.",
        "Support complete keyboard navigation, visible focus indicators, logical focus order, and keyboard activation for all actions and links.",
        "Move focus to the error summary after a failed submission when appropriate, and return focus to the initiating control after transient notifications.",
        "Use accessible tables for phase outcomes and findings, including captions, column headers, sortable-state announcements where sorting is provided, and responsive alternatives for narrow screens.",
        "Ensure sufficient contrast and do not reveal sensitive technical details in visible error messages, labels, tooltips, or client-side logs."
      ]
    }
  },
  {
    "ItemId": "SCR_003",
    "ItemKind": "frontend_screen",
    "Detail": {
      "screenId": "SCR_003",
      "screenName": "Migration Artifact Manifest",
      "routeUrl": "/migrations/{executionId}/artifacts",
      "purpose": "Displays the authorised immutable migration artifact manifest and restricted retrieval references for a migration execution.",
      "userRoleAccess": [
        "Authorised Requestor",
        "Authorised Operations Role",
        "Authorised Audit Role"
      ],
      "uiComponents": [
        "Page header with execution identifier",
        "Breadcrumb navigation",
        "Artifact manifest summary",
        "Immutable artifact manifest table",
        "Artifact integrity and metadata display",
        "Restricted retrieval-reference actions",
        "Access-denied panel",
        "Loading indicator",
        "Error alert with correlation reference",
        "Empty-state panel"
      ],
      "inputFields": [
        {
          "name": "executionId",
          "type": "route parameter string",
          "required": true
        }
      ],
      "fieldValidations": [
        "executionId must be present in the route.",
        "executionId must be a valid migration execution identifier format before loading the manifest.",
        "The user must be authorised to view artifacts for the specified execution.",
        "Artifact retrieval references must be rendered only when supplied by the authorised API response.",
        "The screen must not expose secret values, unrestricted storage locations, or unauthorised artifact content."
      ],
      "buttonsActions": [
        "View an authorised artifact using its signed or restricted retrieval reference when available.",
        "Return to the Migration Execution Status screen.",
        "Navigate to the Migration Evidence Manifest screen when evidence navigation is available.",
        "Retry loading the artifact manifest after a transient error."
      ],
      "apiCallsRequired": [
        "API_004 - GET /api/migrations/{executionId}/artifacts"
      ],
      "requestPayloadForEachApi": [
        {
          "apiId": "API_004",
          "payload": {}
        }
      ],
      "responseHandling": "On a successful API_004 response, store and display the immutable artifact manifest, including available artifact metadata, integrity information, and authorised signed or restricted retrieval references. Render retrieval actions only for references returned to the current authorised user. Treat returned artifact data as read-only. If access is denied, do not display manifest details or retrieval references. Preserve any API-supplied trace or correlation identifier for support-facing errors without exposing technical diagnostics.",
      "stateManagement": "Use route-derived executionId as the screen key. Maintain local screen state for manifest data, loading status, error state, access status, and retry count. Clear prior manifest state when executionId changes. Do not persist signed or restricted retrieval references beyond the active browser session or reuse them after expiry.",
      "loadingBehavior": "Show a page-level loading indicator while API_004 is in progress. Disable retrieval actions until the manifest has loaded. On retry, retain the previous error context and replace it only after a successful response.",
      "errorBehavior": "For validation, authentication, authorisation, not-found, or server errors, show a clear user-safe message and any supplied correlation reference. Do not expose stack traces, storage paths, credentials, tokens, signed URL query values, or other sensitive technical information. Offer retry only for retryable loading failures. Display an access-denied view for 401 or 403 responses and a not-found view for 404 responses.",
      "emptyStateBehavior": "If the authorised execution has no published artifacts, display an empty-state message explaining that no immutable migration artifacts are currently available for this execution and provide navigation back to execution status. Do not treat an empty manifest as a successful artifact retrieval action.",
      "successMessage": "Artifact manifest loaded successfully.",
      "navigationRules": [
        "This screen is opened from the View Artifacts action on Migration Execution Status for the selected execution.",
        "Use /migrations/{executionId}/artifacts as the deep-link route.",
        "Back navigation returns to /migrations/{executionId}.",
        "Evidence navigation, when shown, uses /migrations/{executionId}/evidence.",
        "The screen is not displayed as a navigation-bar menu item."
      ],
      "permissionRules": [
        "Allow access only to an Authorised Requestor with permission for the requested execution, an Authorised Operations Role, or an Authorised Audit Role.",
        "Enforce authorisation through API_004; client-side role checks are supplementary only.",
        "Do not render or activate artifact retrieval references unless returned by API_004 for the current principal.",
        "Deny access when the execution is outside the requestor\u0027s authorised scope or the caller lacks operations or audit access.",
        "Audit-restricted users may view only the manifest metadata and retrieval references permitted by the backend authorisation decision."
      ],
      "responsiveBehavior": "Use a responsive table that preserves artifact name, type, integrity status, creation metadata, and retrieval action visibility. On narrow screens, render each artifact as a labelled stacked card or allow horizontal table scrolling without losing headers. Keep primary navigation and retrieval actions keyboard accessible at all supported viewport sizes.",
      "accessibilityRequirements": [
        "Use semantic page headings, landmarks, and a descriptive page title containing the execution context.",
        "Provide an accessible table with captions, column headers, row labels, and programmatic relationships between artifact metadata and actions.",
        "Ensure all buttons and retrieval links have descriptive accessible names that identify the relevant artifact.",
        "Support complete keyboard navigation, visible focus indicators, logical focus order, and keyboard activation of actions.",
        "Announce loading, success, empty, access-denied, and error states through appropriate accessible status messaging.",
        "Associate error messages and validation feedback with the relevant route or page context.",
        "Do not rely on colour alone to communicate artifact integrity, availability, warning, or error status.",
        "Maintain applicable approved contrast, screen-reader compatibility, responsive behaviour, and browser support requirements."
      ]
    }
  },
  {
    "ItemId": "SCR_004",
    "ItemKind": "frontend_screen",
    "Detail": {
      "screenId": "SCR_004",
      "screenName": "Migration Evidence Manifest",
      "routeUrl": "/migrations/{executionId}/evidence",
      "purpose": "Display the authorised evidence manifest and integrity hashes for a migration execution.",
      "userRoleAccess": [
        "Authorised Requestor",
        "Authorised Operations Role",
        "Authorised Audit Role"
      ],
      "uiComponents": [
        "Page header with execution identifier and breadcrumb navigation",
        "Evidence manifest summary panel",
        "Evidence manifest table",
        "Copy integrity hash control",
        "Back to Migration Execution action",
        "Loading indicator",
        "Error alert panel",
        "Empty-state panel"
      ],
      "inputFields": [
        {
          "name": "executionId",
          "type": "route parameter string",
          "required": true
        }
      ],
      "fieldValidations": [
        "executionId is required in the route.",
        "executionId must be a non-empty GUID in canonical 8-4-4-4-12 hexadecimal format before the evidence API is called.",
        "Evidence manifest content and integrity hashes received from the API must be treated as display data and must not be modified by the client.",
        "Integrity hashes must be rendered as plain text and made available through a copy action without truncating the underlying value."
      ],
      "buttonsActions": [
        "Back to Execution: navigate to /migrations/{executionId}.",
        "Copy Hash: copy the selected integrity hash to the clipboard and announce completion.",
        "Retry: repeat the Get Migration Evidence request after a recoverable loading error."
      ],
      "apiCallsRequired": [
        "API_005 - GET /api/migrations/{executionId}/evidence"
      ],
      "requestPayloadForEachApi": [
        {
          "apiId": "API_005",
          "payload": {
            "routeParameters": {
              "executionId": "{executionId}"
            },
            "headers": {
              "X-Correlation-ID": "client-generated correlation identifier"
            },
            "responseSchema": {
              "type": "object",
              "required": [
                "evidenceManifest",
                "integrityHashes"
              ],
              "properties": {
                "evidenceManifest": {
                  "type": "object",
                  "description": "Authorised evidence manifest for the requested migration execution.",
                  "properties": {
                    "entries": {
                      "type": "array",
                      "description": "Evidence entries in the authorised manifest.",
                      "items": {
                        "type": "object",
                        "description": "An authorised evidence manifest entry represented only by fields supplied by the API."
                      }
                    }
                  }
                },
                "integrityHashes": {
                  "type": "array",
                  "description": "Integrity hashes supplied for the authorised evidence manifest.",
                  "items": {
                    "type": "string"
                  }
                }
              }
            },
            "responseFieldMapping": {
              "manifest": "evidenceManifest",
              "evidenceEntries": "evidenceManifest.entries",
              "integrityHashes": "integrityHashes"
            }
          }
        }
      ],
      "responseHandling": "On successful API_005 response, render the authorised evidence manifest and integrity hashes using only fields supplied by the response contract. Render evidence entries when evidenceManifest.entries is supplied and render each integrity hash with a copy action. Preserve API ordering for entries and hashes. A 401 or 403 response shows an access-denied state without evidence details. A 404 response shows that the execution or evidence manifest is unavailable. Other failures show a safe error message and correlation reference when supplied.",
      "stateManagement": "Maintain route-derived executionId, loading state, evidence manifest data, integrity hashes, copy-to-clipboard status, error state, and client correlation identifier in screen-local state. Clear prior manifest and hash data whenever executionId changes. Do not persist evidence content in browser storage.",
      "loadingBehavior": "Show a page-level loading indicator and accessible loading announcement while API_005 is in progress. Disable hash copy actions until the manifest is loaded. On refresh or route change, retain no stale manifest from a different execution.",
      "errorBehavior": "Show a non-sensitive error alert with a retry action for recoverable failures. Display the API correlation or trace identifier when provided for authorised support investigation. For access-denied responses, show an access-denied message without confirming sensitive evidence details. For not-found responses, show an unavailable-manifest message and provide navigation back to the execution screen.",
      "emptyStateBehavior": "When the API returns a valid manifest with an empty evidenceManifest.entries array, show that no evidence entries are currently available for this execution, retain supplied integrity hashes, and provide a Back to Execution action. Do not treat an empty manifest as an error.",
      "successMessage": "Evidence manifest loaded successfully.",
      "navigationRules": [
        "This screen is not displayed in the primary navigation bar.",
        "Navigate here only through the View Evidence action from the Migration Execution Status screen or a permitted deep link.",
        "The route requires executionId and must preserve it when returning to the Migration Execution Status screen.",
        "Back to Execution navigates to /migrations/{executionId}.",
        "If the executionId route parameter changes, reload the evidence manifest for the new execution."
      ],
      "permissionRules": [
        "Allow access only to Authorised Requestor, Authorised Operations Role, or Authorised Audit Role.",
        "The backend API remains the authority for execution-level evidence access; the frontend must not rely solely on role visibility.",
        "Do not reveal evidence manifest content or integrity hashes after an access-denied response.",
        "Audit-role access is read-only; this screen provides no evidence modification or deletion capability."
      ],
      "responsiveBehavior": "Use a responsive single-column layout on narrow screens. Render the evidence table as stacked evidence cards below tablet width while retaining labels for all values. Allow long integrity hashes and identifiers to wrap or horizontally scroll within their value container without breaking layout. Keep primary navigation actions visible and touch accessible.",
      "accessibilityRequirements": [
        "Use semantic page landmarks, a single descriptive h1, and a breadcrumb with accessible labels.",
        "Announce loading, successful load, copy confirmation, empty state, and error state through appropriate live regions.",
        "Provide keyboard-accessible controls for copying hashes, retrying, and navigating back.",
        "Use a semantic table with headers and row labels on desktop; provide equivalent labelled content in responsive card mode.",
        "Provide visible keyboard focus indicators and logical focus order.",
        "Associate all buttons with explicit accessible names, including hashes that are copied.",
        "Ensure error messages are actionable, do not expose sensitive technical details, and include the support correlation identifier when available.",
        "Support screen-reader access to complete hash values and provide a copy action for values that are visually abbreviated."
      ]
    }
  }
]
```

## Canonical API Integration Contracts
```json
[
  {
    "ApiId": "API_001",
    "Detail": {
      "apiId": "API_001",
      "apiName": "Create Migration Execution",
      "purpose": "Creates an authorised, idempotent migration execution from a supported source selection and an approved immutable execution profile. The request is accepted for asynchronous migration orchestration; it does not grant business, UAT, security, operational, release, or production approval.",
      "module": "Migration Request API/UI",
      "httpMethod": "POST",
      "endpointUrl": "/api/migrations",
      "authenticationRequirement": "Bearer token authentication is required. The authenticated principal must be recorded against the request, idempotency binding, audit record, and correlation trace.",
      "authorizationRoles": [
        "Authorised Requestor"
      ],
      "requestHeaders": [
        {
          "name": "Authorization",
          "required": true,
          "type": "string",
          "description": "Bearer access token for the authenticated requester."
        },
        {
          "name": "Idempotency-Key",
          "required": true,
          "type": "string",
          "description": "Client-generated idempotency key, bound atomically at acceptance to the request principal, canonical source-acquisition request identity, supplied input commit where applicable, and execution profile version. When asynchronous acquisition completes, the binding is reconciled to the immutable repository fingerprint; any mismatch is handled as a controlled failure and does not create a second execution."
        },
        {
          "name": "X-Correlation-ID",
          "required": false,
          "type": "string",
          "description": "Client correlation identifier. A server-generated correlation identifier is used when this header is absent or invalid."
        },
        {
          "name": "Content-Type",
          "required": true,
          "type": "string",
          "description": "Must be application/json."
        }
      ],
      "routeParameters": [],
      "queryParameters": [],
      "requestBody": {
        "description": "A migration submission containing one supported source selection, an approved execution profile identifier and version, and an optional requested artifact name. For localUpload, source.reference must be the immutable approved sourceReference returned by API_006. Source acquisition is provider-independent after request acceptance.",
        "required": true
      },
      "requestDto": {
        "type": "object",
        "required": [
          "source",
          "executionProfileId",
          "executionProfileVersion"
        ],
        "properties": {
          "source": {
            "type": "object",
            "required": [
              "type",
              "reference"
            ],
            "properties": {
              "type": {
                "type": "string",
                "allowedValues": [
                  "localUpload",
                  "github",
                  "gitBundle",
                  "registeredProvider"
                ],
                "description": "Source channel enabled by the active execution profile."
              },
              "reference": {
                "type": "string",
                "minLength": 1,
                "maxLength": 2048,
                "description": "Approved immutable source reference. For localUpload this is the sourceReference returned by API_006; for remote providers it is the approved repository, Git bundle, or registered provider-specific reference."
              },
              "provider": {
                "type": "string",
                "maxLength": 100,
                "description": "Logical source provider identifier, such as local or github. Required where the source type requires provider resolution."
              },
              "revision": {
                "type": "string",
                "maxLength": 512,
                "description": "Optional branch, tag, commit, version, or other provider revision. The acquisition adapter resolves an immutable revision where supported."
              },
              "credentialReference": {
                "type": "string",
                "maxLength": 512,
                "description": "Approved delegated-connection or secret reference for source-provider access. Raw credentials, tokens, private keys, and passwords are prohibited."
              }
            },
            "additionalProperties": false,
            "not": {
              "anyOf": [
                {
                  "required": [
                    "password"
                  ]
                },
                {
                  "required": [
                    "token"
                  ]
                },
                {
                  "required": [
                    "privateKey"
                  ]
                },
                {
                  "required": [
                    "rawCredential"
                  ]
                },
                {
                  "required": [
                    "credential"
                  ]
                },
                {
                  "required": [
                    "secret"
                  ]
                }
              ]
            }
          },
          "inputCommit": {
            "type": "string",
            "maxLength": 512,
            "description": "Optional repository commit or immutable revision supplied by the caller when available. It must match the resolved immutable revision where both are present."
          },
          "executionProfileId": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200,
            "description": "Identifier of an approved execution profile that authorises source types, project support classifications, recipes, commands, policies, limits, and validation requirements."
          },
          "executionProfileVersion": {
            "type": "string",
            "minLength": 1,
            "maxLength": 100,
            "description": "Immutable approved version of the selected execution profile."
          },
          "requestedArtifactName": {
            "type": "string",
            "maxLength": 255,
            "description": "Optional requested output artifact name. Permitted naming constraints are configuration and execution-profile policy dependencies to be confirmed."
          }
        },
        "additionalProperties": false
      },
      "responseDto": {
        "type": "object",
        "required": [
          "executionId",
          "state",
          "repositoryFingerprint",
          "idempotencyKey",
          "traceId"
        ],
        "properties": {
          "executionId": {
            "type": "string",
            "format": "uuid",
            "description": "Unique immutable migration execution identifier."
          },
          "state": {
            "type": "string",
            "allowedValues": [
              "Submitted"
            ],
            "description": "Initial accepted execution state. Migration orchestration occurs asynchronously after acceptance."
          },
          "repositoryFingerprint": {
            "type": "string",
            "description": "Cryptographic fingerprint of the immutable ingested source input, recorded as part of the MigrationExecution identity."
          },
          "idempotencyKey": {
            "type": "string",
            "description": "Accepted idempotency key associated with the execution."
          },
          "traceId": {
            "type": "string",
            "description": "Correlation identifier for support, operational tracing, and audit investigation."
          }
        },
        "additionalProperties": false
      },
      "successResponse": {
        "statusCode": 201,
        "description": "Migration execution accepted, persisted, and scheduled for asynchronous migration orchestration.",
        "headers": {
          "Location": "/api/migrations/{executionId}"
        },
        "body": {
          "executionId": "7cf471e7-a831-43eb-85da-47d9ff2ce4ea",
          "state": "Submitted",
          "repositoryFingerprint": "sha256:8ba3cd8a7b5d4a5e9f5a55b67d91345a33b71afc907f978fa8e271be1c5a0d11",
          "idempotencyKey": "e8d743cb-1f93-4b50-98ca-9a8b953efce2",
          "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc"
        }
      },
      "failureResponses": [
        {
          "statusCode": 400,
          "code": "INVALID_MIGRATION_REQUEST",
          "message": "The migration request is invalid, incomplete, or contains an unsupported source selection.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "INVALID_MIGRATION_REQUEST",
            "message": "The migration request is invalid, incomplete, or contains an unsupported source selection.",
            "details": {}
          }
        },
        {
          "statusCode": 400,
          "code": "INVALID_IDEMPOTENCY_KEY",
          "message": "The Idempotency-Key header is missing or invalid.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "INVALID_IDEMPOTENCY_KEY",
            "message": "The Idempotency-Key header is missing or invalid.",
            "details": {}
          }
        },
        {
          "statusCode": 400,
          "code": "INVALID_EXECUTION_PROFILE",
          "message": "The execution profile identifier or version is invalid.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "INVALID_EXECUTION_PROFILE",
            "message": "The execution profile identifier or version is invalid.",
            "details": {}
          }
        },
        {
          "statusCode": 400,
          "code": "RAW_CREDENTIALS_PROHIBITED",
          "message": "Raw source-provider credentials are not accepted. Use an approved credential or delegated-connection reference.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "RAW_CREDENTIALS_PROHIBITED",
            "message": "Raw source-provider credentials are not accepted. Use an approved credential or delegated-connection reference.",
            "details": {}
          }
        },
        {
          "statusCode": 401,
          "code": "UNAUTHENTICATED",
          "message": "Authentication is required to create a migration execution.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "UNAUTHENTICATED",
            "message": "Authentication is required to create a migration execution.",
            "details": {}
          }
        },
        {
          "statusCode": 403,
          "code": "MIGRATION_SUBMISSION_FORBIDDEN",
          "message": "The authenticated principal is not authorised to create migration executions.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "MIGRATION_SUBMISSION_FORBIDDEN",
            "message": "The authenticated principal is not authorised to create migration executions.",
            "details": {}
          }
        },
        {
          "statusCode": 403,
          "code": "SOURCE_PROVIDER_NOT_AUTHORISED",
          "message": "The requester is not authorised to use the selected source provider or source reference.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "SOURCE_PROVIDER_NOT_AUTHORISED",
            "message": "The requester is not authorised to use the selected source provider or source reference.",
            "details": {}
          }
        },
        {
          "statusCode": 409,
          "code": "DUPLICATE_MIGRATION_SUBMISSION",
          "message": "An equivalent migration execution already exists for the idempotency key and request identity.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "DUPLICATE_MIGRATION_SUBMISSION",
            "message": "An equivalent migration execution already exists for the idempotency key and request identity.",
            "details": {}
          }
        },
        {
          "statusCode": 409,
          "code": "IDEMPOTENCY_KEY_REUSE_CONFLICT",
          "message": "The idempotency key has already been used with a different request payload or requester identity.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "IDEMPOTENCY_KEY_REUSE_CONFLICT",
            "message": "The idempotency key has already been used with a different request payload or requester identity.",
            "details": {}
          }
        },
        {
          "statusCode": 500,
          "code": "MIGRATION_SUBMISSION_FAILED",
          "message": "The migration execution could not be created. Retry with the trace identifier if the problem persists.",
          "responseDto": {
            "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc",
            "code": "MIGRATION_SUBMISSION_FAILED",
            "message": "The migration execution could not be created. Retry with the trace identifier if the problem persists.",
            "details": {}
          }
        }
      ],
      "httpStatusCodes": [
        201,
        400,
        401,
        403,
        409,
        500
      ],
      "validationRules": [
        "Authorization header must contain a valid bearer token.",
        "Content-Type must be application/json.",
        "Idempotency-Key is mandatory, non-empty, and within the configured maximum length.",
        "source.type must be enabled by the selected approved execution profile.",
        "source.reference is mandatory and must conform to the selected source provider\u0027s reference format.",
        "source.provider must identify an enabled registered provider when provider resolution is required.",
        "source.revision and inputCommit, when both are supplied, must not conflict.",
        "source accepts only the declared fields type, reference, provider, revision, and credentialReference; password, token, privateKey, rawCredential, credential, and secret fields are rejected.",
        "source.credentialReference may contain only an approved secret or delegated-connection reference; raw credentials, tokens, passwords, keys, and private-key material are rejected.",
        "executionProfileId and executionProfileVersion must identify an approved immutable profile available to the requester.",
        "requestedArtifactName, when supplied, must comply with approved configuration and execution-profile naming policy; specific restrictions are to be confirmed.",
        "The request must contain no unknown top-level fields.",
        "The authenticated requester must be authorised for the requested source provider and execution profile.",
        "When source.type is localUpload, source.reference must be an immutable approved upload reference created by API_006; arbitrary client filesystem paths are prohibited."
      ],
      "businessRules": [
        "Exactly one source selection is submitted per migration execution.",
        "The API accepts requests asynchronously and returns Submitted; it does not wait for migration, build, test, validation, artifact publication, or technical completion.",
        "The repositoryFingerprint returned at acceptance identifies the immutable ingested source input and is part of the execution identity.",
        "The execution profile defines allowed source types, approved providers, supported project types, recipes, policy boundaries, command allowlists, resource limits, retries, timeouts, and validation requirements.",
        "A duplicate submission using the same idempotency key and materially identical request returns 409 DUPLICATE_MIGRATION_SUBMISSION with the standard error body; reuse of the key for a different request is rejected with 409 IDEMPOTENCY_KEY_REUSE_CONFLICT.",
        "The original source remains immutable. All migration changes occur only in a separately created isolated writable workspace.",
        "Local-system source is supplied through an approved upload artifact reference; the service must not access arbitrary paths on the requester\u0027s local filesystem.",
        "Source-provider credentials are resolved only through approved delegated connections or secret references and must never be persisted in request payloads, logs, prompts, artifacts, or evidence exports.",
        "The accepted request creates an execution identity and schedules controlled source acquisition. Provider-specific acquisition details must not alter downstream ingestion, migration, build, test, validation, artifact, or evidence controls.",
        "Submission acceptance is not a technical migration completion decision and is not business acceptance, UAT approval, security approval, operational acceptance, production release approval, production activation, or rollback authority.",
        "The service records audit and trace evidence for the requester, source selection metadata, selected profile, idempotency decision, accepted execution identity, and correlation identifier."
      ],
      "databaseTablesUsed": [],
      "storedProceduresOrSqlQueriesRequired": [
        "No SQL persistence operation is defined against the supplied mig.MigrationExecution or mig.ExecutionCancellationRequest tables because neither table models submission state, source identity, profile identity, requester audit data, or idempotency.",
        "The Execution Identity and Idempotency Service must atomically perform canonical request fingerprint comparison and lookup-or-create using durable state/idempotency persistence outside the supplied generated data model, bound to authenticated principal, Idempotency-Key, acceptance-time canonical source-acquisition request identity, input commit where applicable, executionProfileId, and executionProfileVersion.",
        "The Execution Identity and Idempotency Service must reconcile the acceptance-time idempotency binding with the immutable repository fingerprint after ingestion and prevent creation of a second execution.",
        "The durable state/idempotency persistence must record the initial Submitted state, state version, creation timestamp, correlation identifier, execution-profile identity and version, requester/audit data, repository fingerprint, and idempotency decision before the request is accepted."
      ],
      "externalApiDependencies": [
        "Approved identity provider or token validation service.",
        "Source Acquisition Adapter for local upload, GitHub, Git bundle, or another enabled registered source provider.",
        "Approved secret-management or delegated-connection service for resolving source-provider credential references.",
        "Internal migration scheduling or orchestration queue/service.",
        "Execution Identity and Idempotency Service durable state/idempotency persistence."
      ],
      "transactionRequirement": "Required. The Execution Identity and Idempotency Service must atomically make the idempotency decision and durably persist the initial execution submission in its state/idempotency persistence. The execution must be scheduled only through a reliable post-commit mechanism so a request is not accepted without durable execution state. Remote source acquisition must occur asynchronously outside that transaction. The supplied generated SQL tables are not used for this submission because they do not contain the required execution or idempotency fields.",
      "loggingRequirement": "Log structured, redacted events for request receipt, authentication outcome, authorisation decision, request validation outcome, source type/provider metadata, profile selection, idempotency decision, execution identifier, state transition to Submitted, scheduling outcome, and trace ID. Never log raw credentials, tokens, secret values, private keys, unredacted source content, or prohibited sensitive data.",
      "auditRequirement": "Create immutable audit evidence for the authenticated requester, request timestamp, source channel and non-secret source metadata, selected execution profile and version, idempotency key hash or protected reference, execution identifier, authorisation decision, correlation identifier, and acceptance or rejection outcome. Audit records must be restricted to authorised users and protected against unauthorised modification.",
      "exceptionHandling": "Map validation errors to 400, authentication failures to 401, authorisation failures to 403, idempotency conflicts to 409, and unexpected controlled system failures to 500. All failures return the standard error contract containing traceId, code, message, and safe details. Technical diagnostics are logged securely and are not exposed in API responses.",
      "securityConsiderations": [
        "Enforce least-privilege bearer-token authentication and Authorised Requestor role-based or claims-based authorisation.",
        "Bind idempotency keys to the authenticated principal, acceptance-time source-acquisition request identity, input commit where applicable, and execution profile version; reconcile the binding with the immutable repository fingerprint after ingestion.",
        "Treat source references and all repository-derived content as untrusted input.",
        "Do not permit arbitrary local filesystem paths; local source must be represented by an approved uploaded artifact reference.",
        "Permit only execution-profile-enabled source providers and approved provider network destinations.",
        "Require delegated authorisation or secret references for provider access; reject raw credentials and prevent their disclosure in logs, prompts, artifacts, and evidence.",
        "Validate source references, revisions, artifact names, and provider metadata against injection, path traversal, SSRF, and command-injection risks according to approved policy.",
        "Generate or propagate a correlation identifier for all downstream processing.",
        "Ensure accepted source material is later subject to integrity validation, secret scanning, malware scanning, classification, redaction, and source-submission approval gates before any Codex invocation.",
        "Do not grant the API or its execution identity implicit access to production applications, production data, production credentials, production deployment controls, or production traffic-routing controls."
      ],
      "sampleRequest": {
        "headers": {
          "Authorization": "Bearer \u003Caccess-token\u003E",
          "Idempotency-Key": "e8d743cb-1f93-4b50-98ca-9a8b953efce2",
          "Content-Type": "application/json",
          "X-Correlation-ID": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc"
        },
        "body": {
          "source": {
            "type": "github",
            "provider": "github",
            "reference": "github.com/example-organisation/legacy-orders-service",
            "revision": "refs/heads/main",
            "credentialReference": "secretref://source-connections/github/legacy-orders-read"
          },
          "inputCommit": "4f84ca949d049fd11b6b7ed2b7dc4efff1cde982",
          "executionProfileId": "dotnet-framework-to-dotnet10-webapi",
          "executionProfileVersion": "1.0.0",
          "requestedArtifactName": "legacy-orders-service-dotnet10"
        }
      },
      "sampleResponse": {
        "executionId": "7cf471e7-a831-43eb-85da-47d9ff2ce4ea",
        "state": "Submitted",
        "repositoryFingerprint": "sha256:8ba3cd8a7b5d4a5e9f5a55b67d91345a33b71afc907f978fa8e271be1c5a0d11",
        "idempotencyKey": "e8d743cb-1f93-4b50-98ca-9a8b953efce2",
        "traceId": "f1f5a1c2d6e74d1bb0aa821e82dfb5cc"
      }
    }
  },
  {
    "ApiId": "API_002",
    "Detail": {
      "apiId": "API_002",
      "apiName": "Get Migration Execution",
      "purpose": "Returns the authorised persisted migration execution state, phase outcomes, findings, artifact references, and evidence reference for a single execution from approved execution-state, artifact, and evidence persistence abstractions.",
      "module": "Migration Request API/UI",
      "httpMethod": "GET",
      "endpointUrl": "/api/migrations/{executionId}",
      "authenticationRequirement": "Authentication and caller identity validation are mandatory and must use the approved central identity provider with approved authentication policy enforcement. The caller identity and correlation identifier must be validated and propagated to audit, trace, and error records.",
      "authorizationRoles": [
        "Authorised Requestor: approved policy grants retrieval only for executions within the requestor\u0027s authorised ownership and organisational access boundary.",
        "Execution Owner: approved policy grants retrieval only for executions owned by the authenticated execution owner within the authorised organisational access boundary.",
        "Authorised Operations Role: approved operations policy grants operational retrieval access within the authorised organisational access boundary.",
        "Authorised Audit Role: approved audit policy grants read-only audit retrieval access within the authorised organisational access boundary."
      ],
      "requestHeaders": [
        {
          "name": "Authorization",
          "required": true,
          "type": "string",
          "description": "Authentication credential presented according to the approved central identity-provider authentication policy."
        },
        {
          "name": "X-Correlation-ID",
          "required": false,
          "type": "string",
          "description": "Optional caller-provided correlation identifier; a server-generated identifier is used when absent."
        },
        {
          "name": "Accept",
          "required": false,
          "type": "string",
          "description": "Requested response media type; application/json is supported."
        }
      ],
      "routeParameters": [
        {
          "name": "executionId",
          "type": "string",
          "format": "uuid",
          "required": true,
          "description": "Unique migration execution identifier in GUID format."
        }
      ],
      "queryParameters": [
        {
          "name": "includePhaseDetails",
          "type": "boolean",
          "required": false,
          "description": "When true, includes detailed phase outcomes, attempts, timestamps, checkpoints, and phase findings. Defaults to true. When false, phaseResults is omitted."
        },
        {
          "name": "includeFindings",
          "type": "boolean",
          "required": false,
          "description": "When true, includes execution findings visible to the authorised caller. Defaults to true. When false, findings is omitted."
        }
      ],
      "requestBody": {
        "description": "No request body is accepted for this GET operation.",
        "required": false
      },
      "requestDto": {},
      "responseDto": {
        "type": "object",
        "required": [
          "executionId",
          "state",
          "executionProfile",
          "createdAt",
          "updatedAt",
          "artifacts",
          "evidence",
          "traceId"
        ],
        "properties": {
          "executionId": {
            "type": "string",
            "format": "uuid",
            "description": "Immutable migration execution identifier from the approved execution-state persistence abstraction."
          },
          "state": {
            "type": "string",
            "enum": [
              "Submitted",
              "Ingesting",
              "BaselineCapturing",
              "Analysing",
              "Planning",
              "Transforming",
              "Building",
              "Remediating",
              "Testing",
              "Validating",
              "Completed",
              "CompletedWithWarnings",
              "Failed",
              "Cancelled",
              "TimedOut"
            ],
            "description": "Current persisted migration execution state from the approved execution-state persistence abstraction."
          },
          "repositoryFingerprint": {
            "type": "string",
            "description": "Cryptographic fingerprint of the immutable ingested source, returned only when permitted by the execution visibility policy."
          },
          "inputCommit": {
            "type": [
              "string",
              "null"
            ],
            "description": "Resolved immutable source revision or commit, when applicable."
          },
          "executionProfile": {
            "type": "object",
            "required": [
              "profileId",
              "version"
            ],
            "properties": {
              "profileId": {
                "type": "string",
                "description": "Approved execution profile identifier."
              },
              "version": {
                "type": "string",
                "description": "Immutable execution profile version."
              }
            }
          },
          "createdAt": {
            "type": "string",
            "format": "date-time",
            "description": "UTC timestamp when the execution was created."
          },
          "updatedAt": {
            "type": "string",
            "format": "date-time",
            "description": "UTC timestamp of the latest persisted execution update."
          },
          "terminalReason": {
            "type": [
              "string",
              "null"
            ],
            "description": "Controlled terminal reason for Failed, Cancelled, or TimedOut executions; null for non-terminal executions or successful completion."
          },
          "cancellation": {
            "type": "object",
            "required": [
              "requested"
            ],
            "properties": {
              "requested": {
                "type": "boolean",
                "description": "Indicates whether an authorised cancellation request has been persisted."
              },
              "requestedAt": {
                "type": [
                  "string",
                  "null"
                ],
                "format": "date-time",
                "description": "UTC timestamp at which cancellation was requested."
              },
              "requestStatus": {
                "type": [
                  "string",
                  "null"
                ],
                "enum": [
                  "Requested",
                  "Processing",
                  "Completed",
                  "Rejected",
                  "Failed",
                  null
                ],
                "description": "Cancellation-processing status when a request exists."
              }
            }
          },
          "phaseResults": {
            "type": "array",
            "description": "Persisted outcomes for migration phases that have started or completed. Omitted when includePhaseDetails is false.",
            "items": {
              "type": "object",
              "required": [
                "phase",
                "status",
                "attempt"
              ],
              "properties": {
                "phase": {
                  "type": "string",
                  "enum": [
                    "Submission",
                    "SourceAcquisition",
                    "Ingestion",
                    "BaselineCapture",
                    "Analysis",
                    "Planning",
                    "Transformation",
                    "Build",
                    "Remediation",
                    "Testing",
                    "Validation",
                    "ArtifactGeneration",
                    "EvidencePublication",
                    "ControlledTermination"
                  ],
                  "description": "Migration execution phase."
                },
                "status": {
                  "type": "string",
                  "enum": [
                    "NotStarted",
                    "Scheduled",
                    "InProgress",
                    "Succeeded",
                    "SucceededWithWarnings",
                    "Failed",
                    "Cancelled",
                    "TimedOut",
                    "Skipped"
                  ],
                  "description": "Persisted phase outcome."
                },
                "attempt": {
                  "type": "integer",
                  "minimum": 1,
                  "description": "Current or completed phase attempt number."
                },
                "startedAt": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "format": "date-time"
                },
                "completedAt": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "format": "date-time"
                },
                "checkpointReference": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "description": "Latest safe checkpoint reference available for the phase."
                },
                "summary": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "description": "Authorised safe summary of the phase outcome."
                },
                "findingCount": {
                  "type": "integer",
                  "minimum": 0,
                  "description": "Number of findings recorded for the phase."
                }
              }
            }
          },
          "findings": {
            "type": "array",
            "description": "Authorised execution findings; sensitive implementation details remain restricted. Omitted when includeFindings is false. Completed responses contain no unresolved findings. CompletedWithWarnings responses contain only execution-profile-authorised non-blocking warnings with status AcceptedWarning and severity Info, Warning, or Low.",
            "items": {
              "type": "object",
              "required": [
                "findingId",
                "category",
                "severity",
                "status",
                "message"
              ],
              "properties": {
                "findingId": {
                  "type": "string",
                  "description": "Unique finding identifier."
                },
                "category": {
                  "type": "string",
                  "enum": [
                    "Validation",
                    "Build",
                    "Test",
                    "Security",
                    "Package",
                    "SourceAcquisition",
                    "Policy",
                    "Baseline",
                    "Dependency",
                    "Artifact",
                    "Evidence",
                    "Cancellation",
                    "Timeout",
                    "Governance"
                  ],
                  "description": "Finding category."
                },
                "severity": {
                  "type": "string",
                  "enum": [
                    "Info",
                    "Warning",
                    "Low",
                    "Medium",
                    "High",
                    "Critical"
                  ],
                  "description": "Finding severity."
                },
                "status": {
                  "type": "string",
                  "enum": [
                    "Open",
                    "Resolved",
                    "AcceptedWarning",
                    "Blocked",
                    "GovernanceReviewRequired"
                  ],
                  "description": "Finding disposition."
                },
                "message": {
                  "type": "string",
                  "description": "Safe, actionable finding summary without secrets or sensitive technical content."
                },
                "phase": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "description": "Associated migration phase, if applicable."
                },
                "evidenceReference": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "description": "Restricted evidence reference for authorised users."
                }
              }
            }
          },
          "artifacts": {
            "type": "array",
            "description": "Authorised immutable artifact manifest entries and restricted retrieval references from the approved artifact persistence abstraction.",
            "items": {
              "type": "object",
              "required": [
                "artifactId",
                "artifactType",
                "integrityHash"
              ],
              "properties": {
                "artifactId": {
                  "type": "string",
                  "description": "Artifact identifier."
                },
                "artifactType": {
                  "type": "string",
                  "enum": [
                    "MigratedSource",
                    "Patch",
                    "Diff",
                    "BuildOutput",
                    "Package",
                    "MigrationScript",
                    "RollbackScript",
                    "ReconciliationCheck",
                    "Report",
                    "Manifest"
                  ],
                  "description": "Artifact classification."
                },
                "name": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "description": "Artifact display name."
                },
                "integrityHash": {
                  "type": "string",
                  "description": "Integrity hash for the immutable artifact."
                },
                "retrievalReference": {
                  "type": [
                    "string",
                    "null"
                  ],
                  "description": "Authorised signed or restricted retrieval reference, when available."
                }
              }
            }
          },
          "evidence": {
            "type": "object",
            "required": [
              "evidenceReference"
            ],
            "properties": {
              "evidenceReference": {
                "type": "string",
                "minLength": 1,
                "description": "Restricted, retrievable reference to the immutable execution evidence package. It is persisted and returned for every execution state, including Submitted and all in-progress, terminal, failed, cancelled, and timed-out states."
              },
              "integrityHash": {
                "type": [
                  "string",
                  "null"
                ],
                "description": "Integrity hash of the evidence manifest or package."
              },
              "manifestAvailable": {
                "type": "boolean",
                "description": "Indicates whether authorised evidence-manifest retrieval is available."
              }
            }
          },
          "traceId": {
            "type": "string",
            "description": "Correlation identifier for support investigation and trace lookup."
          }
        },
        "allOf": [
          {
            "if": {
              "properties": {
                "state": {
                  "const": "Completed"
                }
              },
              "required": [
                "state"
              ]
            },
            "then": {
              "properties": {
                "findings": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "status": {
                        "enum": [
                          "Resolved"
                        ]
                      }
                    },
                    "required": [
                      "status"
                    ]
                  }
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "state": {
                  "const": "CompletedWithWarnings"
                }
              },
              "required": [
                "state"
              ]
            },
            "then": {
              "properties": {
                "findings": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "status": {
                        "const": "AcceptedWarning"
                      },
                      "severity": {
                        "enum": [
                          "Info",
                          "Warning",
                          "Low"
                        ]
                      }
                    },
                    "required": [
                      "status",
                      "severity"
                    ]
                  }
                }
              }
            }
          }
        ]
      },
      "successResponse": {
        "statusCode": 200,
        "description": "Migration execution was found and the caller is authorised to view it.",
        "contentType": "application/json",
        "body": {
          "executionId": "2d8b2d43-0c67-4ca7-8c5f-54f479f158fd",
          "state": "Testing",
          "repositoryFingerprint": "sha256:8a53b84e0b21c33dfd9e6de9e9c59a33f7f9ce8e15f2af0a5ce01fc7d3d77a4c",
          "inputCommit": "a4d6c8829c1af6d3b80d91aa4968553a0f1e527e",
          "executionProfile": {
            "profileId": "dotnet10-webapi-standard",
            "version": "1.0.0"
          },
          "createdAt": "2026-08-07T10:15:30Z",
          "updatedAt": "2026-08-07T10:38:12Z",
          "terminalReason": null,
          "cancellation": {
            "requested": false,
            "requestedAt": null,
            "requestStatus": null
          },
          "phaseResults": [
            {
              "phase": "Submission",
              "status": "Succeeded",
              "attempt": 1,
              "startedAt": "2026-08-07T10:15:30Z",
              "completedAt": "2026-08-07T10:15:35Z",
              "checkpointReference": null,
              "summary": "Authorised request accepted and execution identity created.",
              "findingCount": 0
            },
            {
              "phase": "Ingestion",
              "status": "Succeeded",
              "attempt": 1,
              "startedAt": "2026-08-07T10:15:36Z",
              "completedAt": "2026-08-07T10:20:10Z",
              "checkpointReference": "chkpt-001",
              "summary": "Source package ingested, scanned, fingerprinted, and inventoried.",
              "findingCount": 0
            },
            {
              "phase": "Analysis",
              "status": "Succeeded",
              "attempt": 1,
              "startedAt": "2026-08-07T10:20:11Z",
              "completedAt": "2026-08-07T10:24:00Z",
              "checkpointReference": "chkpt-002",
              "summary": "Project, dependency, configuration, and test discovery completed.",
              "findingCount": 0
            },
            {
              "phase": "Planning",
              "status": "Succeeded",
              "attempt": 1,
              "startedAt": "2026-08-07T10:24:01Z",
              "completedAt": "2026-08-07T10:27:00Z",
              "checkpointReference": "chkpt-003",
              "summary": "Approved recipes, policy decisions, and validation plan were selected.",
              "findingCount": 0
            },
            {
              "phase": "Transformation",
              "status": "Succeeded",
              "attempt": 1,
              "startedAt": "2026-08-07T10:27:01Z",
              "completedAt": "2026-08-07T10:32:00Z",
              "checkpointReference": "chkpt-005",
              "summary": "Approved transformation patches were applied and validated.",
              "findingCount": 0
            },
            {
              "phase": "Build",
              "status": "Succeeded",
              "attempt": 1,
              "startedAt": "2026-08-07T10:32:01Z",
              "completedAt": "2026-08-07T10:38:11Z",
              "checkpointReference": "chkpt-006",
              "summary": "Approved restore, build, and required scans completed successfully.",
              "findingCount": 0
            },
            {
              "phase": "Testing",
              "status": "InProgress",
              "attempt": 1,
              "startedAt": "2026-08-07T10:38:12Z",
              "completedAt": null,
              "checkpointReference": "chkpt-007",
              "summary": "Required tests are running in isolated dependencies.",
              "findingCount": 0
            }
          ],
          "findings": [],
          "artifacts": [
            {
              "artifactId": "art-2d8b2d43-source",
              "artifactType": "MigratedSource",
              "name": "migration-workspace-checkpoint-007.zip",
              "integrityHash": "sha256:9f1707855916dbd6cda24db992bbd7901b48715ce7fc781497d89d6cb1f785f7",
              "retrievalReference": null
            }
          ],
          "evidence": {
            "evidenceReference": "evidence://migrations/2d8b2d43-0c67-4ca7-8c5f-54f479f158fd",
            "integrityHash": "sha256:3e1292d6395e62dccd4f432856ceea4045600ab4d223c602bbd46639f8e5e4d9",
            "manifestAvailable": true
          },
          "traceId": "f55cae5d1d3a4f9bbf43b8cd9b7b5451"
        }
      },
      "failureResponses": [
        {
          "statusCode": 400,
          "code": "INVALID_EXECUTION_ID",
          "message": "The executionId route parameter must be a valid execution identifier.",
          "traceId": "string",
          "details": {}
        },
        {
          "statusCode": 401,
          "code": "UNAUTHENTICATED",
          "message": "Authentication is required to retrieve migration execution status.",
          "traceId": "string",
          "details": {}
        },
        {
          "statusCode": 403,
          "code": "EXECUTION_ACCESS_DENIED",
          "message": "You are not authorised to view this migration execution.",
          "traceId": "string",
          "details": {}
        },
        {
          "statusCode": 404,
          "code": "EXECUTION_NOT_FOUND",
          "message": "The requested migration execution was not found or is not visible to the caller.",
          "traceId": "string",
          "details": {}
        },
        {
          "statusCode": 500,
          "code": "EXECUTION_STATUS_RETRIEVAL_FAILED",
          "message": "Migration execution status could not be retrieved. Use the returned traceId when contacting authorised support.",
          "traceId": "string",
          "details": {}
        }
      ],
      "httpStatusCodes": [
        200,
        400,
        401,
        403,
        404,
        500
      ],
      "validationRules": [
        "executionId must be present and parse as a GUID.",
        "includePhaseDetails, when supplied, must parse as a boolean.",
        "includeFindings, when supplied, must parse as a boolean.",
        "Authentication credentials must satisfy the approved central identity-provider authentication policy.",
        "X-Correlation-ID, when supplied, must meet the approved correlation identifier format and length constraints.",
        "No request body is permitted.",
        "evidence.evidenceReference must be a non-empty retrievable reference for every execution state, including Submitted and all in-progress states.",
        "Completed responses must not contain unresolved findings; findings, if present, must have status Resolved.",
        "CompletedWithWarnings responses may contain only execution-profile-authorised non-blocking findings with status AcceptedWarning and severity Info, Warning, or Low."
      ],
      "businessRules": [
        "Only a caller satisfying the approved policy for an Authorised Requestor with access to the execution, Execution Owner, Authorised Operations Role, or Authorised Audit Role may retrieve execution details.",
        "The API returns persisted state only and does not alter execution state, cancellation status, checkpoints, artifacts, or evidence.",
        "Execution data is scoped to the caller\u0027s authorised ownership and organisational access boundary.",
        "Artifact retrieval references are returned only when the caller is authorised for the referenced artifact and a retrieval reference is available.",
        "Evidence references are restricted to authorised evidence access and do not expose secrets, raw credentials, prohibited source content, or sensitive technical diagnostics.",
        "A retrievable evidence reference is persisted and returned for every execution state, including Submitted, in-progress, terminal, Failed, Cancelled, and TimedOut states.",
        "Completed and CompletedWithWarnings are technical execution states only and do not indicate business acceptance, UAT approval, security-risk acceptance, operational acceptance, production-release approval, production activation, or rollback approval.",
        "Completed responses contain no unresolved findings.",
        "CompletedWithWarnings responses contain only explicitly execution-profile-authorised non-blocking warnings; unresolved Open, Blocked, or GovernanceReviewRequired findings and findings with Medium, High, or Critical severity are not permitted.",
        "Detailed findings and repository fingerprint information must be filtered according to the caller\u0027s approved visibility policy.",
        "When includePhaseDetails is false, phaseResults is omitted from the response.",
        "When includeFindings is false, findings is omitted from the response."
      ],
      "databaseTablesUsed": [
        "MigrationExecution",
        "ExecutionCancellationRequest"
      ],
      "storedProceduresOrSqlQueriesRequired": [
        "SELECT ExecutionId, CancellationRequestedAtUtc, CancellationRequestedByPrincipalId, and CancellationReason from mig.MigrationExecution by ExecutionId.",
        "SELECT ExecutionId, RequestStatus, RequestedAtUtc, ProcessingStartedAtUtc, and CompletedAtUtc from mig.ExecutionCancellationRequest by ExecutionId.",
        "Execution-state retrieval is implemented through the MigrationExecution persistence record and ExecutionCancellationRequest persistence record. Execution profile, timestamps, terminal reason, phase results, findings, artifact references, evidence references, and trace metadata are retrieved through the approved execution-state, artifact, evidence, and observability retrieval interfaces associated with the execution record; physical storage schemas for those interfaces are not defined in the supplied data model."
      ],
      "externalApiDependencies": [],
      "transactionRequirement": "Read-only consistent retrieval. The MigrationExecution record and ExecutionCancellationRequest status must be read from a consistent persisted view; no write transaction is performed.",
      "loggingRequirement": "Log request receipt, authenticated principal identifier, executionId, authorisation result, response status, duration, and correlation/trace identifier. Do not log authentication credentials, secret values, raw source content, signed retrieval URLs, or restricted evidence contents.",
      "auditRequirement": "Persist an access-decision audit record in the approved audit and observability platform for execution-status retrieval containing caller identity, executionId, timestamp, source, authorisation outcome, correlation identifier, and response outcome. Restrict records to authorised personnel, protect them from modification, and apply approved retention, archival, deletion, legal-hold, backup, restore, and access-control policies.",
      "exceptionHandling": "Map validation failures to controlled 400 responses, authentication failures to 401, authorisation failures to 403, and missing or inaccessible executions to 404 without leaking execution existence across access boundaries. All error responses use {traceId, code, message, details}. Log detailed technical exceptions securely and return a safe 500 response with traceId for unexpected failures.",
      "securityConsiderations": [
        "Enforce authentication using the approved central identity-provider authentication policy and approved policy-based authorisation before exposing execution information.",
        "Apply ownership, tenant, organisation, and business-unit boundaries where configured for the execution.",
        "Treat execution findings, artifact references, evidence references, repository fingerprints, and source revisions as potentially sensitive operational data.",
        "Do not disclose secrets, credentials, private keys, raw provider metadata, unredacted prompts, source code, or detailed internal diagnostics in the response.",
        "Use opaque, time-limited, restricted retrieval references for artifacts and evidence where downloads are authorised.",
        "Generate or propagate a correlation identifier and protect detailed trace access using approved support, operations, security, audit, and governance policies.",
        "Ensure the endpoint is read-only and cannot be used to change execution state, trigger a retry, publish artifacts, or cancel execution."
      ],
      "sampleRequest": {
        "httpMethod": "GET",
        "url": "/api/migrations/2d8b2d43-0c67-4ca7-8c5f-54f479f158fd?includePhaseDetails=true\u0026includeFindings=true",
        "headers": {
          "Authorization": "\u003Capproved-authentication-credential\u003E",
          "X-Correlation-ID": "f55cae5d1d3a4f9bbf43b8cd9b7b5451",
          "Accept": "application/json"
        }
      },
      "sampleResponse": {
        "executionId": "2d8b2d43-0c67-4ca7-8c5f-54f479f158fd",
        "state": "Testing",
        "repositoryFingerprint": "sha256:8a53b84e0b21c33dfd9e6de9e9c59a33f7f9ce8e15f2af0a5ce01fc7d3d77a4c",
        "inputCommit": "a4d6c8829c1af6d3b80d91aa4968553a0f1e527e",
        "executionProfile": {
          "profileId": "dotnet10-webapi-standard",
          "version": "1.0.0"
        },
        "createdAt": "2026-08-07T10:15:30Z",
        "updatedAt": "2026-08-07T10:38:12Z",
        "terminalReason": null,
        "cancellation": {
          "requested": false,
          "requestedAt": null,
          "requestStatus": null
        },
        "phaseResults": [
          {
            "phase": "Submission",
            "status": "Succeeded",
            "attempt": 1,
            "startedAt": "2026-08-07T10:15:30Z",
            "completedAt": "2026-08-07T10:15:35Z",
            "checkpointReference": null,
            "summary": "Authorised request accepted and execution identity created.",
            "findingCount": 0
          },
          {
            "phase": "Ingestion",
            "status": "Succeeded",
            "attempt": 1,
            "startedAt": "2026-08-07T10:15:36Z",
            "completedAt": "2026-08-07T10:20:10Z",
            "checkpointReference": "chkpt-001",
            "summary": "Source package ingested, scanned, fingerprinted, and inventoried.",
            "findingCount": 0
          },
          {
            "phase": "Analysis",
            "status": "Succeeded",
            "attempt": 1,
            "startedAt": "2026-08-07T10:20:11Z",
            "completedAt": "2026-08-07T10:24:00Z",
            "checkpointReference": "chkpt-002",
            "summary": "Project, dependency, configuration, and test discovery completed.",
            "findingCount": 0
          },
          {
            "phase": "Planning",
            "status": "Succeeded",
            "attempt": 1,
            "startedAt": "2026-08-07T10:24:01Z",
            "completedAt": "2026-08-07T10:27:00Z",
            "checkpointReference": "chkpt-003",
            "summary": "Approved recipes, policy decisions, and validation plan were selected.",
            "findingCount": 0
          },
          {
            "phase": "Transformation",
            "status": "Succeeded",
            "attempt": 1,
            "startedAt": "2026-08-07T10:27:01Z",
            "completedAt": "2026-08-07T10:32:00Z",
            "checkpointReference": "chkpt-005",
            "summary": "Approved transformation patches were applied and validated.",
            "findingCount": 0
          },
          {
            "phase": "Build",
            "status": "Succeeded",
            "attempt": 1,
            "startedAt": "2026-08-07T10:32:01Z",
            "completedAt": "2026-08-07T10:38:11Z",
            "checkpointReference": "chkpt-006",
            "summary": "Approved restore, build, and required scans completed successfully.",
            "findingCount": 0
          },
          {
            "phase": "Testing",
            "status": "InProgress",
            "attempt": 1,
            "startedAt": "2026-08-07T10:38:12Z",
            "completedAt": null,
            "checkpointReference": "chkpt-007",
            "summary": "Required tests are running in isolated dependencies.",
            "findingCount": 0
          }
        ],
        "findings": [],
        "artifacts": [
          {
            "artifactId": "art-2d8b2d43-source",
            "artifactType": "MigratedSource",
            "name": "migration-workspace-checkpoint-007.zip",
            "integrityHash": "sha256:9f1707855916dbd6cda24db992bbd7901b48715ce7fc781497d89d6cb1f785f7",
            "retrievalReference": null
          }
        ],
        "evidence": {
          "evidenceReference": "evidence://migrations/2d8b2d43-0c67-4ca7-8c5f-54f479f158fd",
          "integrityHash": "sha256:3e1292d6395e62dccd4f432856ceea4045600ab4d223c602bbd46639f8e5e4d9",
          "manifestAvailable": true
        },
        "traceId": "f55cae5d1d3a4f9bbf43b8cd9b7b5451"
      }
    }
  },
  {
    "ApiId": "API_003",
    "Detail": {
      "apiId": "API_003",
      "apiName": "Cancel Migration Execution",
      "purpose": "Requests authorised controlled cancellation of a migration execution, records the request and reason, stops further scheduling, and initiates cancellation processing by the Migration Orchestrator.",
      "module": "Migration Request API / Cancellation Management",
      "httpMethod": "POST",
      "endpointUrl": "/api/migrations/{executionId}/cancel",
      "authenticationRequirement": "Bearer token authentication is required. The authenticated principal identity must be recorded with the cancellation request.",
      "authorizationRoles": [
        "Requester with Cancellation Permission",
        "Execution Owner",
        "Authorised Operations Role"
      ],
      "requestHeaders": [
        {
          "name": "Authorization",
          "required": true,
          "type": "string",
          "description": "Bearer access token for the authenticated requester."
        },
        {
          "name": "X-Correlation-ID",
          "required": false,
          "type": "string",
          "description": "Caller-supplied correlation identifier; a server-generated identifier is used when omitted."
        }
      ],
      "routeParameters": [
        {
          "name": "executionId",
          "type": "uuid",
          "required": true,
          "description": "Unique identifier of the migration execution for which cancellation is requested."
        }
      ],
      "queryParameters": [],
      "requestBody": {
        "description": "Required cancellation reason supplied by the authorised requester.",
        "required": true
      },
      "requestDto": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "reason": {
            "type": "string",
            "maxLength": 2000,
            "description": "Required user-safe reason for requesting cancellation. Leading and trailing whitespace is trimmed; whitespace-only values are rejected.",
            "minLength": 1
          }
        },
        "required": [
          "reason"
        ]
      },
      "responseDto": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "executionId",
          "state",
          "cancellationRequestedAt",
          "traceId"
        ],
        "properties": {
          "executionId": {
            "type": "string",
            "format": "uuid",
            "description": "Migration execution identifier."
          },
          "state": {
            "type": "string",
            "enum": [
              "Submitted",
              "Ingesting",
              "BaselineCapturing",
              "Analysing",
              "Planning",
              "Transforming",
              "Building",
              "Remediating",
              "Testing",
              "Validating"
            ],
            "description": "Persisted execution state at the time cancellation was accepted; terminal cancellation processing continues asynchronously."
          },
          "cancellationRequestedAt": {
            "type": "string",
            "format": "date-time",
            "description": "UTC timestamp at which the cancellation request was accepted."
          },
          "traceId": {
            "type": "string",
            "description": "Correlation identifier for support investigation."
          }
        }
      },
      "errorResponseDto": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "traceId",
          "code",
          "message",
          "details"
        ],
        "properties": {
          "traceId": {
            "type": "string",
            "description": "Correlation identifier for support investigation."
          },
          "code": {
            "type": "string",
            "description": "Stable machine-readable error code."
          },
          "message": {
            "type": "string",
            "description": "User-safe error message."
          },
          "details": {
            "type": "object",
            "description": "Structured user-safe error details that do not expose sensitive technical information."
          }
        }
      },
      "successResponse": {
        "statusCode": 202,
        "description": "Cancellation request has been accepted and persisted. The execution transitions to Cancelled only after active work is terminated, checkpoint and evidence are preserved, and cleanup is attempted.",
        "body": {
          "executionId": "6b357ddc-6a03-45a7-a503-4d98e012ef28",
          "state": "Building",
          "cancellationRequestedAt": "2026-08-07T14:30:00Z",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1"
        }
      },
      "failureResponses": [
        {
          "statusCode": 400,
          "code": "INVALID_CANCELLATION_REQUEST",
          "message": "The execution identifier or cancellation request is invalid.",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1",
          "details": {}
        },
        {
          "statusCode": 401,
          "code": "UNAUTHENTICATED",
          "message": "Authentication is required to request cancellation.",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1",
          "details": {}
        },
        {
          "statusCode": 403,
          "code": "CANCELLATION_NOT_AUTHORISED",
          "message": "The authenticated principal is not permitted to cancel this migration execution.",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1",
          "details": {}
        },
        {
          "statusCode": 404,
          "code": "MIGRATION_EXECUTION_NOT_FOUND",
          "message": "The requested migration execution was not found or is not accessible.",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1",
          "details": {}
        },
        {
          "statusCode": 409,
          "code": "EXECUTION_ALREADY_TERMINAL",
          "message": "Cancellation cannot be requested because the migration execution is already in a terminal state.",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1",
          "details": {}
        },
        {
          "statusCode": 409,
          "code": "CANCELLATION_ALREADY_REQUESTED",
          "message": "A cancellation request already exists for this migration execution.",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1",
          "details": {}
        },
        {
          "statusCode": 500,
          "code": "CANCELLATION_REQUEST_FAILED",
          "message": "The cancellation request could not be recorded. Retry using the trace identifier if the issue persists.",
          "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1",
          "details": {}
        }
      ],
      "httpStatusCodes": [
        202,
        400,
        401,
        403,
        404,
        409,
        500
      ],
      "validationRules": [
        "executionId must be a valid UUID.",
        "The target execution must exist and be visible to the authenticated principal.",
        "reason is required, must contain meaningful non-whitespace text after trimming, and must contain no more than 2,000 characters.",
        "The request body must not contain properties other than reason.",
        "Cancellation acceptance must create an ExecutionCancellationRequest only for a non-terminal execution; terminal executions cannot be cancelled.",
        "Only one cancellation request may exist for an execution.",
        "The authenticated principal identifier must be captured for every accepted cancellation request.",
        "A correlation identifier must be accepted from X-Correlation-ID or generated by the service."
      ],
      "businessRules": [
        "Cancellation may be requested only by a requester with cancellation permission, the execution owner, or an authorised operations role.",
        "The API accepts and records a cancellation request; it does not synchronously guarantee that all active child processes have terminated.",
        "The API records cancellation intent and publishes the internal MigrationCancellationRequested message for Migration Orchestrator processing.",
        "After acceptance, the control plane stops scheduling new work and propagates cancellation to active workers, including build, test, baseline, workspace, Codex CLI, and dependent child processes.",
        "Cancellation processing preserves the latest safe checkpoint, patch lineage, workspace revision, and available evidence references.",
        "A cancelled execution must not automatically resume.",
        "The execution transitions to Cancelled only after cancellation processing, evidence capture, and cleanup attempt are complete.",
        "The cancellation request must be auditable with requester identity, reason, timestamp, correlation identifier, processing outcome, checkpoint, and cleanup result."
      ],
      "databaseTablesUsed": [
        "MigrationExecution",
        "ExecutionCancellationRequest"
      ],
      "storedProceduresOrSqlQueriesRequired": [
        "Within a serializable transaction, read mig.MigrationExecution by ExecutionId using update and hold locks, verify that the execution is accessible to the requesting principal, and verify that no existing ExecutionCancellationRequest exists for the execution.",
        "Atomically insert ExecutionCancellationRequest with RequestStatus=\u0027Requested\u0027, RequestedByPrincipalId, Reason, and RequestedAtUtc; enforce the unique ExecutionId constraint to prevent duplicate cancellation requests.",
        "Atomically update MigrationExecution.CancellationRequestedAtUtc, CancellationRequestedByPrincipalId, and CancellationReason when the cancellation request is created.",
        "Publish the internal MigrationCancellationRequested message only after the cancellation request is durably committed; reconciliation must identify any publication failure and avoid reporting acceptance until the durable request is created."
      ],
      "externalApiDependencies": [],
      "transactionRequirement": "A single database transaction is required to validate execution access, prevent duplicate cancellation requests, create the unique cancellation request, and record cancellation request metadata on MigrationExecution. Cancellation signal propagation and worker termination occur asynchronously after durable acceptance through internal orchestration messaging.",
      "loggingRequirement": "Log the request receipt, authenticated principal identifier, execution identifier, cancellation reason presence, correlation identifier, authorisation decision, idempotency/duplicate outcome, database transaction outcome, internal orchestration signal publication outcome, and errors. Do not log bearer tokens, secrets, raw provider credentials, or sensitive source content.",
      "auditRequirement": "Create protected audit evidence for accepted and denied cancellation requests. Accepted records must include execution ID, requester principal ID, requester role or permission basis, source interface, reason, UTC timestamp, correlation ID, request status, processing result, active-process termination result, checkpoint reference, cleanup result, and final execution state when available.",
      "exceptionHandling": "Return the standard error contract containing traceId, code, message, and details for every failure response. Map malformed input to 400, missing authentication to 401, failed authorisation to 403, unavailable execution to 404, terminal or duplicate cancellation conditions to 409, and unexpected persistence or orchestration failures to 500. Technical diagnostics remain in restricted logs and evidence stores.",
      "securityConsiderations": [
        "Enforce bearer-token authentication and least-privilege role or claims authorisation before exposing execution existence or state.",
        "Apply resource-level authorisation so requesters can cancel only executions they own or are explicitly permitted to manage.",
        "Treat cancellation reason as untrusted input; validate length, encode before display, and prevent log injection.",
        "Do not expose workspace paths, child-process details, source content, secrets, provider credentials, or internal diagnostics in API responses.",
        "Propagate correlation identifiers for secure support investigation and audit correlation.",
        "Use parameterized data access, transaction locking, and the unique ExecutionCancellationRequest ExecutionId constraint to prevent injection and cancellation race conditions.",
        "Restrict cancellation processing messages to internal trusted orchestration channels."
      ],
      "sampleRequest": {
        "headers": {
          "Authorization": "Bearer \u003Caccess-token\u003E",
          "X-Correlation-ID": "b8cf9d95ab7045eba4106c3dc46a82e1"
        },
        "path": "/api/migrations/6b357ddc-6a03-45a7-a503-4d98e012ef28/cancel",
        "body": {
          "reason": "Migration no longer required for the selected source revision."
        }
      },
      "sampleResponse": {
        "executionId": "6b357ddc-6a03-45a7-a503-4d98e012ef28",
        "state": "Building",
        "cancellationRequestedAt": "2026-08-07T14:30:00Z",
        "traceId": "b8cf9d95ab7045eba4106c3dc46a82e1"
      },
      "sourceDocuments": [
        "MID_LEVEL_DESIGN",
        "HLD"
      ],
      "relatedUseCaseIds": [
        "UC_003"
      ]
    }
  },
  {
    "ApiId": "API_004",
    "Detail": {
      "apiId": "API_004",
      "apiName": "Get Migration Artifacts",
      "purpose": "Returns the authorised immutable artifact manifest and restricted retrieval references for a migration execution without exposing artifact content, secrets, or internal storage locations.",
      "module": "Migration Request API / Artifact Store",
      "httpMethod": "GET",
      "endpointUrl": "/api/migrations/{executionId}/artifacts",
      "authenticationRequirement": "Authentication and caller identity validation shall use the approved identity and access-management mechanism. The implementation shall validate and propagate a correlation identifier to audit and observability records. Authentication method, claim mapping, and identity platform selection remain subject to approved security and architecture decisions.",
      "authorizationRoles": [
        "Authorised Requestor",
        "Authorised Operations Role",
        "Authorised Audit Role"
      ],
      "requestHeaders": [
        {
          "name": "Authorization",
          "required": true,
          "type": "string",
          "description": "Authentication credential in the format required by the approved identity and access-management mechanism."
        },
        {
          "name": "X-Correlation-ID",
          "required": false,
          "type": "string",
          "description": "Optional caller-provided correlation identifier. A server-generated identifier is used when omitted."
        }
      ],
      "routeParameters": [
        {
          "name": "executionId",
          "type": "uuid",
          "required": true,
          "description": "Unique identifier of the migration execution whose artifacts are requested."
        }
      ],
      "queryParameters": [],
      "requestBody": false,
      "requestDto": {},
      "responseDto": {
        "type": "object",
        "required": [
          "executionId",
          "artifactManifestHash",
          "artifacts",
          "traceId"
        ],
        "properties": {
          "executionId": {
            "type": "string",
            "format": "uuid",
            "description": "Migration execution identifier."
          },
          "artifactManifestHash": {
            "type": "string",
            "pattern": "^sha256:[0-9a-fA-F]{64}$",
            "description": "SHA-256 integrity hash for the canonical immutable artifact manifest, expressed as sha256 followed by a colon and 64 hexadecimal characters."
          },
          "artifacts": {
            "type": "array",
            "description": "Authorised artifact entries available to the caller.",
            "items": {
              "type": "object",
              "required": [
                "artifactId",
                "artifactType",
                "name",
                "integrityHash",
                "retrieval"
              ],
              "properties": {
                "artifactId": {
                  "type": "string",
                  "format": "uuid",
                  "description": "Immutable artifact identifier."
                },
                "artifactType": {
                  "type": "string",
                  "enum": [
                    "MigratedSourcePackage",
                    "PatchBundle",
                    "BuildOutput",
                    "MigrationReport",
                    "DataMigrationScript",
                    "RollbackScript",
                    "ReconciliationCheck",
                    "OtherApprovedArtifact"
                  ],
                  "description": "Classification of the artifact."
                },
                "name": {
                  "type": "string",
                  "description": "Logical artifact name."
                },
                "contentType": {
                  "type": "string",
                  "description": "Media type when applicable."
                },
                "sizeBytes": {
                  "type": "integer",
                  "format": "int64",
                  "minimum": 0,
                  "description": "Artifact size in bytes when the caller is authorised to view metadata."
                },
                "integrityHash": {
                  "type": "string",
                  "description": "Cryptographic integrity hash of the immutable artifact."
                },
                "createdAtUtc": {
                  "type": "string",
                  "format": "date-time",
                  "description": "UTC timestamp when the artifact was published."
                },
                "retrieval": {
                  "type": "object",
                  "required": [
                    "reference"
                  ],
                  "description": "Authorised restricted retrieval reference.",
                  "properties": {
                    "reference": {
                      "type": "string",
                      "description": "Opaque authorised retrieval handle that does not disclose internal storage topology."
                    }
                  }
                }
              }
            }
          },
          "traceId": {
            "type": "string",
            "description": "Correlation identifier for support investigation."
          }
        }
      },
      "errorResponseDto": {
        "type": "object",
        "required": [
          "traceId",
          "code",
          "message",
          "details"
        ],
        "properties": {
          "traceId": {
            "type": "string",
            "description": "Correlation identifier for support investigation."
          },
          "code": {
            "type": "string",
            "description": "Stable controlled error code."
          },
          "message": {
            "type": "string",
            "description": "Safe actionable error message."
          },
          "details": {
            "type": "object",
            "description": "Safe structured error details that exclude secrets, credentials, internal paths, storage topology, and implementation diagnostics."
          }
        }
      },
      "successResponse": {
        "statusCode": 200,
        "description": "Artifact manifest and authorised retrieval references returned.",
        "contentType": "application/json"
      },
      "failureResponses": [
        {
          "statusCode": 400,
          "code": "InvalidExecutionId",
          "message": "The executionId route parameter is not a valid identifier.",
          "contentType": "application/json",
          "responseDto": {
            "$ref": "#/errorResponseDto"
          }
        },
        {
          "statusCode": 401,
          "code": "Unauthenticated",
          "message": "Authentication is required to retrieve migration artifacts.",
          "contentType": "application/json",
          "responseDto": {
            "$ref": "#/errorResponseDto"
          }
        },
        {
          "statusCode": 403,
          "code": "ArtifactAccessDenied",
          "message": "The caller is not authorised to access artifacts for this migration execution.",
          "contentType": "application/json",
          "responseDto": {
            "$ref": "#/errorResponseDto"
          }
        },
        {
          "statusCode": 404,
          "code": "MigrationExecutionNotFound",
          "message": "The requested migration execution was not found.",
          "contentType": "application/json",
          "responseDto": {
            "$ref": "#/errorResponseDto"
          }
        },
        {
          "statusCode": 500,
          "code": "ArtifactRetrievalFailed",
          "message": "The artifact manifest could not be retrieved. Use the traceId when contacting support.",
          "contentType": "application/json",
          "responseDto": {
            "$ref": "#/errorResponseDto"
          }
        }
      ],
      "httpStatusCodes": [
        200,
        400,
        401,
        403,
        404,
        500
      ],
      "validationRules": [
        "executionId must be a non-empty valid UUID.",
        "The request must not include a request body.",
        "The authentication credential must be valid according to the approved identity and access-management mechanism.",
        "If supplied, X-Correlation-ID must be a valid non-empty correlation identifier within the approved length and character policy.",
        "Artifact retrieval references must be emitted only after manifest integrity and caller authorisation checks pass.",
        "artifactManifestHash must be a SHA-256 hash in the form sha256:\u003C64 hexadecimal characters\u003E.",
        "Each retrieval reference must be an opaque authorised handle and must not disclose internal storage topology."
      ],
      "businessRules": [
        "Only an Authorised Requestor with access to the execution, an Authorised Operations Role, or an Authorised Audit Role may retrieve the artifact manifest.",
        "The API returns artifact metadata and authorised retrieval references only; it does not stream artifact content.",
        "Artifacts and manifest entries are immutable once published.",
        "A retrieval reference must not disclose internal storage topology, credentials, or secret values.",
        "The endpoint does not imply business acceptance, UAT approval, security-risk acceptance, operational acceptance, production release approval, production activation, or rollback approval."
      ],
      "databaseTablesUsed": [
        "MigrationExecution"
      ],
      "storedProceduresOrSqlQueriesRequired": [
        "SELECT ExecutionId FROM mig.MigrationExecution WHERE ExecutionId = @ExecutionId to verify that the migration execution exists before artifact-manifest retrieval."
      ],
      "externalApiDependencies": [
        "Approved identity and access-management capability for authentication and role or claim evaluation.",
        "Approved observability and audit capability for correlation, access-decision, and failure telemetry."
      ],
      "transactionRequirement": "Read-only operation. Use a consistent read for execution existence and manifest publication state; no database transaction is required for artifact-content retrieval. Retrieval-reference issuance must be bound to the authorised caller and immutable manifest version.",
      "loggingRequirement": "Log request receipt, authenticated principal identifier, authorisation decision, executionId, manifest hash when available, outcome, HTTP status, and traceId. Do not log retrieval references, artifact content, secrets, credentials, tokens, or internal storage paths.",
      "auditRequirement": "Create an immutable audit record for each artifact-manifest access decision, including caller identity, caller role or claims context, executionId, timestamp, source context, authorisation outcome, returned artifact identifiers, and correlation identifier. Restrict audit records to authorised personnel and protect them from unauthorised modification. Retention, archival, deletion, backup, restoration, and legal-hold handling shall follow the approved records-management, security, and compliance policy; applicable policy values remain to be confirmed during discovery and approval.",
      "exceptionHandling": "Return the standard controlled error contract containing traceId, code, message, and safe details for every failure response. Map validation failures to 400, authentication failures to 401, authorisation failures to 403, missing execution to 404, and unexpected manifest or retrieval-reference failures to 500. Log detailed technical diagnostics securely and never expose storage implementation details or sensitive information to the caller.",
      "securityConsiderations": [
        "Enforce least-privilege role or claims-based access at the execution and artifact level.",
        "Validate that an Authorised Requestor is entitled to the requested execution; do not rely on executionId obscurity.",
        "Do not expose internal object-store URLs, bucket names, filesystem paths, credentials, tokens, encryption keys, or unredacted artifact content.",
        "Verify artifact manifest integrity before returning retrieval metadata.",
        "Protect against insecure direct object reference attacks by checking caller access for every request.",
        "Propagate and audit correlation identifiers without allowing caller-provided identifiers to overwrite trusted security context.",
        "Apply response headers and cache controls that prevent unauthorised intermediary caching of restricted artifact references.",
        "Identity mechanism, claim mapping, retrieval-reference implementation, storage product, and observability platform must be selected only through approved security and architecture decisions."
      ],
      "sampleRequest": {
        "httpMethod": "GET",
        "url": "/api/migrations/8fd7cfd2-cd4e-4df3-98ac-31f497ad2c05/artifacts",
        "headers": {
          "Authorization": "\u003Capproved-authentication-credential\u003E",
          "X-Correlation-ID": "3e7600a6-2bd0-4f0f-9939-0af8befa824d"
        }
      },
      "sampleResponse": {
        "executionId": "8fd7cfd2-cd4e-4df3-98ac-31f497ad2c05",
        "artifactManifestHash": "sha256:4d5020d25e379344346a3d8699826a3b8f64e513b4c26b6ca4f6bf5a5327bc87",
        "artifacts": [
          {
            "artifactId": "c478d7c0-06d6-49b1-a67e-bae9e581df6b",
            "artifactType": "MigratedSourcePackage",
            "name": "migrated-source-package.zip",
            "contentType": "application/zip",
            "sizeBytes": 2845712,
            "integrityHash": "sha256:26fb4af568b07cb80576c997f5e1f0a2d58c5dd8a5c32d79322db2ba68bf2e64",
            "createdAtUtc": "2026-08-07T14:30:00Z",
            "retrieval": {
              "reference": "retrieval_01J4Q8H7YR9B6M4P2K3N5D8F1A"
            }
          },
          {
            "artifactId": "f0703d1b-2595-4626-b4b9-9039d188a43b",
            "artifactType": "MigrationReport",
            "name": "migration-report.json",
            "contentType": "application/json",
            "sizeBytes": 48391,
            "integrityHash": "sha256:60cc9f6241d7c0294a3b3c8cc6abff15fe6cfd96480a1f97a88c91e7c5483415",
            "createdAtUtc": "2026-08-07T14:30:02Z",
            "retrieval": {
              "reference": "retrieval_01J4Q8J2VC6T9R3W7X5Y8Z1B4C"
            }
          }
        ],
        "traceId": "3e7600a6-2bd0-4f0f-9939-0af8befa824d"
      },
      "sourceDocuments": [
        "MID_LEVEL_DESIGN",
        "HLD"
      ],
      "relatedUseCaseIds": [
        "UC_004"
      ],
      "relatedScreenIds": [
        "SCR_003"
      ],
      "traceability": {
        "catalogSummaryApiId": "API_004",
        "mldSections": [
          "API Specifications: GET /api/migrations/{executionId}/artifacts",
          "Middleware Configuration",
          "Error Handling \u0026 Logging Framework",
          "Monitoring \u0026 Observability Design"
        ],
        "hldSections": [
          "Component Architecture: Artifact Store",
          "Security Architecture",
          "Data Architecture",
          "Tracing Strategy"
        ],
        "frdRequirementIds": [
          "SEC-0001",
          "SEC-0003",
          "SEC-0004",
          "SEC-0005",
          "FR-0008",
          "FR-0009",
          "FR-0010",
          "FR-0012",
          "FR-0013",
          "FR-0014",
          "DATA-0001",
          "DATA-0004"
        ]
      }
    }
  },
  {
    "ApiId": "API_005",
    "Detail": {
      "apiId": "API_005",
      "apiName": "Get Migration Evidence",
      "purpose": "Returns the authorised evidence manifest, integrity hashes, terminal technical-result evidence, and restricted retrieval references for a migration execution without exposing secrets, raw credentials, or unauthorised source content.",
      "module": "Migration Request API/UI - Evidence Retrieval",
      "httpMethod": "GET",
      "endpointUrl": "/api/migrations/{executionId}/evidence",
      "authenticationRequirement": "Bearer token authentication is required. The caller identity and correlation identifier must be captured for access-control, audit, and support correlation.",
      "authorizationRoles": [
        "Authorised Requestor",
        "Authorised Operations Role",
        "Authorised Audit Role"
      ],
      "requestHeaders": [
        {
          "name": "Authorization",
          "required": true,
          "type": "string",
          "description": "Bearer access token for the authenticated caller."
        },
        {
          "name": "X-Correlation-ID",
          "required": false,
          "type": "string",
          "description": "Caller-provided correlation identifier; a server-generated identifier is used when omitted."
        },
        {
          "name": "Accept",
          "required": false,
          "type": "string",
          "description": "Requested response media type. Supported value is application/json."
        }
      ],
      "routeParameters": [
        {
          "name": "executionId",
          "type": "string (UUID format)",
          "required": true,
          "description": "Unique identifier of the migration execution whose evidence manifest is requested. Validate UUID format before the execution-existence query."
        }
      ],
      "queryParameters": [],
      "requestBody": {
        "description": "No request body is permitted for this GET operation.",
        "required": false
      },
      "requestDto": {},
      "responseDto": {
        "executionId": "string (UUID)",
        "terminalState": {
          "type": "string",
          "nullable": true,
          "description": "Terminal technical execution state when available; null for non-terminal executions.",
          "enum": [
            "Completed",
            "CompletedWithWarnings",
            "Failed",
            "Cancelled",
            "TimedOut"
          ]
        },
        "evidenceManifestId": "string",
        "repositoryFingerprint": "string",
        "executionProfile": {
          "profileId": "string",
          "version": "string",
          "integrityHash": "string"
        },
        "integrity": {
          "manifestHash": "string",
          "hashAlgorithm": "string"
        },
        "evidenceItems": [
          {
            "evidenceType": "string",
            "description": "string",
            "integrityHash": "string",
            "createdAtUtc": "string",
            "restrictedRetrievalReference": "string (opaque bounded signed reference; the referenced retrieval operation independently enforces execution-level and evidence-item-level authorisation)"
          }
        ],
        "traceId": "string"
      },
      "successResponse": {
        "statusCode": 200,
        "description": "Evidence manifest returned for an existing execution after successful authentication and authorisation.",
        "contentType": "application/json"
      },
      "failureResponses": [
        {
          "statusCode": 400,
          "traceId": "string",
          "code": "INVALID_EXECUTION_ID",
          "message": "The executionId route parameter is invalid.",
          "details": {}
        },
        {
          "statusCode": 401,
          "traceId": "string",
          "code": "UNAUTHENTICATED",
          "message": "Authentication is required to retrieve migration evidence.",
          "details": {}
        },
        {
          "statusCode": 403,
          "traceId": "string",
          "code": "EVIDENCE_ACCESS_DENIED",
          "message": "The caller is not authorised to access evidence for this migration execution.",
          "details": {}
        },
        {
          "statusCode": 404,
          "traceId": "string",
          "code": "EXECUTION_NOT_FOUND",
          "message": "The requested migration execution does not exist or is not visible to the caller.",
          "details": {}
        },
        {
          "statusCode": 409,
          "traceId": "string",
          "code": "EVIDENCE_NOT_AVAILABLE",
          "message": "Evidence is not yet available for the current execution state.",
          "details": {}
        },
        {
          "statusCode": 500,
          "traceId": "string",
          "code": "EVIDENCE_RETRIEVAL_FAILED",
          "message": "The evidence manifest could not be retrieved. Use the traceId for authorised support investigation.",
          "details": {}
        }
      ],
      "httpStatusCodes": [
        200,
        400,
        401,
        403,
        404,
        409,
        500
      ],
      "validationRules": [
        "executionId must be a valid non-empty UUID migration execution identifier and must be validated before the execution-existence query.",
        "The request body must be absent.",
        "Authorization header must contain a valid bearer token.",
        "If supplied, X-Correlation-ID must meet the platform correlation-identifier format and length constraints.",
        "The response must exclude secret values, credentials, tokens, private keys, prohibited source content, and raw provider authentication material.",
        "Restricted retrieval references must be returned only when the caller is authorised to access the corresponding evidence item."
      ],
      "businessRules": [
        "Evidence may be retrieved only by the authorised requestor, authorised operations role, or authorised audit role.",
        "Access is constrained to the requested execution; callers must not access evidence across restricted execution boundaries.",
        "The API returns evidence metadata and integrity hashes, not mutable evidence content.",
        "The evidence manifest must identify the execution, repository fingerprint, applicable execution profile, terminal state when available, and manifest integrity hash.",
        "Evidence must remain linked to the execution\u0027s persisted audit trail and correlation identifiers.",
        "Technical completion evidence does not constitute business acceptance, UAT approval, security-risk acceptance, operational acceptance, production-release approval, production activation, or rollback authorisation.",
        "If evidence is not yet published or cannot be integrity-validated, the API must not represent it as available."
      ],
      "databaseTablesUsed": [
        "MigrationExecution"
      ],
      "storedProceduresOrSqlQueriesRequired": [
        "SELECT ExecutionId FROM mig.MigrationExecution WHERE ExecutionId = @ExecutionId to confirm execution existence before evidence-store retrieval."
      ],
      "externalApiDependencies": [
        "Evidence Store for integrity-protected evidence manifest retrieval.",
        "Artifact/Evidence protected storage service for authorised bounded signed retrieval-reference generation and protected evidence-item retrieval when applicable.",
        "Central identity and access-management service for bearer-token validation and role or claims authorisation.",
        "Observability/Audit protected store for immutable access-decision audit records for successful and denied retrieval attempts."
      ],
      "transactionRequirement": "Read-only operation. Use a consistent read for execution-existence and authorisation context; no business-state mutation is permitted. Access-audit persistence, if implemented, must be independently durable and must not alter the evidence manifest.",
      "loggingRequirement": "Log request timestamp, executionId, authenticated principal identifier, authorisation outcome, correlation identifier, trace identifier, response status, evidence-manifest identifier where available, and retrieval failure category. Do not log secrets, credentials, signed retrieval tokens, raw source content, or sensitive evidence payloads.",
      "auditRequirement": "Create an immutable access-decision audit record for successful and denied evidence retrieval attempts, including caller identity, executionId, role or claims basis, timestamp, source context, correlation identifier, trace identifier, outcome, and applicable evidence-manifest identifier. Restrict audit access to authorised personnel and protect records from unauthorised modification.",
      "exceptionHandling": "Map validation failures to controlled 400 responses, missing authentication to 401, denied access to 403, absent or concealed executions to 404, unpublished or integrity-unavailable evidence to 409, and unexpected persistence or evidence-store failures to 500. Return only a safe message, error code, traceId, and safe details; record detailed technical diagnostics in protected logs.",
      "securityConsiderations": [
        "Enforce bearer-token authentication and least-privilege role or claims authorisation before disclosing execution existence or evidence metadata.",
        "Apply execution-level access controls to prevent cross-requestor, cross-tenant, organisation, or business-unit evidence access where applicable.",
        "Treat evidence retrieval references as restricted sensitive values; generate or disclose them only after authorisation, avoid logging them, and require the referenced retrieval operation to independently enforce execution-level and evidence-item-level authorisation or use an expiring bounded signed reference.",
        "Verify evidence-manifest integrity hash before returning the manifest; reject or fail safely on integrity-validation failure.",
        "Redact or omit secrets, credentials, tokens, private keys, connection strings, provider authentication data, and prohibited source content.",
        "Use encrypted transport and approved protected storage access for evidence retrieval.",
        "Record successful and denied access decisions in protected audit records with correlation and trace identifiers."
      ],
      "sampleRequest": {
        "method": "GET",
        "url": "/api/migrations/7a96e193-66c0-42b5-8d02-10c1f3a7e601/evidence",
        "headers": {
          "Authorization": "Bearer \u003Caccess-token\u003E",
          "X-Correlation-ID": "4c8c4598-7a3c-4549-8b7c-b1a146df9cc1",
          "Accept": "application/json"
        }
      },
      "sampleResponse": {
        "executionId": "7a96e193-66c0-42b5-8d02-10c1f3a7e601",
        "terminalState": "Completed",
        "evidenceManifestId": "evm-7a96e193-66c0-42b5-8d02-10c1f3a7e601",
        "repositoryFingerprint": "sha256:8e8a338bd2d60c3072aacd7f8c02d5d705b5b6f7169c7f26648c11a3f031b7ca",
        "executionProfile": {
          "profileId": "dotnet10-standard",
          "version": "1.0",
          "integrityHash": "sha256:423fd9184402f6cae0bf21c5b354c61f8a4b7c4a848060f7a427867941e63e75"
        },
        "integrity": {
          "manifestHash": "sha256:96e8610b6196b4b2caf3a1f7c38f7980ff64e2cd72f8d4cd5c5b2d84d112af31",
          "hashAlgorithm": "SHA-256"
        },
        "evidenceItems": [
          {
            "evidenceType": "buildValidation",
            "description": "Approved restore and build command results with structured diagnostics.",
            "integrityHash": "sha256:130d50e202a234c6b74f1a5c908403f6cf8a5dcbb8fbe2c0c96d484d2e1c5b48",
            "createdAtUtc": "2026-08-07T12:15:32Z",
            "restrictedRetrievalReference": "signed-reference:buildValidation:7a96e193-66c0-42b5-8d02-10c1f3a7e601"
          },
          {
            "evidenceType": "testValidation",
            "description": "Required test execution and protected expected-result verification evidence.",
            "integrityHash": "sha256:2e8a1d4d8bf38148759b050bbf3128657b70b1c860193921d8f52d81a241cc3e",
            "createdAtUtc": "2026-08-07T12:19:08Z",
            "restrictedRetrievalReference": "signed-reference:testValidation:7a96e193-66c0-42b5-8d02-10c1f3a7e601"
          },
          {
            "evidenceType": "technicalValidation",
            "description": "Final technical validation decision, findings disposition, and reproducibility metadata.",
            "integrityHash": "sha256:9c2e0639ed0880e40d90ae646ac51342cf5d4be46706fcc5294e12ad788a04b7",
            "createdAtUtc": "2026-08-07T12:22:14Z",
            "restrictedRetrievalReference": "signed-reference:technicalValidation:7a96e193-66c0-42b5-8d02-10c1f3a7e601"
          }
        ],
        "traceId": "d67f2bf060814f3ebc563c08368be8b1"
      }
    }
  }
]
```

## Frontend-Backend Mapping Contracts
```json
[
  {
    "mappingId": "MAP_001",
    "screenId": "SCR_001",
    "actionName": "Submit migration request",
    "backendApiIds": [
      "API_001"
    ],
    "useCaseIds": [
      "UC_001"
    ],
    "notes": null
  },
  {
    "mappingId": "MAP_002",
    "screenId": "SCR_002",
    "actionName": "Load execution status",
    "backendApiIds": [
      "API_002"
    ],
    "useCaseIds": [
      "UC_002"
    ],
    "notes": null
  },
  {
    "mappingId": "MAP_003",
    "screenId": "SCR_002",
    "actionName": "Request execution cancellation",
    "backendApiIds": [
      "API_003"
    ],
    "useCaseIds": [
      "UC_003"
    ],
    "notes": null
  },
  {
    "mappingId": "MAP_004",
    "screenId": "SCR_003",
    "actionName": "Load artifact manifest",
    "backendApiIds": [
      "API_004"
    ],
    "useCaseIds": [
      "UC_004"
    ],
    "notes": null
  },
  {
    "mappingId": "MAP_005",
    "screenId": "SCR_004",
    "actionName": "Load evidence manifest",
    "backendApiIds": [
      "API_005"
    ],
    "useCaseIds": [
      "UC_005"
    ],
    "notes": null
  }
]
```

## Use Cases
| Use Case ID | Detail Loaded |
|---|---|
| UC_001 | yes |
| UC_002 | yes |
| UC_003 | yes |
| UC_004 | yes |
| UC_005 | yes |

## Canonical Use Case Flow Contracts
```json
[
  {
    "ItemId": "UC_001",
    "ItemKind": "use_case",
    "Detail": {
      "useCaseId": "UC_001",
      "useCaseName": "Submit Migration Source",
      "purpose": "Allow an Authorised Requestor to select a supported source channel, provide a valid source reference, and select an approved execution profile for a migration submission, subject to approved implementation decisions and persistence capabilities defined during detailed design.",
      "actor": "Authorised Requestor",
      "trigger": "The requestor selects Start Migration on the Migration Source Submission screen or submits an equivalent authorised API request.",
      "preconditions": [
        "The requestor is authenticated and authorised to create migration executions.",
        "The selected source channel is enabled by the active execution profile.",
        "The requestor has access to the selected source upload, repository, Git bundle, or approved provider reference.",
        "The selected execution profile and version are approved, immutable, and available.",
        "An Idempotency-Key request header is supplied.",
        "The source submission complies with applicable source type, size, integrity, security, and provider-access policies.",
        "The approved migration-execution persistence implementation is available to create and retain the execution, idempotency, source-acquisition, and audit records required by the API contract."
      ],
      "inputParameters": [
        {
          "name": "source.type",
          "type": "string",
          "required": true
        },
        {
          "name": "source.reference",
          "type": "string",
          "required": true
        },
        {
          "name": "source.provider",
          "type": "string",
          "required": false
        },
        {
          "name": "source.revision",
          "type": "string",
          "required": false
        },
        {
          "name": "source.credentialReference",
          "type": "string",
          "required": false
        },
        {
          "name": "inputCommit",
          "type": "string",
          "required": false
        },
        {
          "name": "executionProfileId",
          "type": "string",
          "required": true
        },
        {
          "name": "executionProfileVersion",
          "type": "string",
          "required": true
        },
        {
          "name": "requestedArtifactName",
          "type": "string",
          "required": false
        }
      ],
      "inputSource": "Migration Source Submission screen SCR_001 or an authorised API/CI-CD client using POST /api/migrations with Idempotency-Key and optional X-Correlation-ID request headers.",
      "output": "A newly created migration execution containing executionId, Submitted state, required repository fingerprint, idempotency key, and trace identifier, or a controlled error when required persistence capability is unavailable.",
      "mainFlow": [
        "The requestor opens the Migration Source Submission screen and the client loads authorised provider, credential-reference display, and approved execution-profile/version options through API_007.",
        "The system confirms that the requestor is authorised to submit a migration execution.",
        "The requestor selects a supported source channel such as local upload, GitHub repository, Git bundle, or another enabled provider.",
        "For local upload, the client transfers the selected package through API_006 and receives an immutable approved sourceReference; for remote providers, the requestor supplies the approved provider source reference and any source-channel-specific revision or approved credential reference.",
        "The requestor selects an approved execution profile and profile version.",
        "The requestor initiates the migration request.",
        "The system validates the request structure, source-channel requirements, execution-profile selection, and Idempotency-Key request header.",
        "The system validates that the selected provider is enabled and that the requestor is authorised to access the selected source.",
        "The system allocates a provisional execution identifier for source acquisition; this identifier is used as the required parent reference for source-acquisition persistence and is not returned as a successful submission until all required submission records are committed.",
        "The Source Acquisition Adapter creates or resolves an immutable source package or source reference for the provisional execution identifier, captures non-secret acquisition evidence, resolves the immutable revision where applicable, and calculates the repository fingerprint.",
        "The system validates that the approved persistence implementation can durably retain the execution identity, repository fingerprint, profile and version, idempotency decision, source-acquisition metadata, and required audit association.",
        "The system creates the MigrationExecution record in Submitted state using the required repository fingerprint and associates the persisted source-acquisition metadata and idempotency decision with the execution through the approved persistence implementation.",
        "The system records the submission, requester identity, source channel, profile selection, idempotency decision, and correlation identifier in audit and observability records.",
        "The system returns the execution identifier, Submitted state, required repository fingerprint, idempotency key, and trace identifier.",
        "The client navigates to the Migration Execution Status screen using the returned executionId."
      ],
      "alternativeFlow": [
        "For a local upload, the requestor selects or drag-and-drops an approved source package; the system uploads, validates, and normalises the package without accessing arbitrary paths on the requestor\u0027s local device.",
        "For a GitHub source, the requestor selects an approved repository and optional branch, tag, or commit; the system uses an approved delegated connection or credential reference to resolve and acquire the selected revision.",
        "For another enabled source provider, the requestor supplies the provider-specific source reference exposed by the user interface; the registered provider adapter acquires and normalises the source into the common immutable source contract.",
        "When an Idempotency-Key has already been used for a submission, the system returns the API contract\u0027s duplicate-submission response and does not create a duplicate execution.",
        "When no revision is supplied for a repository source, the system resolves the provider\u0027s selected revision and records the immutable resolved revision for reproducibility."
      ],
      "exceptionFlow": [
        "If the requestor is not authenticated, the system rejects the request without creating an execution.",
        "If the requestor lacks submission permission or source access permission, the system rejects the request and records an access-denied audit event.",
        "If the source type, provider, reference, execution profile, profile version, or Idempotency-Key request header is invalid or missing, the system returns a controlled validation error.",
        "If the selected provider is disabled, unsupported, or not authorised by the execution profile, the system rejects the request.",
        "If source acquisition fails because the repository is inaccessible, authentication fails, the requested revision cannot be resolved, the upload is incomplete, or integrity validation fails, the system records controlled failure evidence and does not schedule migration processing.",
        "If the source violates malware, prohibited-content, secret, size, type, or source-submission policy, the system rejects or quarantines the source and records the security finding.",
        "If a duplicate submission is detected for an Idempotency-Key, the system returns the API contract\u0027s controlled duplicate-submission response and prevents duplicate execution, patching, commit creation, and artifact publication.",
        "If the approved execution, idempotency, source-acquisition, or audit persistence capability is unavailable, the system returns a controlled system error with a trace identifier and does not report a successful submission.",
        "If persistence or audit recording fails, the system returns a controlled system error with a trace identifier and does not report a successful submission."
      ],
      "validationRules": [
        "source.type must identify a source channel enabled by the selected execution profile.",
        "source.reference is mandatory and must conform to the selected source provider\u0027s reference format.",
        "source.provider, when supplied, must match a registered enabled provider.",
        "source.revision, when supplied, must be valid for the selected provider and source reference.",
        "source.credentialReference, when supplied, must identify an approved delegated connection or secret reference; raw credentials are not accepted.",
        "inputCommit, when supplied for a repository source and a provider-resolved immutable revision is available, must equal that resolved immutable revision; otherwise the request must be rejected.",
        "executionProfileId and executionProfileVersion must identify an approved immutable execution profile.",
        "Idempotency-Key must be supplied as a request header and must not be included in the request body.",
        "X-Correlation-ID, when supplied, must be provided as a request header and must not be included in the request body.",
        "The approved persistence implementation must support durable execution identity, repository fingerprint, execution profile and version, idempotency, source-acquisition, and audit records before a successful submission can be returned.",
        "requestedArtifactName, when supplied, must comply with configured artifact naming policy.",
        "The request must contain no raw secrets, private keys, tokens, credentials, or prohibited sensitive values.",
        "The source package or acquired repository revision must satisfy configured source type, size, integrity, provider-access, malware, and prohibited-content controls."
      ],
      "businessRules": [
        "Only an Authorised Requestor may create a migration execution.",
        "The requestor must select exactly one source channel for each migration execution.",
        "Direct server-side access to arbitrary paths on a requestor\u0027s local computer is prohibited; local source must be transferred through the approved upload flow.",
        "GitHub and other remote sources must be acquired only through approved provider connections, delegated authorisation, or approved credential references.",
        "Original source must be preserved as immutable input; migration changes occur only in an isolated writable workspace after submission.",
        "Provider-specific source acquisition must be normalised into a common immutable source package or reference before downstream ingestion.",
        "Each execution must use an approved immutable execution profile and execution-profile version.",
        "The system must prevent duplicate active executions and duplicate artifact publication through approved idempotency controls.",
        "Raw provider credentials must not be persisted in the execution request, source package, logs, prompts, artifacts, or evidence.",
        "A successful submission creates a technical migration execution only; it does not grant business acceptance, UAT approval, security approval, operational acceptance, production release approval, production activation, or rollback authority.",
        "The system must return user-safe errors without exposing sensitive technical, provider, credential, or source-content details."
      ],
      "databaseTablesUsed": [
        "MigrationExecution",
        "ExecutionCancellationRequest"
      ],
      "externalServicesUsed": [
        "Source Acquisition Adapter",
        "API_007 migration submission configuration bootstrap",
        "API_006 approved local upload/source-acquisition service",
        "GitHub provider adapter when GitHub is selected",
        "Registered approved source-provider adapter when another provider is selected",
        "Identity and authorisation service",
        "Execution Profile and Policy Catalogue",
        "Approved migration-execution, idempotency, source-acquisition, and audit persistence implementation",
        "Observability and Audit service"
      ],
      "methodsRequired": [
        "UploadAndValidateLocalSourcePackage(file, requesterIdentity)",
        "GetMigrationSubmissionOptions(requesterIdentity)",
        "ValidateSubmissionRequest(request)",
        "AuthorizeMigrationSubmission(requesterIdentity)",
        "ValidateExecutionProfile(executionProfileId, executionProfileVersion)",
        "ValidateSourceProvider(sourceType, provider, executionProfile)",
        "AllocateProvisionalExecutionIdentity()",
        "AcquireAndNormalizeSource(source, provisionalExecutionId, requesterIdentity)",
        "ValidateSourceIntegrityAndPolicy(sourcePackage)",
        "ResolveImmutableRevision(sourceReference, requestedRevision)",
        "ValidateInputCommitMatchesResolvedRevision(inputCommit, resolvedRevision)",
        "ValidateSubmissionPersistenceCapability()",
        "CreateMigrationExecution(executionRequest)",
        "RecordSourceAcquisitionEvidence(executionId, acquisitionMetadata)",
        "RecordSubmissionAuditEvent(executionId, requesterIdentity, correlationId)",
        "CreateControlledErrorResponse(code, message, traceId)"
      ],
      "configurationRequired": [
        "Enabled source types and registered source-provider adapters.",
        "Local upload file type, size, integrity, and quarantine policies.",
        "Approved provider connection, delegated-authorisation, credential-reference, and network-egress configuration.",
        "Approved execution profiles, profile versions, support classifications, recipes, validation requirements, and policy boundaries.",
        "Idempotency key retention, duplicate detection, execution lineage, and publication-lock configuration.",
        "Approved durable persistence implementation for migration execution, idempotency, source-acquisition evidence, and audit association.",
        "Artifact naming policy.",
        "Authentication, authorisation, requester-role, and cancellation-permission policies.",
        "Source scanning, secret filtering, malware detection, prohibited-content, and source-submission policies.",
        "Correlation, audit logging, telemetry redaction, evidence storage, and retention configuration."
      ],
      "loggingRequired": "Record a correlated audit and observability event for every submission attempt, including requester identity, source type, provider identifier, non-secret source reference metadata, requested and resolved revision where available, execution-profile identifier and version, idempotency decision, execution identifier where created, state transition, acquisition outcome, validation failures, access decisions, trace identifier, and controlled error code. Do not log raw credentials, tokens, private keys, sensitive source content, or prohibited data.",
      "retryRequirement": "Submission creation is subject to the Idempotency-Key request header. Retry only transient source-acquisition, provider transport, or persistence failures according to the approved execution profile. Authentication, authorisation, invalid request, unsupported provider, policy rejection, integrity failure, prohibited-content, malformed source, duplicate submission, inconsistent inputCommit and resolved revision, and unavailable required persistence capability are non-retryable until the request, implementation, or governing policy is corrected.",
      "transactionRequirement": "A successful submission requires durable persistence of the MigrationExecution record, idempotency decision, source-acquisition association, and required audit association. The detailed persistence design must confirm whether these records are committed atomically or through an approved recoverable consistency mechanism; until an approved implementation provides the required durable records and consistency guarantees, the system must fail submission with a controlled error rather than report success.",
      "sampleInput": {
        "source": {
          "type": "github",
          "provider": "github",
          "reference": "github.com/organisation/legacy-order-service",
          "revision": "7e4d3a7f5d90e37c0a2d0b0e8a9302c9d7cb914f",
          "credentialReference": "github-connection-migration-requestor"
        },
        "inputCommit": "7e4d3a7f5d90e37c0a2d0b0e8a9302c9d7cb914f",
        "executionProfileId": "dotnet10-webapi-standard",
        "executionProfileVersion": "1.0",
        "requestedArtifactName": "legacy-order-service-net10"
      },
      "sampleOutput": {
        "executionId": "c8b044d1-13cd-4cdb-a64c-c438036cc452",
        "state": "Submitted",
        "repositoryFingerprint": "sha256:8d8a578db1f0444620cebb54eebcc3d0ff2bdcafaf95de8bafde22dcfe6fd8c1",
        "idempotencyKey": "b4e7075d-71cf-4b1d-a01f-8fd15fd4d10b",
        "traceId": "9f5ffeb5-32fd-45b2-9693-d5f6aa777315"
      }
    }
  },
  {
    "ItemId": "UC_002",
    "ItemKind": "use_case",
    "Detail": {
      "useCaseId": "UC_002",
      "useCaseName": "View Migration Execution Status",
      "purpose": "Allow an authorised requestor, execution owner, operations user, or audit user to retrieve persisted migration execution state, phase outcomes, findings, artifact references, evidence reference, execution identity, profile, retry lineage, timestamps, terminal result, and authorised cancellation information without modifying the execution.",
      "actor": "Authorised Requestor or Authorised Operational/Audit Role",
      "trigger": "The actor opens the Migration Execution Status screen or requests GET /api/migrations/{executionId}.",
      "preconditions": [
        "The actor is authenticated through the approved identity mechanism.",
        "The actor has permission to view the requested migration execution.",
        "The execution identifier identifies an existing migration execution.",
        "Migration execution status persistence includes repositoryFingerprint, inputCommit, executionProfileId, executionProfileVersion, state, stateVersion, retry lineage, createdAt, updatedAt, terminalReason, version, etag, phase results, findings, artifact references, and evidence reference.",
        "Cancellation-request information, where applicable, has been persisted by the cancellation workflow in mig.MigrationExecution and mig.ExecutionCancellationRequest."
      ],
      "inputParameters": [
        {
          "name": "executionId",
          "type": "UUID",
          "required": true
        },
        {
          "name": "X-Correlation-ID",
          "type": "string",
          "required": false
        }
      ],
      "inputSource": "Migration Execution Status screen SCR_002 or authenticated GET /api/migrations/{executionId} request through API_002, with correlationId bound to the optional X-Correlation-ID request header.",
      "output": "An authorised execution-status response containing execution identity, repository fingerprint, input commit where applicable, execution profile identifier and version, current state and state version, retry lineage, timestamps, terminal reason where applicable, phase results, findings, authorised artifact references, evidence reference, cancellation information, version, etag, and correlation identifier.",
      "mainFlow": [
        "The actor navigates to SCR_002 or submits an authenticated request to API_002 with an executionId.",
        "The system validates the executionId format and establishes or propagates the correlation identifier from the X-Correlation-ID request header.",
        "The system authenticates the actor and evaluates whether the actor is the authorised requestor, execution owner, authorised operations role, or authorised audit role with access to the execution.",
        "The system retrieves the persisted migration execution status, including execution identity, execution profile, state, phase outcomes, findings, artifact references, evidence reference, retry lineage, timestamps, terminal result, version, and etag.",
        "The system retrieves the related cancellation request, where present, from mig.ExecutionCancellationRequest and the cancellation summary fields from mig.MigrationExecution.",
        "The system reconciles cancellation information using mig.ExecutionCancellationRequest as the authoritative cancellation-request record when it exists; otherwise it returns the MigrationExecution cancellation summary only when no cancellation-request row exists and the summary fields are absent.",
        "The system assembles the authorised response with role-authorised status, phase outcome, finding, artifact-reference, evidence-reference, and cancellation information.",
        "The system omits secret values, raw credentials, prohibited source content, and restricted technical diagnostics from the response.",
        "The system returns the authorised execution status to the actor and records the authorised access decision, execution identifier, actor identity, outcome, and correlation identifier in audit and operational logs."
      ],
      "alternativeFlow": [
        "If no cancellation request exists and MigrationExecution cancellation summary fields are absent, the system returns cancellation.requested as false.",
        "If cancellation has been requested and mig.ExecutionCancellationRequest exists, the system returns cancellation information derived from the authoritative cancellation-request record and reconciled summary fields.",
        "If authorised artifact or evidence references are unavailable for the caller\u0027s role, the system returns the execution status without the restricted reference details."
      ],
      "exceptionFlow": [
        "If executionId is malformed, the system returns a controlled validation error with a correlation identifier.",
        "If the actor is unauthenticated, the system denies the request without exposing execution information.",
        "If the actor is authenticated but lacks access to the execution, the system denies the request without revealing whether the execution exists.",
        "If no matching execution exists, the system returns a controlled not-found result to an authorised actor.",
        "If persisted execution, status, or cancellation information cannot be read, the system returns a user-safe controlled error with a correlation identifier, logs restricted technical details, and does not expose infrastructure details.",
        "If cancellation summary fields and an existing cancellation-request record disagree, the system returns a controlled failure response using the standard error contract, records the inconsistency for authorised operations investigation, and does not infer cancellation status from conflicting records."
      ],
      "validationRules": [
        "executionId must be a valid UUID.",
        "The optional correlation identifier must be supplied through the X-Correlation-ID request header when provided.",
        "The request must contain an authenticated principal.",
        "The principal must satisfy the execution-level authorisation policy before any execution details are returned.",
        "mig.ExecutionCancellationRequest is the authoritative cancellation-request record when present; its requester, reason, request status, and timestamps must reconcile with the corresponding cancellation summary fields in mig.MigrationExecution. A mismatch is recorded as an integrity failure and returned as a controlled standard error response.",
        "Persisted execution status must include repositoryFingerprint, inputCommit where applicable, executionProfileId, executionProfileVersion, state, stateVersion, retry lineage, createdAt, updatedAt, terminalReason where applicable, version, etag, phase results, findings, artifact references, and evidence reference.",
        "Only references and metadata authorised for the caller\u0027s role may be returned.",
        "Responses must not include secrets, credentials, tokens, private keys, raw provider credentials, prohibited source content, or detailed restricted diagnostics."
      ],
      "businessRules": [
        "Viewing execution status is read-only and must not change execution state, retry lineage, checkpoints, artifact publication, evidence, or cancellation state.",
        "Authorised requestors may view executions they are authorised to access; authorised operations and audit roles may view executions within their approved operational or audit scope.",
        "Unauthorised users must not receive execution information, existence confirmation, cancellation information, artifact references, evidence references, or technical details.",
        "Execution state, phase outcomes, findings, artifact references, and evidence reference are retrieved from persisted execution-status data and must not be inferred from cancellation records.",
        "Cancellation information is retrieved from mig.ExecutionCancellationRequest when present; that record is authoritative over the cancellation summary fields in mig.MigrationExecution.",
        "Where cancellation data is inconsistent, the service must return a controlled standard error response, record the reconciliation failure for investigation, and must not modify either record during this read operation.",
        "Artifact and evidence references returned by this use case are status references only; retrieval of artifact or evidence content remains governed by UC_004 and UC_005.",
        "The original source remains immutable; execution-status retrieval must not expose writable workspace content or alter execution materials.",
        "Access decisions and execution-status retrieval must be auditable with actor identity, execution identifier, timestamp, result, and correlation identifier."
      ],
      "databaseTablesUsed": [
        "mig.MigrationExecution",
        "mig.ExecutionCancellationRequest"
      ],
      "externalServicesUsed": [],
      "methodsRequired": [
        "MigrationExecutionRepository.GetByExecutionIdAsync(executionId)",
        "ExecutionStatusReadModelRepository.GetByExecutionIdAsync(executionId)",
        "ExecutionCancellationRequestRepository.GetByExecutionIdAsync(executionId)",
        "ExecutionCancellationReconciliationService.ReconcileAsync(execution, cancellationRequest)",
        "ExecutionAuthorizationService.AuthorizeStatusViewAsync(principal, executionId)",
        "ExecutionStatusResponseMapper.MapAuthorizedExecutionStatus(execution, status, cancellationRequest, principal)",
        "AuditService.RecordExecutionStatusAccessAsync(executionId, principal, outcome, correlationId)",
        "CorrelationService.GetOrCreateCorrelationId(correlationId)"
      ],
      "configurationRequired": [
        "Approved authentication and authorisation policy for Authorised Requestor, Execution Owner, Authorised Operations Role, and Authorised Audit Role.",
        "Execution-level access-scope policy governing requester, operations, and audit visibility.",
        "Execution-status persistence/read-model configuration for state, phase results, findings, artifact references, evidence reference, execution identity, profile, retry lineage, timestamps, terminal reason, version, and etag.",
        "Cancellation reconciliation policy identifying mig.ExecutionCancellationRequest as authoritative when present and requiring controlled standard-error handling for mismatches.",
        "Controlled error-response configuration using traceId, code, message, and details without sensitive technical details.",
        "Audit logging configuration with protected access to detailed technical logs.",
        "Execution-status response policy defining which status fields, artifact references, evidence references, and cancellation details are visible to each authorised role.",
        "Data-access connection configuration supplied through approved secret references."
      ],
      "loggingRequired": "Log each execution-status retrieval attempt with correlation identifier, execution identifier, authenticated principal identifier, authorisation result, response outcome, request timestamp, and controlled error code where applicable. Log cancellation reconciliation failures with execution identifier, authoritative-record presence, safe mismatch classification, and correlation identifier. Log detailed technical failures only in restricted operational logs; do not log secrets, credentials, tokens, raw source content, or restricted evidence content.",
      "retryRequirement": "No client-visible automatic retry is required for this read operation. The service may perform only bounded internal retries for explicitly classified transient database failures where idempotent read semantics are preserved; retry attempts and final failure must be logged with the correlation identifier.",
      "transactionRequirement": "Read-only operation. Execution status and cancellation information must be read using a consistency level that prevents an internally inconsistent response. No transaction may modify execution state or related records.",
      "sampleInput": {
        "executionId": "9cc3b2d1-2cf8-4bce-8e7f-9bb1dc65492a",
        "X-Correlation-ID": "e1d3b9f7-5ad0-4b6b-b988-20b4f31a1f77"
      },
      "sampleOutput": {
        "executionId": "9cc3b2d1-2cf8-4bce-8e7f-9bb1dc65492a",
        "repositoryFingerprint": "sha256:6a8b4cf4a5c11f4eb50c5bb6ee8ca4b9c36990de37fb0ce6a399ed1ea2f69d46",
        "inputCommit": "a4f268a9c62a13a28585a8703096113f3b4d4e91",
        "executionProfileId": "default-dotnet10-migration",
        "executionProfileVersion": "1.0.0",
        "state": "Testing",
        "stateVersion": 8,
        "retryOfExecutionId": null,
        "createdAt": "2026-08-07T09:15:00Z",
        "updatedAt": "2026-08-07T09:28:34Z",
        "terminalReason": null,
        "phaseResults": [
          {
            "phase": "Ingesting",
            "outcome": "Completed"
          },
          {
            "phase": "Analysing",
            "outcome": "Completed"
          },
          {
            "phase": "Planning",
            "outcome": "Completed"
          },
          {
            "phase": "Transforming",
            "outcome": "Completed"
          },
          {
            "phase": "Building",
            "outcome": "Completed"
          },
          {
            "phase": "Testing",
            "outcome": "InProgress"
          }
        ],
        "findings": [],
        "artifactReferences": [],
        "evidenceReference": {
          "reference": "evidence://migrations/9cc3b2d1-2cf8-4bce-8e7f-9bb1dc65492a",
          "integrityHash": "sha256:8d99d0ec8bb51f083e2033b281c1864618a8558c5cf7c71c3bd541f0776142fe"
        },
        "cancellation": {
          "requested": false
        },
        "version": 8,
        "etag": "W/\u00228\u0022",
        "traceId": "e1d3b9f7-5ad0-4b6b-b988-20b4f31a1f77"
      }
    }
  },
  {
    "ItemId": "UC_003",
    "ItemKind": "use_case",
    "Detail": {
      "useCaseId": "UC_003",
      "useCaseName": "Cancel Migration Execution",
      "purpose": "Allow an authorised requester, execution owner, or authorised operations role to request controlled cancellation of an active migration execution, stop further work, terminate active processes, preserve evidence and checkpoints, and initiate cleanup.",
      "actor": "Requester with Cancellation Permission, Execution Owner, or Authorised Operations Role",
      "trigger": "The actor selects the cancellation action on the Migration Execution Status screen or submits POST /api/migrations/{executionId}/cancel.",
      "preconditions": [
        "The actor is authenticated.",
        "The actor is authorised as the requester with cancellation permission, execution owner, or an authorised operations role.",
        "The migration execution exists.",
        "The migration execution is non-terminal and eligible for cancellation.",
        "The execution state, stateVersion, execution profile manifest hash, scheduled phase, attempt, and cancellation request records are available for atomic persistence and message publication.",
        "The authoritative Migration Orchestrator state store is available to atomically validate and transition MigrationExecution state using optimistic concurrency."
      ],
      "inputParameters": [
        {
          "name": "executionId",
          "type": "UUID",
          "required": true
        },
        {
          "name": "reason",
          "type": "string",
          "required": true
        }
      ],
      "inputSource": "Migration Execution Status screen SCR_002 or authorised API/CI-CD cancellation request through API_003.",
      "output": "A persisted cancellation request with an accepted processing status, generated or propagated correlation identifier, and current execution state. On completion, the execution reaches Cancelled after process termination, checkpoint preservation, evidence capture, and cleanup attempt.",
      "mainFlow": [
        "The actor requests cancellation for a migration execution and supplies the required cancellation reason.",
        "The system authenticates the actor and evaluates cancellation permission against the execution requester, execution ownership, and authorised operations roles.",
        "The system loads the authoritative MigrationExecution state record using executionId, including state, stateVersion, current scheduled phase, attempt, idempotency key, and execution-profile manifest hash.",
        "The system verifies that the execution is not already in a terminal state and is eligible for cancellation.",
        "The system atomically validates the loaded stateVersion and creates an ExecutionCancellationRequest record with RequestStatus set to Requested, requester identity, reason, request timestamp, and execution identifier.",
        "The system updates MigrationExecution with CancellationRequestedAtUtc, CancellationRequestedByPrincipalId, and CancellationReason.",
        "The system commits the cancellation request, cancellation fields, optimistic stateVersion validation, and transactional cancellation-message outbox record atomically.",
        "The system records an audit event containing execution ID, requester identity, source, reason, correlation ID, timestamp, stateVersion, and acceptance outcome in the Observability and Audit service.",
        "The system returns an accepted cancellation response to the actor with execution ID, cancellationRequestedAt, current state, cancellation request status, and trace ID.",
        "The Migration Orchestrator consumes the persisted cancellation message, atomically validates executionId, idempotencyKey, stateVersion, scheduledPhase, attempt, correlationId, and profileManifestHash against the authoritative state store and checkpoint lineage, marks the request Processing, stops scheduling new phases, and propagates cancellation to active workers and child process groups.",
        "The system sends graceful termination signals to active Codex CLI, build, test, baseline, package, browser, and dependency-provisioning processes; the grace period, force-termination policy, process-group handling, and alert routing are execution-profile and governance controlled.",
        "The system preserves the latest verified checkpoint, patch lineage, workspace revision, active-process termination result, and available evidence references.",
        "The system stops and destroys ephemeral test dependencies, securely cleans the workspace, or quarantines and raises the execution-profile-configured operational alert on cleanup failure.",
        "After cancellation processing, evidence capture, and cleanup attempt complete, the system atomically validates the current authoritative stateVersion, marks the cancellation request Completed, and transitions the execution to Cancelled through the Migration Orchestrator state store."
      ],
      "alternativeFlow": [
        "If the execution is in Submitted state and no worker has started, the system records the cancellation request, prevents scheduling, records cancellation evidence, performs any required cleanup, and transitions the execution to Cancelled using optimistic stateVersion validation.",
        "If a cancellation request already exists for the execution, the system returns the existing request and its current status without creating a duplicate request. Requested and Processing requests return the accepted existing request; Completed returns the completed cancellation result; Failed returns the recorded controlled failure result; and Rejected returns the recorded rejection result.",
        "If a cancellation consumer receives a stale, duplicate, terminal-state, or checkpoint-idempotent message, it atomically rejects re-execution, acknowledges the message, and records audit evidence without changing execution state.",
        "If active child processes terminate during the graceful termination period, the system records graceful termination success and does not force terminate them.",
        "If no active worker or child process exists, the system records that no active process required termination and continues checkpoint, evidence, and cleanup handling.",
        "If cleanup cannot complete, the system quarantines the workspace, records the cleanup failure, raises an operational alert through the approved execution-profile routing, and retains the cancellation processing evidence."
      ],
      "exceptionFlow": [
        "If the actor is unauthenticated, the system rejects the request and records the applicable access failure.",
        "If the actor lacks cancellation permission, is not the execution owner, and does not hold an authorised operations role, the system rejects the request and records the denied authorisation decision.",
        "If executionId does not identify an existing execution, the system returns a not-found result without creating a cancellation request.",
        "If the execution is already Completed, CompletedWithWarnings, Failed, Cancelled, or TimedOut, the system rejects the cancellation request as a terminal-state conflict.",
        "If optimistic stateVersion validation fails during cancellation acceptance, worker cancellation handling, or terminal transition, the system does not apply the stale update, reloads authoritative state, and returns or records a controlled concurrency conflict.",
        "If persistence of the cancellation request, MigrationExecution update, or cancellation-message outbox record fails, the system rolls back the transaction, records secure technical diagnostics, and returns a controlled failure with a trace ID.",
        "If cancellation signal propagation or process termination fails, the system records the failure, applies only the execution-profile-approved force-termination policy, raises the configured operational alert, preserves evidence, marks the ExecutionCancellationRequest as Failed, and atomically transitions the execution to Failed with a cancellation-processing failure terminal reason.",
        "If evidence persistence fails, the system records the failure, marks the ExecutionCancellationRequest as Failed, and atomically transitions the execution to Failed with an evidence-persistence failure terminal reason because required cancellation evidence cannot be completed.",
        "If an unexpected error occurs, the system returns a user-safe error containing a trace ID, logs technical details securely, and does not create uncontrolled partial state."
      ],
      "validationRules": [
        "executionId must be a valid UUID and identify an existing migration execution.",
        "reason is required, must contain meaningful non-whitespace text after trimming, and must contain no more than 2000 characters.",
        "correlationId is accepted or generated by request-header and middleware handling and must be propagated to logs, audit records, worker messages, and error responses. The authoritative correlated audit and evidence record is stored by the Observability and Audit service and Evidence Store, not in the supplied cancellation tables.",
        "The actor identity must be resolved from the authenticated request context and must not be accepted from client-controlled fields.",
        "Only one ExecutionCancellationRequest may exist per execution, enforced by the unique execution constraint.",
        "A cancellation request must include a requester identity and request timestamp.",
        "MigrationExecution cancellation fields must satisfy the cancellation request completeness constraint.",
        "The execution must be in a non-terminal state before a new cancellation request is accepted.",
        "Every internal cancellation message must contain executionId, idempotencyKey, stateVersion, scheduledPhase, attempt, correlationId, and profileManifestHash.",
        "The orchestrator must obtain internal-message values from the authoritative MigrationExecution state, execution profile, scheduling/checkpoint record, and cancellation request within the same atomic acceptance or dispatch boundary; consumers must atomically validate stateVersion and checkpoint idempotency before processing."
      ],
      "businessRules": [
        "Cancellation may be requested only by the requester with cancellation permission, the execution owner, or an authorised operations role; the application-specific role, permission, and policy mapping remains subject to discovery and identity/operations approval.",
        "A cancellation reason is mandatory, must contain meaningful non-whitespace text after trimming, and must not exceed 2,000 characters.",
        "Cancellation is a controlled asynchronous operation; API acceptance does not mean that process termination and cleanup are complete.",
        "The control plane must stop scheduling new migration work after cancellation intent is persisted.",
        "Cancellation must be propagated to active workers, Codex CLI, build, test, baseline, workspace, package, browser, and dependency-provisioning child processes.",
        "The latest verified checkpoint, patch lineage, workspace revision, evidence references, and termination results must be preserved where permitted.",
        "A cancelled execution must not resume automatically; any subsequent work requires an authorised new or explicitly controlled retry execution.",
        "The execution may transition to Cancelled only after cancellation processing, evidence capture, and cleanup attempt are complete.",
        "A failure of required cancellation termination or evidence processing must mark the cancellation request Failed and transition the execution to Failed with a controlled cancellation terminal reason.",
        "All cancellation acceptance, worker handling, and Cancelled or Failed state transitions must use optimistic stateVersion validation in the authoritative MigrationExecution state store.",
        "Cancellation must not grant business acceptance, UAT approval, security-risk acceptance, operational approval, release approval, production approval, or rollback authority.",
        "Workspace cleanup failures must be quarantined, alerted, and retained as operational evidence.",
        "All cancellation decisions and privileged cancellation actions must be auditable with actor, timestamp, source, reason, outcome, correlation identifier, stateVersion, and message idempotency context."
      ],
      "databaseTablesUsed": [
        "MigrationExecution",
        "ExecutionCancellationRequest"
      ],
      "externalServicesUsed": [
        "Migration Orchestrator internal cancellation workflow and authoritative execution state store",
        "Internal migration scheduling and worker messaging",
        "Codex CLI Adapter for active Codex process termination",
        "Secure Workspace Manager for workspace cleanup or quarantine",
        "Test Dependency Manager for ephemeral dependency teardown",
        "Evidence Store for cancellation and checkpoint evidence",
        "Observability and Audit service for correlated logs, traces, alerts, and audit events"
      ],
      "methodsRequired": [
        "AuthorizeCancellationRequest(actorPrincipalId, executionId)",
        "GetMigrationExecution(executionId)",
        "ValidateExecutionIsCancellable(executionState)",
        "GetExistingCancellationRequest(executionId)",
        "CreateCancellationRequest(executionId, actorPrincipalId, reason, correlationId)",
        "MarkMigrationExecutionCancellationRequested(executionId, actorPrincipalId, reason, requestedAtUtc)",
        "PublishCancellationRequested(executionId, cancellationRequestId, idempotencyKey, stateVersion, scheduledPhase, attempt, correlationId, profileManifestHash)",
        "MarkCancellationRequestProcessing(cancellationRequestId, executionId, idempotencyKey, stateVersion, scheduledPhase, attempt, correlationId, profileManifestHash)",
        "StopSchedulingNewPhases(executionId)",
        "PropagateCancellationToWorkers(executionId, idempotencyKey, stateVersion, scheduledPhase, attempt, correlationId, profileManifestHash)",
        "TerminateActiveProcessGroups(executionId, cancellationGracePeriod)",
        "PreserveLatestVerifiedCheckpoint(executionId)",
        "CaptureCancellationEvidence(executionId, cancellationRequestId, correlationId)",
        "CleanupOrQuarantineWorkspace(executionId)",
        "CompleteCancellationRequest(executionId, cancellationRequestId, processingOutcome)",
        "FailCancellationRequest(executionId, cancellationRequestId, failureReason)",
        "TransitionExecutionToCancelled(executionId, expectedStateVersion)",
        "TransitionExecutionToFailed(executionId, terminalReason, expectedStateVersion)",
        "WriteCancellationAuditEvent(executionId, actorPrincipalId, reason, outcome, correlationId)"
      ],
      "configurationRequired": [
        "Authorised requester, execution owner, and operations-role cancellation policies, subject to discovery and approval.",
        "Cancellation grace period and force-termination policy from the approved execution profile.",
        "Worker and child-process cancellation propagation configuration.",
        "Workspace cleanup, quarantine, and operational alert routing configuration.",
        "Evidence Store access, integrity, and retention controls.",
        "Audit logging, trace propagation, and correlation identifier configuration.",
        "Internal cancellation message handling, idempotency, message-envelope, and stale-message controls.",
        "Authoritative Migration Orchestrator state-store transition and optimistic concurrency controls."
      ],
      "loggingRequired": "Create correlated audit, log, metric, and trace records for cancellation request receipt, authentication and authorisation decision, execution state and stateVersion, request persistence, message publication and validation, worker notification, graceful and forced process termination, checkpoint preservation, evidence capture, cleanup or quarantine outcome, state transition, concurrency conflicts, failures, and final cancellation result. Correlation identifiers are generated or accepted by middleware and persisted authoritatively in the Observability and Audit service and Evidence Store. Logs must not contain secrets, credentials, prohibited source content, or sensitive technical details exposed to end users.",
      "retryRequirement": "The cancellation request creation transaction may be retried only when safe idempotency controls confirm no duplicate request is created. Cancellation signal delivery and graceful termination follow the approved bounded retry and grace-period policy. Force termination may be used only under the approved execution-profile policy after graceful termination fails. Consumers acknowledge stale, duplicate, terminal, or checkpoint-idempotent messages without re-execution. A cancelled execution must not automatically resume or rerun.",
      "transactionRequirement": "Use a single atomic database transaction to create the ExecutionCancellationRequest record, update MigrationExecution cancellation fields, validate the authoritative MigrationExecution stateVersion, and persist an outbox cancellation message containing executionId, cancellationRequestId, idempotencyKey, stateVersion, scheduledPhase, attempt, correlationId, and profileManifestHash. MigrationExecution is the authoritative execution-state entity defined by the MLD and includes state, stateVersion, version, and etag; the supplied cancellation table is a separate cancellation-request record, not a substitute state projection. Only the Migration Orchestrator may perform authoritative state transitions. It must atomically compare the expected stateVersion and checkpoint idempotency before accepting cancellation, handling worker cancellation, or transitioning to Cancelled or Failed; a mismatch must not alter state and must be recorded as a controlled stale/concurrency result. Process termination, evidence capture, cleanup, cancellation-request outcome updates, and terminal state transitions occur asynchronously and must be idempotent using execution ID, cancellation request ID, idempotency key, stateVersion, scheduled phase, attempt, profile manifest hash, request status, and correlation ID.",
      "sampleInput": {
        "executionId": "7f05c1cc-5e6e-4d0f-8f75-4b7c7929bb2d",
        "reason": "Migration no longer required for the selected source revision."
      },
      "sampleOutput": {
        "executionId": "7f05c1cc-5e6e-4d0f-8f75-4b7c7929bb2d",
        "cancellationRequestId": "ff6ab6af-a18e-455a-bc9a-f0163416d01d",
        "requestStatus": "Requested",
        "state": "Transforming",
        "cancellationRequestedAt": "2026-08-07T14:30:00Z",
        "traceId": "c2ecb64a-b0b2-4ebb-8f69-9916a94ef8b6"
      },
      "sourceDocuments": [
        "MID_LEVEL_DESIGN",
        "HLD",
        "FRD-DOTNET10-MIGRATION-001"
      ],
      "requirementReferences": [
        "MLD \u00A77 Message Queue Design",
        "MLD \u00A79 Database Schema Design: MigrationExecution",
        "MLD Event-Driven Architecture Details: Migration State Machine",
        "MLD Background Service Implementation: optimistic stateVersion transitions",
        "HLD Cancellation Handling",
        "HLD Migration State Machine",
        "HLD Observability and Risk Register: Tracing Strategy",
        "FRD SEC-0001 through SEC-0005",
        "FRD FR-0008 through FR-0014",
        "FRD OPS-0001 through OPS-0004"
      ]
    }
  },
  {
    "ItemId": "UC_004",
    "ItemKind": "use_case",
    "Detail": {
      "useCaseId": "UC_004",
      "useCaseName": "Retrieve Migration Artifacts",
      "purpose": "Provide authorised users with the immutable artifact manifest and restricted retrieval references for a migration execution without exposing unauthorised artifacts, secrets, or internal storage locations.",
      "actor": "Authorised Requestor or Authorised Operational/Audit Role",
      "trigger": "The actor selects the View Artifacts action from a migration execution or directly requests the artifact manifest for a known execution identifier.",
      "preconditions": [
        "The actor is authenticated through the approved identity context.",
        "The actor has permission to view artifacts for the requested migration execution.",
        "The migration execution identifier is valid.",
        "The execution has an artifact manifest available for authorised retrieval.",
        "Artifact storage and retrieval-reference generation are operational."
      ],
      "inputParameters": [
        {
          "name": "executionId",
          "type": "string (UUID)",
          "required": true
        }
      ],
      "inputSource": "Migration Artifact Manifest screen SCR_003 or GET /api/migrations/{executionId}/artifacts endpoint API_004; executionId is bound from the route, while requester identity and authorisation context are derived from the authenticated request context and correlation information may be accepted or generated by middleware.",
      "output": "An authorised immutable artifact manifest containing artifact metadata, integrity hashes, retrieval permissions, and signed or restricted retrieval references. The output does not include secret values, raw storage credentials, or unauthorised artifact content.",
      "mainFlow": [
        "The actor opens the Migration Artifact Manifest screen or invokes the artifact retrieval API with an execution identifier.",
        "The system authenticates the actor, derives requester identity and permissions from the authenticated identity context, and establishes or propagates a correlation identifier.",
        "The system validates the execution identifier format and retrieves the migration execution and manifest-publication status from the approved authoritative execution and manifest metadata dependencies.",
        "The system authorises access using the approved requester, operational, and audit role policy; any execution ownership or artifact-level entitlement rules are applied only when defined by the approved IAM and access-policy design.",
        "The system verifies that the execution has a published immutable artifact manifest.",
        "The system retrieves the immutable artifact manifest and verifies its integrity metadata.",
        "The system filters manifest content and retrieval references according to the approved access policy.",
        "The system generates signed or restricted retrieval references only for artifacts the actor is authorised to retrieve.",
        "The system returns the manifest, permitted artifact metadata, integrity hashes, retrieval references, execution identifier, and correlation identifier.",
        "The system records the access decision and artifact-manifest retrieval event in protected audit and observability records."
      ],
      "alternativeFlow": [
        "If the actor is an authorised audit role, the system returns manifest metadata and integrity hashes according to approved audit permissions; artifact download references are included only when approved audit retrieval permission is granted.",
        "If the execution is terminal but artifact publication completed successfully, the system returns the immutable published manifest.",
        "If a permitted artifact has an approved restricted retrieval policy, the system returns a time-bound signed reference or a controlled retrieval route rather than a direct storage location.",
        "If optional artifacts were not generated for the execution, the system returns the available artifacts and identifies omitted optional artifact categories in the manifest."
      ],
      "exceptionFlow": [
        "If authentication fails, the system denies access and records the failed access attempt using the standard error contract {traceId, code, message, details}.",
        "If the actor lacks permission for the execution or artifact scope, the system returns an access-denied response using the standard error contract without disclosing artifact existence or storage details.",
        "If the execution identifier does not exist, the system returns a not-found response using the standard error contract.",
        "If the artifact manifest has not been published, the system returns a controlled artifact-unavailable response using the standard error contract, including current execution state only where the actor is authorised to view it.",
        "If manifest integrity validation fails, the system blocks retrieval, records a security-relevant event, and returns a controlled integrity-validation failure using the standard error contract.",
        "If retrieval-reference generation fails, the system returns a controlled service failure using the standard error contract and records technical details for authorised support personnel.",
        "If the artifact store is unavailable, the system returns a controlled temporary failure using the standard error contract and records dependency health and trace information."
      ],
      "validationRules": [
        "executionId must be a valid UUID-format identifier.",
        "Requester identity and roles or permission claims must be derived from the authenticated identity context and must not be accepted as caller-supplied request parameters.",
        "A correlation identifier may be accepted from approved request middleware or generated by the system; the generated or propagated value must be returned and recorded.",
        "The requested migration execution must exist in the approved authoritative execution-state dependency before artifact retrieval references are generated.",
        "The artifact manifest must be associated with the requested execution and must pass integrity validation.",
        "Manifest visibility and retrieval-reference inclusion must follow the approved IAM and artifact access-policy design.",
        "Retrieval references must not expose storage credentials, secret values, internal network topology, or unrestricted storage paths."
      ],
      "businessRules": [
        "Only an Authorised Requestor with approved access to the execution, an Authorised Operations Role, or an Authorised Audit Role may retrieve migration artifact information.",
        "Artifact manifests are immutable after publication and must be returned with their recorded integrity hashes.",
        "A requester may retrieve only artifacts associated with the requested execution and permitted by the approved role and access policy.",
        "The system must not treat technical completion as business acceptance, UAT approval, security approval, operational acceptance, release approval, or production approval.",
        "Artifact retrieval must preserve the original execution linkage, execution profile context, and reproducibility evidence references where available.",
        "Signed retrieval references must be restricted, time-bound where supported, and scoped to the authorised artifact only.",
        "Missing, corrupted, or inaccessible required artifacts must be reported as controlled failures and logged for investigation.",
        "All artifact-manifest access decisions and retrieval-reference generation events must be auditable."
      ],
      "databaseTablesUsed": [],
      "externalServicesUsed": [
        "Approved central identity and authorisation service.",
        "Artifact Store for immutable artifact manifests and artifact retrieval.",
        "Authoritative execution-state and manifest-metadata dependency, to be confirmed through data and architecture design.",
        "Observability and Audit service for access, trace, and technical event records."
      ],
      "methodsRequired": [
        "AuthorizeArtifactManifestAccess(executionId, authenticatedPrincipal, authenticatedPermissions)",
        "GetMigrationExecution(executionId)",
        "GetImmutableArtifactManifest(executionId)",
        "ValidateArtifactManifestIntegrity(manifest)",
        "FilterArtifactsByAccessScope(manifest, authenticatedPrincipal, authenticatedPermissions)",
        "CreateRestrictedRetrievalReference(artifactId, authenticatedPrincipal, accessScope)",
        "RecordArtifactManifestAccessAudit(executionId, authenticatedPrincipal, correlationId, outcome)",
        "CreateControlledErrorResponse(traceId, code, message, details)"
      ],
      "configurationRequired": [
        "Identity-provider integration and role or claims mappings for Authorised Requestor, Authorised Operations Role, and Authorised Audit Role, to be confirmed through approved IAM design.",
        "Artifact Store endpoint, manifest storage location, integrity-hash algorithm, and restricted retrieval policy, to be confirmed through approved platform and storage design.",
        "Authoritative execution-state and manifest-metadata store, manifest association, publication-status model, and artifact metadata schema, to be confirmed through approved data design.",
        "Signed retrieval-reference expiry, scope, audience, and access-control policy, to be confirmed through approved security and storage governance.",
        "Execution ownership and artifact-level access policy, including metadata-only and content-retrieval permissions, to be confirmed through approved IAM and access-policy design.",
        "Correlation identifier propagation and observability configuration, to be confirmed through approved observability design.",
        "Audit log access controls, retention policy, and evidence integrity controls, to be confirmed through approved records, security, and operational governance.",
        "Controlled error-response configuration using the standard {traceId, code, message, details} contract and preventing disclosure of secrets, storage credentials, or internal infrastructure details, to be confirmed through approved error-handling design."
      ],
      "loggingRequired": "Record successful and failed artifact-manifest access attempts, authenticated requester identity, authorisation decision, execution identifier, permitted artifact identifiers where authorised, retrieval-reference generation outcome, timestamp, source, and correlation identifier. Redact signed URLs, tokens, credentials, internal storage paths, and sensitive artifact content from logs. Retention, access controls, and observability platform configuration are subject to approved governance.",
      "retryRequirement": "Do not retry authorisation failures, invalid identifiers, missing executions, integrity failures, or access-denied outcomes. Apply bounded retry only for transient Artifact Store or retrieval-reference service failures, using approved retry and back-off policy; preserve the correlation identifier and do not generate duplicate audit records for the same completed request.",
      "transactionRequirement": "No distributed transaction is required. Manifest retrieval and retrieval-reference generation are read-oriented operations; audit recording must be durably persisted or queued through the approved observability mechanism without changing the immutable artifact manifest.",
      "sampleInput": {
        "executionId": "4a6f42b8-56f5-4fc9-bb29-e090d1517b10"
      },
      "sampleOutput": {
        "executionId": "4a6f42b8-56f5-4fc9-bb29-e090d1517b10",
        "artifactManifestId": "bba7fa7c-9e81-478e-8fe5-3fd4e805a8d4",
        "manifestIntegrityHash": "sha256:2e3f3a6815d1f1881f0af2bb29d9c65e98c9cfb23e83e4d763e766a440e27f17",
        "artifacts": [
          {
            "artifactId": "a1f214af-73e9-49c1-80f2-ef897f70972e",
            "artifactType": "illustrative artifact type; approved artifact taxonomy pending",
            "name": "illustrative artifact name; approved manifest schema pending",
            "integrityHash": "sha256:7d4e4c39431e9f60c8d025dfc5a710531ce23de1a2b796b7d51db71a42a6db21",
            "retrievalReference": {
              "type": "illustrative restricted retrieval reference; approved representation pending",
              "reference": "authorised retrieval reference"
            }
          }
        ],
        "correlationId": "c6d32418-34cf-4f67-a2a6-28f7bfa9d6e1"
      }
    }
  },
  {
    "ItemId": "UC_005",
    "ItemKind": "use_case",
    "Detail": {
      "useCaseId": "UC_005",
      "useCaseName": "View Migration Evidence",
      "purpose": "Allow an authorised requestor, operations user, or audit user to retrieve the evidence manifest and integrity hashes for a migration execution without exposing protected evidence content beyond their granted access.",
      "actor": "Authorised Requestor or Authorised Operational/Audit Role",
      "trigger": "The actor selects the View Evidence action from a migration execution or directly navigates to the execution evidence route.",
      "preconditions": [
        "The actor is authenticated through the approved identity mechanism.",
        "The actor is authorised to access the specified migration execution as its requestor, an authorised operations role, or an authorised audit role.",
        "The migration execution identifier is valid.",
        "Execution state and metadata are available from the approved migration state and idempotency persistence contract.",
        "Evidence has been persisted for the migration execution and is available to the requesting actor.",
        "The evidence store and execution-state data are reachable."
      ],
      "inputParameters": [
        {
          "name": "executionId",
          "type": "UUID",
          "required": true
        },
        {
          "name": "correlationId",
          "type": "string",
          "required": true
        }
      ],
      "inputSource": "Migration Evidence Manifest screen SCR_004, GET /api/migrations/{executionId}/evidence API_005, or an authorised API consumer. Requester context is derived server-side from authenticated identity claims and approved role assignments.",
      "output": "An authorised evidence manifest containing execution identity, current execution status, terminal status when the execution is terminal, evidence package metadata defined by the approved evidence contract, authorised evidence metadata and retrieval references where permitted, integrity hashes, and correlation information.",
      "mainFlow": [
        "The actor requests evidence for a migration execution using the execution identifier.",
        "The system authenticates the actor, derives requester context from approved identity claims and role assignments, and establishes or propagates the correlation identifier.",
        "The system validates the execution identifier format.",
        "The system retrieves the migration execution state and metadata from the approved migration state and idempotency persistence contract and verifies that the execution exists.",
        "The system evaluates whether the actor is the authorised requestor or holds an authorised operations or audit role.",
        "The system records the access decision and request correlation information using the approved audit persistence contract.",
        "The system retrieves the evidence manifest associated with the execution from protected evidence storage.",
        "The system verifies evidence manifest integrity using the persisted manifest hash and integrity metadata.",
        "The system filters evidence entries and retrieval references according to the actor\u0027s authorised access level and prevents disclosure of secrets, raw credentials, or prohibited source content.",
        "The system returns the authorised evidence manifest, integrity hashes, current execution status, terminal status when applicable, and permitted evidence retrieval references.",
        "The client displays the evidence manifest and integrity information to the actor."
      ],
      "alternativeFlow": [
        "If the evidence manifest exists but individual evidence objects are access-restricted, the system returns the visible manifest metadata and marks restricted entries as unavailable to the actor without exposing protected locations or content.",
        "If the migration execution is non-terminal but evidence has already been captured, the system returns the currently available evidence manifest, its current execution status, and an indication that evidence collection remains in progress; terminal status is returned only when the execution is terminal.",
        "If the actor is an authorised audit role, the system returns audit-permitted evidence metadata and integrity information while applying evidence-store access restrictions."
      ],
      "exceptionFlow": [
        "If the actor is unauthenticated, the system rejects the request and returns an unauthenticated error with a traceId.",
        "If the actor lacks permission to access the execution or its evidence, the system denies access, records the access decision, and returns an authorisation error with a traceId without confirming protected evidence details.",
        "If the execution identifier does not exist, the system returns a not-found error with a traceId.",
        "If the evidence manifest has not been created or is unavailable, the system returns a controlled evidence-unavailable error with a traceId and records diagnostic details securely.",
        "If evidence integrity verification fails, the system withholds the affected evidence content, records a security and integrity event, and returns a controlled integrity-verification error with a traceId.",
        "If the evidence store is unavailable, the system returns a controlled service error with a traceId and records secure technical diagnostics.",
        "If an unexpected error occurs, the system returns a user-safe error response with a traceId and stores detailed technical information only in authorised logs."
      ],
      "validationRules": [
        "executionId must be a non-empty valid UUID.",
        "Requester principal identity must be derived from the authenticated identity context and must not be accepted from an untrusted client payload.",
        "Requester roles must be resolved from approved identity claims or role assignments.",
        "correlationId must be supplied or generated and propagated through execution lookup, evidence retrieval, audit logging, and error handling.",
        "The requested execution must exist in the approved migration state and idempotency persistence contract before evidence metadata is returned.",
        "Evidence manifest integrity metadata must be present and valid before protected evidence references are returned.",
        "Returned evidence metadata must exclude secrets, credentials, private keys, tokens, connection-string credentials, and prohibited sensitive content."
      ],
      "businessRules": [
        "Evidence access must be enforced according to approved requester, operator, and auditor policy mappings.",
        "Evidence access must enforce execution-level and evidence-entry-level authorisation restrictions.",
        "Evidence retrieval is read-only and must not alter migration execution state, evidence contents, integrity hashes, checkpoints, artifacts, or terminal status.",
        "Evidence manifests must retain execution identity, repository fingerprint where authorised, execution-profile identity and version, current execution status, terminal status when the execution is terminal, evidence metadata defined by the approved evidence contract, and integrity hashes.",
        "The system must not present technical completion evidence as business acceptance, UAT approval, security-risk acceptance, operational acceptance, production release approval, production activation approval, or rollback approval.",
        "Evidence integrity failure is a blocking condition for retrieval of the affected evidence content.",
        "Errors returned to the actor must be actionable, include a traceId, and exclude sensitive technical details.",
        "Access decisions and evidence retrieval attempts must be auditable through the approved audit persistence contract.",
        "Protected retrieval references must be restricted and returned only when the requester is authorised."
      ],
      "databaseTablesUsed": [],
      "externalServicesUsed": [
        "Approved migration state and idempotency persistence service",
        "Protected external Evidence Store",
        "Approved audit persistence and observability service",
        "Approved identity and authorisation service",
        "Protected artifact and evidence retrieval service"
      ],
      "methodsRequired": [
        "GetMigrationEvidenceAsync(executionId, requesterContext, correlationId)",
        "GetMigrationExecutionStateAsync(executionId)",
        "AuthorizeEvidenceAccessAsync(requesterContext, executionId)",
        "GetEvidenceManifestAsync(executionId)",
        "VerifyEvidenceManifestIntegrityAsync(evidenceManifest)",
        "FilterEvidenceManifestByAccessAsync(evidenceManifest, requesterContext)",
        "CreateRestrictedEvidenceRetrievalReferenceAsync(evidenceEntry, requesterContext)",
        "RecordEvidenceAccessAuditAsync(executionId, requesterContext, accessDecision, correlationId)"
      ],
      "configurationRequired": [
        "Approved authentication and role or claims mappings for Authorised Requestor, Authorised Operations Role, and Authorised Audit Role.",
        "Approved migration state and idempotency persistence contract, including execution identity, repository fingerprint, execution-profile identity and version, current state, and terminal-status fields.",
        "Evidence-store endpoint, access policy, encryption settings, integrity-hash algorithm, and retrieval-reference policy.",
        "Evidence manifest schema, manifest metadata, evidence categories, and permitted values are subject to discovery, evidence-contract design, and approval.",
        "Correlation identifier propagation and secure audit logging configuration.",
        "Approved evidence and audit persistence contracts, including storage, integrity, access, retention, archival, deletion, legal-hold, and authorised-access requirements.",
        "User-safe error-message and secure technical diagnostic logging policy."
      ],
      "loggingRequired": "Log the evidence access request, execution identifier, authenticated principal identifier, resolved authorisation decision, correlation identifier, manifest retrieval result, integrity verification result, restricted-reference issuance result, response outcome, and failures. Redact secrets, credentials, raw protected source content, and sensitive evidence payloads from telemetry. Restrict detailed diagnostics to authorised support, operations, security, and audit personnel.",
      "retryRequirement": "The client may retry read-only retrieval for transient network or service failures using bounded retry with correlation preservation. The service may retry transient evidence-store reads only when no partial or inconsistent manifest is returned. Authentication, authorisation, not-found, manifest-integrity, and validation failures are non-retryable until their underlying condition changes.",
      "transactionRequirement": "No cross-store write transaction is required because this use case is read-only. Execution-state lookup, evidence-manifest retrieval, and access-audit recording use approved persistence contracts for the migration state store, evidence store, and audit store. The persistence entities, storage products, and durability implementation for evidence and audit records remain subject to architecture, security, records-management, and operational approval; the selected contracts must provide traceable correlated evidence of retrieval attempts and access decisions.",
      "sampleInput": {
        "executionId": "6d1d8120-2f9f-4e52-9a1b-2f4a1cb87d10",
        "correlationId": "a2c3428b-561e-4e57-a2b9-4b3bff0fdf2d"
      },
      "sampleOutput": {
        "executionId": "6d1d8120-2f9f-4e52-9a1b-2f4a1cb87d10",
        "state": "Completed",
        "terminalStatus": "Completed",
        "repositoryFingerprint": "authorised-repository-fingerprint",
        "executionProfile": {
          "profileId": "approved-execution-profile",
          "version": "approved-profile-version"
        },
        "evidenceManifest": {
          "manifestId": "evidence-manifest-6d1d8120-2f9f-4e52-9a1b-2f4a1cb87d10",
          "schemaVersion": "subject-to-approved-evidence-contract",
          "manifestMetadata": {
            "contractStatus": "discovery-and-design-dependent",
            "generatedForExecutionId": "6d1d8120-2f9f-4e52-9a1b-2f4a1cb87d10"
          },
          "evidenceCategories": [
            "categories-subject-to-approved-evidence-contract"
          ],
          "integrityHashes": [
            "integrity-hash-value"
          ],
          "permittedRetrievalReferences": [
            "authorised-retrieval-reference"
          ]
        },
        "correlationId": "a2c3428b-561e-4e57-a2b9-4b3bff0fdf2d"
      }
    }
  }
]
```

## TEXT_UI Structure And Interaction Contract
### TEXT_UI Markdown
```markdown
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
```

## Presentation Template Contract
Optional template artifact source: https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html
```json
[
  {
    "Source": "https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html",
    "Entries": [
      "e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html"
    ],
    "TextContent": "\u003C!DOCTYPE html\u003E\u003Chtml\u003E\u003Chead\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\n  \u003Cmeta charset=\u0022utf-8\u0022\u003E\n  \u003Cmeta name=\u0022viewport\u0022 content=\u0022width=device-width,initial-scale=1\u0022\u003E\n  \u003Ctitle\u003EAutonomous .NET 10 Migration Tool - UI\u003C/title\u003E\n  \u003Clink rel=\u0022preconnect\u0022 href=\u0022https://fonts.googleapis.com\u0022\u003E\n  \u003Clink rel=\u0022preconnect\u0022 href=\u0022https://fonts.gstatic.com\u0022 crossorigin=\u0022\u0022\u003E\n  \u003Clink href=\u0022https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700\u0026amp;display=swap\u0022 rel=\u0022stylesheet\u0022\u003E\n\n  \u003Cbase href=\u0022https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/\u0022\u003E\n  \n\u003Cstyle data-grapesjs-inline=\u00221\u0022\u003E* { box-sizing: border-box; } body {margin: 0;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}*{box-sizing:border-box;}body{margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;}:root{--primary-color:neutral blue primary;--secondary-color:neutral gray secondary;--bs-primary:neutral blue primary;--bs-secondary:neutral gray secondary;}body{font-family:Inter, system-ui, -apple-system, \u0022Segoe UI\u0022, sans-serif;--bs-body-font-family:Inter, system-ui, -apple-system, Segoe UI, sans-serif;}[data-theme=\u0022dark\u0022]{color-scheme:dark;background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgb(11, 18, 32);color:rgb(229, 231, 235);}[data-theme=\u0022dark\u0022] .card, [data-theme=\u0022dark\u0022] .modal-content{background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgb(17, 24, 39);border-top-color:rgba(255, 255, 255, 0.08);border-right-color:rgba(255, 255, 255, 0.08);border-bottom-color:rgba(255, 255, 255, 0.08);border-left-color:rgba(255, 255, 255, 0.08);}.cdx-navbar{position:sticky;top:0px;z-index:50;backdrop-filter:blur(8px);background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgba(255, 255, 255, 0.92);border-bottom-width:1px;border-bottom-style:solid;border-bottom-color:rgba(15, 23, 42, 0.08);}[data-theme=\u0022dark\u0022] .cdx-navbar{background-image:initial;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:rgba(15, 23, 42, 0.92);border-bottom-width:1px;border-bottom-style:solid;border-bottom-color:rgba(148, 163, 184, 0.2);}.cdx-navbar__list{list-style-position:initial;list-style-image:initial;list-style-type:none;margin-top:0px;margin-right:0px;margin-bottom:0px;margin-left:0px;padding-top:0px;padding-right:0px;padding-bottom:0px;padding-left:0px;}.cdx-navbar--horizontal .cdx-navbar__list{display:flex;align-items:center;row-gap:0.75rem;column-gap:0.75rem;flex-wrap:wrap;}.cdx-navbar--vertical .cdx-navbar__list{display:flex;flex-direction:column;row-gap:0.25rem;column-gap:0.25rem;}.cdx-navbar li{position:relative;}.cdx-navbar__list button{border-top-width:medium;border-right-width:medium;border-bottom-width:medium;border-left-width:medium;border-top-style:none;border-right-style:none;border-bottom-style:none;border-left-style:none;border-top-color:currentcolor;border-right-color:currentcolor;border-bottom-color:currentcolor;border-left-color:currentcolor;border-image-source:none;border-image-slice:100%;border-image-width:1;border-image-outset:0;border-image-repeat:stretch;background-image:none;background-position-x:initial;background-position-y:initial;background-size:initial;background-repeat:initial;background-attachment:initial;background-origin:initial;background-clip:initial;background-color:initial;padding-top:0.25rem;padding-right:0.5rem;padding-bottom:0.25rem;padding-left:0.5rem;border-top-left-radius:999px;border-top-right-radius:999px;border-bottom-right-radius:999px;border-bottom-left-radius:999px;font-size:0.875rem;cursor:pointer;color:inherit;}.cdx-navbar__list button:hover{background-color:rgba(15, 23, 42, 0.06);}[data-theme=\u0022dark\u0022] .cdx-navbar__list button:hover{background-color:rgba(148, 163, 184, 0.24);}#local_upload_dropzone{min-height:150px;cursor:pointer;}#iqp9m{box-shadow:rgba(0, 0, 0, 0.08) 0px 0px 30px;}#confirm_cancellation_button{background-color:rgb(220, 53, 69);border-top-color:rgb(220, 53, 69);border-right-color:rgb(220, 53, 69);border-bottom-color:rgb(220, 53, 69);border-left-color:rgb(220, 53, 69);}#i9quqf9{background-color:rgb(220, 53, 69);border-top-color:rgb(220, 53, 69);border-right-color:rgb(220, 53, 69);border-bottom-color:rgb(220, 53, 69);border-left-color:rgb(220, 53, 69);}\u003C/style\u003E\u003C/head\u003E\u003Cbody\u003E\u003Cbody\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cdiv data-codex-root=\u0022global\u0022\u003E\u003Cheader class=\u0022cdx-navbar px-3 py-2 d-flex align-items-center justify-content-between\u0022\u003E\u003Cdiv class=\u0022d-flex align-items-center gap-2\u0022\u003E\u003Ci class=\u0022bi bi-shield-lock fs-5\u0022\u003E\u003C/i\u003E\u003Cstrong\u003EAutonomous .NET 10 Migration Tool\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022d-flex align-items-center gap-2\u0022\u003E\u003Cnav class=\u0022cdx-navbar--horizontal\u0022\u003E\u003Cul class=\u0022cdx-navbar__list\u0022\u003E\u003Cli\u003E\u003Cspan\u003EMigrations\u003C/span\u003E\u003Cul\u003E\u003Cli\u003E\u003Cbutton type=\u0022button\u0022 data-action=\u0022navigate\u0022 data-target-screen=\u0022screen-SCR_002\u0022\u003EExecutions\u003C/button\u003E\u003C/li\u003E\u003Cli\u003E\u003Cbutton type=\u0022button\u0022 data-action=\u0022navigate\u0022 data-target-screen=\u0022screen-SCR_001\u0022\u003ENew Migration\u003C/button\u003E\u003C/li\u003E\u003C/ul\u003E\u003C/li\u003E\u003C/ul\u003E\u003C/nav\u003E\u003Cbutton type=\u0022button\u0022 data-role=\u0022theme-toggle\u0022 class=\u0022btn btn-outline-secondary btn-sm\u0022\u003E\u003Ci class=\u0022bi bi-moon\u0022\u003E\u003C/i\u003E\u003C/button\u003E\u003C/div\u003E\u003C/header\u003E\u003C/div\u003E\u003Cdiv id=\u0022codex-root\u0022\u003E\u003Csection id=\u0022screen-SCR_001\u0022 data-role=\u0022screen\u0022 data-screen-id=\u0022SCR_001\u0022 class=\u0022contact section light-background\u0022\u003E\u003Cdiv class=\u0022page-title dark-background\u0022\u003E\u003Cdiv class=\u0022container d-lg-flex justify-content-between align-items-center\u0022\u003E\u003Ch1 class=\u0022mb-2 mb-lg-0\u0022\u003ENew Migration\u003C/h1\u003E\u003Cnav id=\u0022nav_migrations_new\u0022 aria-label=\u0022Migration navigation\u0022 class=\u0022breadcrumbs\u0022\u003E\u003Col\u003E\u003Cli\u003E\u003Cspan\u003EMigrations\u003C/span\u003E\u003C/li\u003E\u003Cli class=\u0022current\u0022\u003ENew Migration\u003C/li\u003E\u003C/ol\u003E\u003C/nav\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022default\u0022\u003E\u003Cdiv data-aos=\u0022fade-up\u0022 class=\u0022container section-title\u0022\u003E\u003Ch2 id=\u0022migration_submission_heading\u0022\u003EMigration Source Submission\u003C/h2\u003E\u003Cp\u003EChoose an approved source and execution profile to create a migration request. Source packages, repository access, and policy checks are handled using approved references only.\u003C/p\u003E\u003C/div\u003E\u003Cdiv data-aos=\u0022fade-up\u0022 data-aos-delay=\u0022100\u0022 class=\u0022container\u0022\u003E\u003Cdiv class=\u0022row justify-content-center\u0022\u003E\u003Cdiv class=\u0022col-lg-9\u0022\u003E\u003Cdiv id=\u0022iqp9m\u0022 class=\u0022php-email-form\u0022\u003E\u003Cdiv class=\u0022d-flex align-items-start mb-4\u0022\u003E\u003Ci class=\u0022bi bi-shield-check me-3 fs-3\u0022\u003E\u003C/i\u003E\u003Cdiv\u003E\u003Ch4 class=\u0022mb-1\u0022\u003EAuthorised Requestor\u003C/h4\u003E\u003Cp class=\u0022mb-0\u0022\u003EYour submission is checked against the selected source provider and immutable execution-profile policy.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv id=\u0022source_policy_guidance\u0022 class=\u0022info-wrap mb-4\u0022\u003E\u003Cdiv class=\u0022info-item d-flex\u0022\u003E\u003Ci class=\u0022bi bi-info-circle flex-shrink-0\u0022\u003E\u003C/i\u003E\u003Cdiv\u003E\u003Ch3\u003ESource acquisition and policy guidance\u003C/h3\u003E\u003Cp\u003EDo not enter passwords, tokens, private keys, or local filesystem paths. Use approved uploaded-package, repository, and delegated connection references only.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cform id=\u0022migration_submission_form\u0022 novalidate=\u0022\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Clabel for=\u0022source_provider_selector\u0022 class=\u0022pb-2\u0022\u003ESource provider \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cselect id=\u0022source_provider_selector\u0022 name=\u0022source_provider\u0022 required class=\u0022form-control\u0022\u003E\u003Coption value=\u0022\u0022 selected\u003ESelect an enabled source provider\u003C/option\u003E\u003Coption value=\u0022local\u0022\u003ELocal System\u003C/option\u003E\u003Coption value=\u0022github\u0022\u003EGitHub\u003C/option\u003E\u003Coption value=\u0022bundle\u0022\u003EGit bundle\u003C/option\u003E\u003Coption value=\u0022approved\u0022\u003ERegistered approved provider\u003C/option\u003E\u003C/select\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOnly providers enabled for the selected execution profile can be submitted.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022local_source_panel\u0022 data-provider-panel=\u0022local\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Clabel for=\u0022local_upload_dropzone\u0022 class=\u0022pb-2\u0022\u003EApproved source package \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Clabel id=\u0022local_upload_dropzone\u0022 for=\u0022local_upload_input\u0022 class=\u0022form-control d-flex flex-column align-items-center justify-content-center text-center p-4\u0022\u003E\u003Ci class=\u0022bi bi-cloud-arrow-up fs-2 mb-2\u0022\u003E\u003C/i\u003E\u003Cstrong\u003EDrop an approved package here or browse to select\u003C/strong\u003E\u003Cspan class=\u0022mt-1\u0022\u003EConfigured file types, size limits, integrity metadata, and source policy checks apply.\u003C/span\u003E\u003C/label\u003E\u003Cinput id=\u0022local_upload_input\u0022 type=\u0022file\u0022 accept=\u0022.zip,.tar,.gz,.tgz\u0022 aria-describedby=\u0022local_upload_help\u0022 class=\u0022d-none\u0022/\u003E\u003Csmall id=\u0022local_upload_help\u0022 class=\u0022d-block mt-2\u0022\u003EAfter validation, this form stores an approved upload reference; no local path is collected.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022github_source_panel\u0022 data-provider-panel=\u0022github\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Clabel for=\u0022github_repository_reference\u0022 class=\u0022pb-2\u0022\u003EGitHub repository reference \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022github_repository_reference\u0022 name=\u0022github_repository_reference\u0022 placeholder=\u0022organisation/repository\u0022 aria-describedby=\u0022github_repository_help\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall id=\u0022github_repository_help\u0022 class=\u0022d-block mt-2\u0022\u003EEnter an approved repository reference, not a repository URL containing credentials.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6\u0022\u003E\u003Clabel for=\u0022source_revision_input\u0022 class=\u0022pb-2\u0022\u003ERevision\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022source_revision_input\u0022 name=\u0022source_revision\u0022 placeholder=\u0022Branch, tag, or commit\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOptional. Use a valid branch, tag, or commit reference.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6\u0022\u003E\u003Clabel for=\u0022credential_reference_selector\u0022 class=\u0022pb-2\u0022\u003EApproved connection \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cselect id=\u0022credential_reference_selector\u0022 name=\u0022credential_reference\u0022 class=\u0022form-control\u0022\u003E\u003Coption value=\u0022\u0022 selected\u003ESelect an approved connection\u003C/option\u003E\u003Coption value=\u0022github-enterprise-readonly\u0022\u003EGitHub Enterprise \u00B7 Read-only migration access\u003C/option\u003E\u003Coption value=\u0022github-org-connection\u0022\u003EGitHub Organisation \u00B7 Delegated connection\u003C/option\u003E\u003C/select\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003ECredentials are managed separately and are never displayed here.\u003C/small\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv id=\u0022bundle_source_panel\u0022 data-provider-panel=\u0022bundle\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Clabel for=\u0022git_bundle_reference\u0022 class=\u0022pb-2\u0022\u003EGit bundle reference \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022git_bundle_reference\u0022 name=\u0022git_bundle_reference\u0022 placeholder=\u0022Approved bundle reference\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EProvide the approved bundle reference configured for this provider.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022approved_source_panel\u0022 data-provider-panel=\u0022approved\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Clabel for=\u0022provider_source_reference_input\u0022 class=\u0022pb-2\u0022\u003EProvider-specific source reference \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022provider_source_reference_input\u0022 name=\u0022provider_source_reference\u0022 placeholder=\u0022Approved provider source reference\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOnly configuration-approved provider references and fields are accepted.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Chr class=\u0022my-1\u0022/\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-7\u0022\u003E\u003Clabel for=\u0022execution_profile_selector\u0022 class=\u0022pb-2\u0022\u003EExecution profile \u003Cspan aria-hidden=\u0022true\u0022\u003E*\u003C/span\u003E\u003C/label\u003E\u003Cselect id=\u0022execution_profile_selector\u0022 name=\u0022execution_profile\u0022 required class=\u0022form-control\u0022\u003E\u003Coption value=\u0022\u0022 selected\u003ESelect an approved execution profile\u003C/option\u003E\u003Coption value=\u0022standard\u0022\u003EStandard repository migration\u003C/option\u003E\u003Coption value=\u0022validated\u0022\u003EValidated source migration\u003C/option\u003E\u003Coption value=\u0022archival\u0022\u003EArchive migration\u003C/option\u003E\u003C/select\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EProfiles are supplied by the approved Recipe and Policy Catalogue.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-5\u0022\u003E\u003Clabel for=\u0022execution_profile_version_display\u0022 class=\u0022pb-2\u0022\u003EImmutable profile version\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022execution_profile_version_display\u0022 value=\u0022Select a profile to resolve\u0022 readonly=\u0022\u0022 aria-readonly=\u0022true\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EThe applicable version is resolved after profile selection.\u003C/small\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Clabel for=\u0022requested_artifact_name_input\u0022 class=\u0022pb-2\u0022\u003ERequested artifact name\u003C/label\u003E\u003Cinput type=\u0022text\u0022 id=\u0022requested_artifact_name_input\u0022 name=\u0022requested_artifact_name\u0022 placeholder=\u0022Optional artifact name\u0022 class=\u0022form-control\u0022/\u003E\u003Csmall class=\u0022d-block mt-2\u0022\u003EOptional. If supplied, the name must meet configured naming restrictions.\u003C/small\u003E\u003C/div\u003E\u003Cdiv id=\u0022submission_error_summary\u0022 role=\u0022alert\u0022 class=\u0022col-md-12 d-none\u0022\u003E\u003Cdiv class=\u0022error-message d-block\u0022\u003EReview the highlighted source and execution-profile fields. Do not include credentials or sensitive repository details in this form.\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12\u0022\u003E\u003Cdiv id=\u0022submission_confirmation\u0022 role=\u0022status\u0022 class=\u0022sent-message d-none\u0022\u003E\n                    Migration request accepted in Submitted state. Execution details will be available when a destination screen is defined.\n                  \u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-12 d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-3 pt-2\u0022\u003E\u003Cbutton id=\u0022clear_submission_form_button\u0022 type=\u0022button\u0022 data-action=\u0022clear-form\u0022 class=\u0022btn btn-outline-secondary\u0022\u003EClear Form\u003C/button\u003E\u003Cbutton id=\u0022start_migration_button\u0022 type=\u0022submit\u0022 disabled\u003EStart Migration \u003Ci class=\u0022bi bi-arrow-right ms-1\u0022\u003E\u003C/i\u003E\u003C/button\u003E\u003C/div\u003E\u003C/div\u003E\u003C/form\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022empty\u0022 class=\u0022d-none\u0022\u003E\u003Cdiv class=\u0022container\u0022\u003E\u003Cdiv class=\u0022info-wrap\u0022\u003E\u003Cdiv class=\u0022info-item d-flex\u0022\u003E\u003Ci class=\u0022bi bi-info-circle flex-shrink-0\u0022\u003E\u003C/i\u003E\u003Cdiv\u003E\u003Ch3\u003ENo enabled migration options\u003C/h3\u003E\u003Cp\u003ENo additional source providers or execution profiles are currently enabled for your account. Submission is unavailable until an approved option is assigned.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022loading\u0022 class=\u0022d-none\u0022\u003E\u003Cdiv class=\u0022container\u0022\u003E\u003Cdiv class=\u0022php-email-form\u0022\u003E\u003Cdiv class=\u0022loading d-block\u0022\u003ELoading enabled source providers, connections, and execution profiles\u2026\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022error\u0022 class=\u0022d-none\u0022\u003E\u003Cdiv class=\u0022container\u0022\u003E\u003Cdiv class=\u0022php-email-form\u0022\u003E\u003Cdiv class=\u0022error-message d-block\u0022\u003EWe could not prepare this migration submission. Verify your authorised access and approved source references, then try again. Trace ID: TRC-7A41C9\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/section\u003E\u003Csection id=\u0022screen-SCR_002\u0022 data-role=\u0022screen\u0022 data-screen-id=\u0022SCR_002\u0022 class=\u0022section\u0022\u003E\u003Cdiv class=\u0022page-title dark-background\u0022\u003E\u003Cdiv class=\u0022container d-lg-flex justify-content-between align-items-center\u0022\u003E\u003Cdiv\u003E\u003Cp id=\u0022migration_executions_nav\u0022 class=\u0022mb-1 small\u0022\u003EMigrations \u003Ci class=\u0022bi bi-chevron-right px-1\u0022\u003E\u003C/i\u003E Executions\u003C/p\u003E\u003Ch1 id=\u0022execution_header\u0022 class=\u0022mb-2 mb-lg-0\u0022\u003EMigration execution status\u003C/h1\u003E\u003C/div\u003E\u003Cbutton id=\u0022refresh_execution_status_button\u0022 type=\u0022button\u0022 data-action=\u0022refresh-status\u0022 class=\u0022btn btn-outline-light mt-3 mt-lg-0\u0022\u003E\u003Ci class=\u0022bi bi-arrow-clockwise me-1\u0022\u003E\u003C/i\u003E Refresh status\n      \u003C/button\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv data-state=\u0022default\u0022 class=\u0022container\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-12\u0022\u003E\u003Cdiv class=\u0022portfolio-info\u0022\u003E\u003Cdiv class=\u0022d-flex flex-column flex-lg-row justify-content-between align-items-lg-start gap-3\u0022\u003E\u003Cdiv\u003E\u003Cp class=\u0022mb-1 text-uppercase small\u0022\u003EExecution ID\u003C/p\u003E\u003Ch3 id=\u0022execution_id\u0022 class=\u0022mb-2\u0022\u003EMIG-2025-0418-8F2C\u003C/h3\u003E\u003Cp class=\u0022mb-0\u0022\u003E\u003Cstrong\u003EState version:\u003C/strong\u003E 18 \u00A0 \u003Cstrong\u003ELast updated:\u003C/strong\u003E 18 Apr 2025, 14:42 UTC\u003C/p\u003E\u003C/div\u003E\u003Cdiv class=\u0022text-lg-end\u0022\u003E\u003Cspan id=\u0022execution_status_badge\u0022 class=\u0022badge text-bg-warning px-3 py-2\u0022\u003ECompleted with warnings\u003C/span\u003E\u003Cdiv class=\u0022mt-2\u0022\u003E\u003Cspan id=\u0022terminal_result_badge\u0022 class=\u0022badge text-bg-dark px-3 py-2\u0022\u003ETerminal result: CompletedWithWarnings\u003C/span\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Chr/\u003E\u003Cp class=\u0022mb-0 small\u0022\u003E\u003Ci class=\u0022bi bi-shield-lock me-1\u0022\u003E\u003C/i\u003ETechnical execution status only. This screen does not grant business, UAT, security-risk, operational, release, or production approval.\u003C/p\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-12\u0022\u003E\u003Cdiv class=\u0022row gy-4\u0022\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv id=\u0022source_summary_panel\u0022 class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-git me-2\u0022\u003E\u003C/i\u003ESource summary\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003EProvider\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022source_provider_value\u0022\u003EGitHub Enterprise\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003EReference\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022source_reference_value\u0022\u003Eplatform/payments-api\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ERequested / resolved\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022source_revision_values\u0022\u003Erelease/2025.04 / 7af3c9d1e4b8\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ERepository fingerprint\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022repository_fingerprint_value\u0022\u003Esha256:9c72\u20264e1a\u003C/span\u003E\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv id=\u0022execution_profile_summary\u0022 class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-sliders me-2\u0022\u003E\u003C/i\u003EExecution profile\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003EProfile / version\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022execution_profile_values\u0022\u003EEP-MODERNIZE-JAVA / 3.4.1\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003EAcquisition\u003C/strong\u003E\u003Cbr/\u003EVerified \u00B7 18 Apr 2025, 14:11 UTC\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003EInput commit\u003C/strong\u003E\u003Cbr/\u003E7af3c9d1e4b8\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-diagram-3 me-2\u0022\u003E\u003C/i\u003EExecution identity\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003ECorrelation / trace ID\u003C/strong\u003E\u003Cbr/\u003E\u003Cspan id=\u0022correlation_id_value\u0022\u003Etrc-7d1a54c9-8ce2\u003C/span\u003E\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ECreated\u003C/strong\u003E\u003Cbr/\u003E18 Apr 2025, 14:08 UTC\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ERetry lineage\u003C/strong\u003E\u003Cbr/\u003EInitial execution\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-md-6 col-xl-3\u0022\u003E\u003Cdiv id=\u0022technical_completion_summary\u0022 class=\u0022portfolio-info h-100\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-check2-circle me-2\u0022\u003E\u003C/i\u003ETechnical completion\u003C/h3\u003E\u003Cul\u003E\u003Cli\u003E\u003Cstrong\u003ERequired checks\u003C/strong\u003E\u003Cbr/\u003EPassed\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ENon-blocking warnings\u003C/strong\u003E\u003Cbr/\u003E2 profile-authorised\u003C/li\u003E\u003Cli\u003E\u003Cstrong\u003ELast safe checkpoint\u003C/strong\u003E\u003Cbr/\u003Echkpt-validate-018\u003C/li\u003E\u003C/ul\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-12\u0022\u003E\u003Cdiv id=\u0022execution_timeline\u0022 class=\u0022portfolio-info\u0022\u003E\u003Ch3\u003E\u003Ci class=\u0022bi bi-signpost-split me-2\u0022\u003E\u003C/i\u003EExecution progression\u003C/h3\u003E\u003Cdiv class=\u0022row gy-3 text-center\u0022\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003ESubmitted\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EIngesting\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EAnalysing\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EPlanning\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003ETransforming\u003C/strong\u003E\u003C/div\u003E\u003Cdiv class=\u0022col-6 col-md\u0022\u003E\u003Ci class=\u0022bi bi-check-circle-fill text-success d-block fs-4\u0022\u003E\u003C/i\u003E\u003Cstrong class=\u0022small\u0022\u003EBuil"
  }
]
```


## State And Validation
- Include local/shared UI state and user-facing validation from frontend_screen detail and TEXT_UI.
- Include API-linked loading, success, error, and server validation states only for scoped backend APIs.

## Artifact Applicability
| Artifact | Status |
|---|---|
| action-catalog.json | required and loaded |
| frontend_screen detail | required and loaded |
| TEXT_UI | required and loaded |
| frontend-backend mappings | applicable |
| api detail | required and loaded |
| use_case detail | loaded |
| template artifacts | optional and loaded |

## Traceability
| LLD ID | Component ID | Screen ID | Route | Menu Metadata | Use Case IDs | API IDs | Output | Frontend Screen Detail Source | API Detail Source | Use Case Detail Source | TEXT_UI Source | Template Source |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| LLD-0001 | 265a629d-5db6-482e-b17a-e2f68a13fb06 | SCR_001 | Not specified | Not specified | UC_001 | API_001 | generated frontend output | action-catalog-detail/frontend_screen/SCR_001 | action-catalog-detail/api/API_001,action-catalog-detail/api/API_002,action-catalog-detail/api/API_003,action-catalog-detail/api/API_004,action-catalog-detail/api/API_005 | action-catalog-detail/use_case/UC_001,action-catalog-detail/use_case/UC_002,action-catalog-detail/use_case/UC_003,action-catalog-detail/use_case/UC_004,action-catalog-detail/use_case/UC_005 | TEXT_UI | https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html |
| LLD-0002 | 265a629d-5db6-482e-b17a-e2f68a13fb06 | SCR_002 | Not specified | Not specified | UC_002,UC_003 | API_002,API_003 | generated frontend output | action-catalog-detail/frontend_screen/SCR_002 | action-catalog-detail/api/API_001,action-catalog-detail/api/API_002,action-catalog-detail/api/API_003,action-catalog-detail/api/API_004,action-catalog-detail/api/API_005 | action-catalog-detail/use_case/UC_001,action-catalog-detail/use_case/UC_002,action-catalog-detail/use_case/UC_003,action-catalog-detail/use_case/UC_004,action-catalog-detail/use_case/UC_005 | TEXT_UI | https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html |
| LLD-0003 | 265a629d-5db6-482e-b17a-e2f68a13fb06 | SCR_003 | Not specified | Not specified | UC_004 | API_004 | generated frontend output | action-catalog-detail/frontend_screen/SCR_003 | action-catalog-detail/api/API_001,action-catalog-detail/api/API_002,action-catalog-detail/api/API_003,action-catalog-detail/api/API_004,action-catalog-detail/api/API_005 | action-catalog-detail/use_case/UC_001,action-catalog-detail/use_case/UC_002,action-catalog-detail/use_case/UC_003,action-catalog-detail/use_case/UC_004,action-catalog-detail/use_case/UC_005 | TEXT_UI | https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html |
| LLD-0004 | 265a629d-5db6-482e-b17a-e2f68a13fb06 | SCR_004 | Not specified | Not specified | UC_005 | API_005 | generated frontend output | action-catalog-detail/frontend_screen/SCR_004 | action-catalog-detail/api/API_001,action-catalog-detail/api/API_002,action-catalog-detail/api/API_003,action-catalog-detail/api/API_004,action-catalog-detail/api/API_005 | action-catalog-detail/use_case/UC_001,action-catalog-detail/use_case/UC_002,action-catalog-detail/use_case/UC_003,action-catalog-detail/use_case/UC_004,action-catalog-detail/use_case/UC_005 | TEXT_UI | https://facillimasalesdiag.blob.core.windows.net/uifiles/e7275e26-e322-4f1c-a1b0-1463b7457348/e7275e26-e322-4f1c-a1b0-1463b7457348_UIFile.html |
