# Frontend runtime and toolchain prerequisites

The JavaScript application targets React Native 0.73.2 and requires Node.js/npm versions supported by that release, Java 17, Android SDK/build tools compatible with the React Native 0.73.2 Gradle matrix, and Xcode/CocoaPods versions approved by the native release pipeline.

Runtime configuration is supplied through native injection or `app.json`/test configuration. Required production values are never committed here:

- `APP_MODE`: `mock`, `development`, `test`, or `production`
- `API_BASE_URL`
- `IDENTITY_PROVIDER_URL`
- `IDENTITY_PROVIDER_CLIENT_ID`
- `IDENTITY_PROVIDER_REDIRECT_URI`
- `ARTIFACT_RETRIEVAL_HOST`

Production requires HTTPS and rejects mock adapters. Mock mode is restricted to development/test demonstration use and must not be packaged into a production build.

Production also requires an HTTPS artifact retrieval host. Opaque `migrationtool://artifact/...` references may be used when the approved native retrieval adapter owns the backend authorization boundary.

Android release signing must be supplied through `MIGRATION_RELEASE_KEYSTORE`, `MIGRATION_RELEASE_KEYSTORE_PASSWORD`, `MIGRATION_RELEASE_KEY_ALIAS`, and `MIGRATION_RELEASE_KEY_PASSWORD`; the debug keystore is never used for release builds.

Before a release, run:

```text
npm ci
npm run typecheck
npm run lint
npm test -- --runInBand
npm run bundle:check
npm audit
```

Android and iOS native projects are included in this repository. Native builds additionally require production signing configuration, CocoaPods/Xcode setup, and platform-specific host adapter registrations. The `build:ios` script uses the workspace when CocoaPods has generated one and otherwise falls back to the checked-in Xcode project.
