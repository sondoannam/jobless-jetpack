# Jobless Jetpack Architecture

## Status

This document records the accepted application baseline derived from the v0.2
seed specification. No application code exists yet. Component names describe
intended boundaries, not implemented services.

## Architecture Goals

- Run the complete personal workflow locally.
- Keep product rules independent from frameworks and providers.
- Separate interactive HTTP work from retryable generation work.
- Preserve user, profile, application, run, and artifact ownership boundaries.
- Make LLM, storage, and renderer implementations replaceable.
- Allow future demo deployment without embedding single-user assumptions in the
  domain model.
- Prefer the smallest useful vertical slice over speculative scaffolding.

## Runtime Components

```text
TanStack Start web app
        |
        | REST + authenticated artifact access
        v
NestJS API entrypoint
        |
        +---- PostgreSQL via Prisma
        |
        +---- Redis / BullMQ ----> NestJS worker entrypoint
        |                               |
        |                               +---- LLM provider gateway
        |                               +---- resume generation
        |                               +---- Playwright renderer
        |
        +---- storage abstraction ----> MinIO
```

The API and worker use the same NestJS codebase with separate process
entrypoints. A separate `apps/worker` is not introduced unless runtime evidence
shows that shared packaging is harmful.

## Intended Monorepo

```text
apps/
  web/        TanStack Start browser application
  api/        NestJS API and worker entrypoints

packages/
  contracts/  Boundary schemas and shared API/event types
  db/         Prisma schema, migrations, client, and repositories
  agent/      Staged analysis, planning, and generation orchestration
  resume/     Resume domain, evidence trace, and validation rules
  render/     ATS HTML/CSS template and PDF rendering
  llm/        Provider-independent model gateway
  storage/    Object-storage interface and MinIO implementation
  config/     Parsed environment configuration

infra/
  docker/     Local PostgreSQL, Redis, and MinIO
  scripts/    Local service and bucket setup
  env/        Environment examples without secrets
```

This structure is a boundary map. Directories are created only when a selected
story needs them.

## Dependency Direction

```text
domain <- application <- infrastructure <- interface <- app surfaces
```

| Layer | Responsibility | Must not depend on |
| --- | --- | --- |
| Domain | Evidence, claim risk, resume, application, and status rules | NestJS, TanStack, Prisma, Redis, MinIO, provider SDKs |
| Application | Commands, queries, staged use cases, and ports | Concrete database, queue, storage, or LLM clients |
| Infrastructure | Prisma, BullMQ, MinIO, providers, Playwright | Browser state or interface controllers |
| Interface | HTTP DTOs, authentication guards, job processors | UI implementation details |
| Web surface | User workflows and API client | Domain internals or database types |

Shared contracts must represent boundary data, not expose Prisma records as the
public API.

## Primary Data Flow

```text
JD input
  -> boundary parsing and file extraction
  -> immutable JD source
  -> queued JD analysis
  -> reviewed analysis
  -> queued tailoring plan
  -> reviewed plan
  -> queued resume package
  -> versioned manual edit
  -> queued PDF render
  -> selected application artifact
```

Each asynchronous attempt creates a new `GenerationRun`. Failed or partial
outputs do not advance the application status.

## State Ownership

PostgreSQL owns:

- Users and refresh-token records.
- Career-profile versions and active-profile selection.
- Job applications and normalized JD text.
- JD analyses and tailoring plans.
- Resume versions and application status.
- Generation-run and artifact metadata.
- Prompt identifiers and versions used by runs.

MinIO owns:

- Original uploaded documents.
- Original profile YAML snapshots.
- Generated YAML, JSON, Markdown, reports, traces, and PDFs.

Redis/BullMQ owns transient queue state. Redis is not the source of truth for
product records or completed artifacts.

## Boundary Parsing

All unknown data is parsed before entering inner layers:

- HTTP bodies, params, query strings, and upload metadata.
- Environment variables.
- JWT claims and refresh-token input.
- Prisma rows returned from infrastructure.
- Queue job payloads.
- LLM structured output.
- MinIO object metadata.
- Parsed PDF and DOCX text.

Target flow:

```text
unknown -> schema parser -> typed command or DTO -> use case -> domain object
```

LLM output is always untrusted input. It must pass structural validation and
evidence-policy checks before becoming a valid analysis, plan, or resume.

## Security and Privacy

- Public signup is disabled in v1.
- The seed administrator is created from environment configuration.
- Access tokens are short-lived.
- Refresh tokens are hashed, rotated, and revocable.
- Secrets and raw credentials are never logged.
- Artifact access is scoped to the owning user and domain record.
- Personal source data must not enter demo fixtures or portfolio screenshots.
- Operational logs and product audit/history records remain distinct.

Authentication transport details require a dedicated high-risk decision before
implementation.

## Observability

The server should emit one canonical structured request log with timestamp,
level, request ID, user ID when known, action, duration, status code, and
message.

Generation runs additionally record:

- Run type and owning record.
- Status and attempt.
- Provider and model.
- Prompt ID and version.
- Duration.
- Non-sensitive failure category and summary.
- Produced artifact references.

## Validation Shape

Expected proof layers are:

- Unit: evidence policy, claim risk, status transitions, and pure formatting.
- Integration: Prisma constraints, auth rotation, queue jobs, storage, provider
  adapters, extraction, and rendering.
- E2E: login through PDF download and application status.
- Platform: Docker Compose startup and deployment-specific smoke tests.

Commands are added only when the selected stack is scaffolded.

## Accepted Baseline

- Local-first pnpm/Turborepo monorepo.
- TanStack Start, TypeScript, and Tailwind CSS for the browser surface.
- NestJS REST API and same-codebase BullMQ worker entrypoint.
- PostgreSQL with Prisma.
- Redis with BullMQ.
- MinIO behind a storage interface.
- Provider-independent LLM gateway.
- HTML/CSS rendered to PDF with Playwright.
- One `standard_ats` template and a two-page default maximum.

## Unresolved Decisions

These require story-level design before implementation:

- Exact dependency and runtime versions.
- Browser access-token storage and refresh-token cookie/transport strategy.
- Exact Prisma schema, indexes, retention, and deletion behavior.
- MinIO object paths, signed-access behavior, and retention.
- Canonical editable resume representation and Markdown/JSON synchronization.
- Profile import through UI versus repository-local development path.
- Default LLM provider, model, fallback, budgets, and evaluation method.
- Prompt fixture and regression-evaluation approach.
