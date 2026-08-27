# Web application

The migration tool is a pure React browser application. The existing migration
services, Redux slices, API caller, validators, and domain types are retained.

## Commands

```text
npm run web
npm run build:web
npm run preview:web
```

The production build reads these values from Vite environment variables (with
the `VITE_` prefix also supported):

- `APP_MODE`
- `API_BASE_URL`
- `IDENTITY_PROVIDER_URL`
- `IDENTITY_PROVIDER_CLIENT_ID`
- `IDENTITY_PROVIDER_REDIRECT_URI`
- `IDENTITY_PROVIDER_SIGN_IN_URL`
- `ARTIFACT_RETRIEVAL_HOST`
- `API_VERSION`
- `APP_WEB_URL`

Production web deployments must register approved authentication, secure-session,
artifact retrieval, and telemetry adapters through
`globalThis.__MIGRATION_HOST_ADAPTERS__` before loading the application bundle.
Mock mode remains available for local demonstration and automated tests.
