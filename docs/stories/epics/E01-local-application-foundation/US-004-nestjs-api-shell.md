# US-004 — NestJS API Shell

## Status

Implemented.

## Lane

Normal.

## Contract

Create a production-oriented NestJS HTTP foundation with a validated
configuration boundary and a public health contract.

## Acceptance Criteria

- The API starts only with valid environment configuration.
- `GET /api/v1/health` returns a valid shared `HealthResponse`.
- Public errors follow `ApiError` and include a request ID.
- Structured request logs include request identity and duration.
- Helmet and explicit CORS configuration are active.
- Swagger is available outside production and disabled in production.
- Shutdown hooks are enabled.
- Unit and HTTP integration tests cover configuration, health, errors, and
  security headers.
- Database, queue, storage, worker, authentication, and domain CRUD behavior are
  absent.

## Proof

```bash
pnpm --filter @jobless-jetpack/api lint
pnpm --filter @jobless-jetpack/api typecheck
pnpm --filter @jobless-jetpack/api test
pnpm --filter @jobless-jetpack/api build
```
