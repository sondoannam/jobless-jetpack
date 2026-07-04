# US-003 — Shared Transport Contracts

## Status

Implemented.

## Lane

Normal.

## Contract

Create `@jobless-jetpack/contracts` for runtime-validated DTOs shared by the API
and web application.

## Acceptance Criteria

- The package is framework-neutral.
- `HealthResponseSchema` accepts the canonical health payload and rejects drift.
- `ApiErrorSchema` accepts the canonical public error payload and rejects
  missing correlation fields.
- TypeScript types are inferred from the runtime schemas.
- The package publishes focused exports and declaration files.
- No backend-only or frontend-only types are included.

## Proof

```bash
pnpm --filter @jobless-jetpack/contracts lint
pnpm --filter @jobless-jetpack/contracts typecheck
pnpm --filter @jobless-jetpack/contracts test
pnpm --filter @jobless-jetpack/contracts build
```
