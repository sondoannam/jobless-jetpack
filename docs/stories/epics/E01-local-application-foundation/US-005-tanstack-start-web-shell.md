# US-005 — TanStack Start Web Shell

## Status

Implemented.

## Lane

Normal.

## Contract

Create a production-oriented TanStack Start application shell that consumes the
NestJS health endpoint through shared runtime contracts.

## Acceptance Criteria

- TanStack Router and Query are configured at the application root.
- Axios has a validated base URL and explicit timeout.
- Unknown HTTP data is parsed with `HealthResponseSchema`.
- The home route renders loading, connected, degraded, and error states.
- Tailwind CSS v4 is active.
- Root metadata, error boundary, and not-found behavior exist.
- Zustand is installed for future client-only state without a placeholder
  global store.
- Unit/component tests cover client parsing and route states.
- TanStack Form and Table are not installed before a real consumer exists.

## Proof

```bash
pnpm --filter @jobless-jetpack/web lint
pnpm --filter @jobless-jetpack/web typecheck
pnpm --filter @jobless-jetpack/web test
pnpm --filter @jobless-jetpack/web build
```
