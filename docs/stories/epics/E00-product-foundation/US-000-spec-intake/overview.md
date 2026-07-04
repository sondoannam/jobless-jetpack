# US-000 — Ingest Jobless Jetpack v0.2

## Current Behavior

The repository contains the generic Harness scaffold and a v0.2 seed document
set under `jobless-jacket-docs-v0.2/`. The seed documents describe Jobless
Jetpack, but the root README, product docs, architecture guide, story backlog,
and durable Harness records do not yet represent that product.

## Target Behavior

The repository exposes a concise living contract for Jobless Jetpack:

- Product identity, scope, users, and non-goals are easy to find.
- The staged JD-to-resume workflow and application lifecycle are explicit.
- Truthfulness and evidence tracing are non-negotiable product rules.
- Required generated artifacts and review gates are defined.
- The local-first application architecture is recorded without claiming that
  application code already exists.
- Candidate epics are visible without prematurely creating every story.
- The repository explicitly uses Harness, not Khuym, for project workflow.

## Affected Users

- Son, the primary local user and product owner.
- Coding agents working in this repository.
- Future recruiters or portfolio reviewers using a safe demo.

## Affected Product Docs

- `README.md`
- `AGENTS.md`
- `docs/ARCHITECTURE.md`
- `docs/product/`
- `docs/stories/backlog.md`
- `docs/decisions/`

## Non-Goals

- Scaffolding the pnpm/Turborepo application.
- Installing dependencies.
- Defining the final Prisma schema or HTTP API.
- Implementing authentication, LLM calls, queues, storage, or PDF rendering.
- Creating story packets for every roadmap item.
- Replacing Harness with another project-management or agent workflow.
