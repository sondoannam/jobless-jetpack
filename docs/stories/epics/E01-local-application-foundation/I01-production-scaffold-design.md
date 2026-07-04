# I01 — Production Application Scaffold Design

## Status

Approved on 2026-07-04.

## Goal

Create a production-oriented application foundation with independently
verifiable shared tooling, transport contracts, NestJS API, TanStack Start web
application, and cross-app quality gates.

The initiative prepares boundaries and libraries that support real behavior. It
does not install future infrastructure merely because the final architecture
mentions it.

## Story Order

1. `US-002` — shared TypeScript and ESLint configuration.
2. `US-003` — framework-neutral transport contracts.
3. `US-004` — production NestJS API shell.
4. `US-005` — production TanStack Start web shell.
5. `US-006` — integrated browser and CI quality gate.

Each story must pass its own verification before the next story is promoted.

## Shared Tooling

Create:

```text
packages/typescript-config/
packages/eslint-config/
```

The TypeScript package exposes strict base, Node, library, and React
configurations. The ESLint package exposes flat configurations for base
TypeScript, Node/NestJS, and React applications.

Prettier remains a root concern. Vitest uses local package configuration unless
duplication proves that a shared test package is useful.

## Shared Contracts

Create `@jobless-jetpack/contracts`.

The package contains only data that crosses the API boundary:

- Runtime schemas.
- Inferred TypeScript response and error types.
- Stable transport constants when needed.

The initial contracts are:

- `HealthResponse`.
- `ApiError`.

The package must not import NestJS, React, Axios, Prisma, or internal service
types. Backend-only domain entities, repositories, service interfaces, queue
internals, and provider payloads remain private to the owning package.

Zod 4 provides runtime parsing. TypeScript types are inferred from schemas so
the API and web application do not maintain parallel representations.

## NestJS API

Create `@jobless-jetpack/api` using NestJS 11 and the Express adapter.

Express is selected because it is NestJS's default path, integrates directly
with Supertest, and keeps later multipart JD uploads on the most mature NestJS
integration path.

The API foundation includes:

- Strict TypeScript and ESLint.
- Validated environment variables.
- `/api/v1/health`.
- Shared health and error contracts.
- Request IDs and structured Pino logs.
- Global JSON error mapping.
- Helmet.
- Explicit CORS origin.
- Graceful shutdown hooks.
- Swagger/OpenAPI in non-production environments.
- A Terminus health module that can accept infrastructure indicators later.
- Unit and HTTP integration proof.

The API foundation excludes databases, queues, object storage, authentication,
workers, and domain CRUD.

## TanStack Start Web

Create `@jobless-jetpack/web` using TanStack Start, React, Tailwind CSS v4,
TanStack Query, Axios, and Zustand.

State ownership:

- TanStack Router owns route and search state.
- TanStack Query owns server state and caching.
- Zustand is reserved for genuine client-only application state.
- Component-local state remains local.

The first route:

- Uses a configured Axios client.
- Treats HTTP data as unknown.
- Parses the health response with the shared schema.
- Loads through TanStack Query.
- Renders connected, degraded, loading, and error states.

The root includes metadata, a document shell, an error boundary, and a
not-found screen. Query and router devtools are development-only.

TanStack Form and TanStack Table are deferred until their first real form and
dashboard stories. No placeholder global store is created merely because
Zustand is installed.

## Integrated Quality Gate

The initiative adds:

- Root commands that execute real package tasks.
- Package build, lint, typecheck, and tests.
- A Playwright browser smoke test for the web-to-API health path.
- A GitHub Actions workflow using the pinned Node and pnpm versions.
- Frozen-lockfile, peer-dependency, and high-severity audit checks.
- Harness story verification for all five stories.

## Data Flow

```text
NestJS HealthController
  -> HealthResponse type
  -> HTTP JSON
  -> Axios receives unknown
  -> HealthResponseSchema parses
  -> TanStack Query caches trusted data
  -> route renders system status
```

## Error Contract

API failures use:

```text
statusCode
code
message
requestId
timestamp
path
```

Validation errors may add structured details later without changing the base
shape. Secrets, stack traces, and raw provider errors are not returned.

The web client distinguishes:

- Network/configuration failure.
- Non-success HTTP response.
- Contract validation failure.
- Healthy response.

## Dependency Posture

Install and wire now:

- TypeScript, ESLint, Vitest.
- NestJS core/config/swagger/terminus/testing.
- Express, Helmet, Pino, Zod.
- TanStack Start/Router/Query.
- Axios, Zustand, Tailwind CSS.
- React Testing Library and Playwright.

Defer:

- Prisma/PostgreSQL.
- Redis/BullMQ.
- MinIO.
- JWT/password/authentication packages.
- TanStack Form and Table.
- Markdown editing/rendering.
- LLM provider SDKs.

## Alternatives Considered

1. Install the entire future stack. Rejected because unused infrastructure
   dependencies do not establish valid production behavior.
2. Create minimal framework-generated shells. Rejected because contracts,
   validation, observability, security, testing, and error boundaries would
   immediately require structural rework.
3. Build the bounded production foundation above. Accepted because every
   dependency supports an exercised boundary and every story has proof.
