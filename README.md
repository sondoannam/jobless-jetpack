# Jobless Jetpack

Jobless Jetpack is a local-first, AI-assisted job application cockpit. It turns
a job description into a truthful, evidence-backed resume package, gives the
user explicit review gates, renders an ATS-friendly PDF, and preserves
application history.

The product is built for Son's personal job search first. Its boundaries should
remain clean enough to support a privacy-safe portfolio demo later.

## Current Status

The repository is in product-intake and foundation planning.

- The Harness framework and durable database are initialized.
- The v0.2 seed specification has been accepted as input.
- Living product and architecture contracts are being derived from that input.
- No application source, monorepo, dependencies, runtime services, or product
  tests exist yet.

Do not interpret documented target architecture as implemented behavior.

## Product Principle

> Help Son become the strongest honest version of himself for each job
> description.

Every resume claim must trace to approved evidence. Unsupported requirements
belong in a gap report, never in the employer-facing resume.

## Core Workflow

```text
Import JD
  -> Analyze requirements and fit
  -> Generate a reviewable tailoring plan
  -> Generate an evidence-traced resume package
  -> Review and edit Markdown
  -> Render an ATS-friendly PDF
  -> Track application status
```

The supported positioning strategies are:

- Frontend Developer / Engineer: junior to middle.
- Fullstack TypeScript Developer: fresher to junior.
- AI Application / RAG Engineer: fresher to junior.

## Intended Technical Baseline

The accepted local-first baseline is:

- pnpm workspace and Turborepo.
- TanStack Start web application.
- NestJS REST API with a separate BullMQ worker entrypoint.
- PostgreSQL and Prisma for product state.
- Redis and BullMQ for asynchronous generation.
- MinIO for uploaded and generated artifacts.
- Provider-independent LLM gateway.
- HTML/CSS and Playwright for selectable-text A4 PDF rendering.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for boundaries and unresolved
decisions.

## Repository Sources

```text
AGENTS.md
  Stable instructions for coding agents.

jobless-jacket-docs-v0.2/
  Accepted seed specification and generation contracts.

docs/product/
  Living product behavior and constraints.

docs/stories/
  Selected work packets and candidate delivery backlog.

docs/decisions/
  Durable architecture and workflow decisions.

harness.db
  Local, ignored operational state managed by Harness CLI.
```

The seed documents are preserved as input history. Ongoing changes should update
the smaller living contracts instead of extending the monolithic specification.

## Harness Workflow

Read [AGENTS.md](AGENTS.md) before work. The operating loop is:

```text
intent -> intake -> product contract -> selected story -> implementation
       -> validation proof -> trace -> next intent
```

Useful commands:

```bash
scripts/bin/harness-cli query matrix
scripts/bin/harness-cli query backlog
scripts/bin/harness-cli query decisions
scripts/bin/harness-cli query tools --summary
scripts/bin/harness-cli query stats
```

This repository uses Harness as its project workflow. Khuym skills are excluded
because their expected project structure conflicts with the installed Harness
framework.

## Development

Install the pinned workspace tooling:

```bash
pnpm install --frozen-lockfile
```

Root workspace commands:

```bash
cp .env.example .env
pnpm dev
pnpm format:check
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
```

The production foundation includes shared TypeScript/ESLint configuration,
runtime-validated transport contracts, a NestJS API at
`http://localhost:3001/api/v1`, and a TanStack Start web application at
`http://localhost:3000`.

Database, queue, storage, authentication, and domain behavior remain separate
stories. The next candidate is local PostgreSQL, Redis, and MinIO
infrastructure with deterministic health proof.
