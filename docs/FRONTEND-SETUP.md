# Frontend setup

The Migration Tool is a pure React 18 web application built with Vite and TypeScript.

Runtime configuration is supplied through Vite environment variables. Required production values are never committed here:

- `APP_MODE`: `mock`, `development`, `test`, or `production`
- `API_BASE_URL`
- `IDENTITY_PROVIDER_URL`
- `IDENTITY_PROVIDER_CLIENT_ID`
- `IDENTITY_PROVIDER_REDIRECT_URI`
- `ARTIFACT_RETRIEVAL_HOST`

Production requires HTTPS and rejects mock adapters. Mock mode is restricted to development demonstration use.

Production also requires an HTTPS artifact retrieval host. Opaque `migrationtool://artifact/...` references may be used when the approved native retrieval adapter owns the backend authorization boundary.

Before a release, run:

```text
npm ci
npm run typecheck
npm run lint
npm test -- --runInBand
npm audit
```
