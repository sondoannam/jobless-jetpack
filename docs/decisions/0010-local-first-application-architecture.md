# 0010 Local-First Application Architecture

Date: 2026-07-04

## Status

Accepted

## Context

Jobless Jetpack must become useful for a personal job search without waiting
for public SaaS infrastructure. It still needs boundaries that allow a
privacy-safe demo and deployment later.

The workflow combines browser interaction, durable relational state,
asynchronous LLM and rendering jobs, private artifacts, and replaceable
providers.

## Decision

Adopt this baseline:

- pnpm workspace with Turborepo.
- TanStack Start browser application.
- NestJS REST API.
- BullMQ worker as a separate entrypoint in the NestJS application.
- PostgreSQL with Prisma for product state.
- Redis with BullMQ for jobs.
- MinIO behind an object-storage abstraction.
- Provider-independent LLM gateway.
- HTML/CSS to PDF rendering through Playwright.

The API and worker remain process-separable but share an application codebase.
Packages follow inward dependency rules so domain and application behavior do
not depend on frameworks or concrete providers.

This decision accepts component boundaries, not exact versions, schemas,
authentication transport, object paths, or deployment topology.

## Alternatives Considered

1. One synchronous fullstack process with local files. Rejected because LLM and
   PDF work needs retryable execution and durable run history.
2. Separate API and worker applications immediately. Rejected because it adds
   packaging overhead before evidence justifies it.
3. Cloud-first managed services. Rejected because personal local utility is the
   first product goal.

## Consequences

Positive:

- The full workflow can run locally.
- Slow jobs are isolated from HTTP requests.
- Provider and storage implementations remain replaceable.
- Later deployment does not require rewriting core product rules.

Tradeoffs:

- Local PostgreSQL, Redis, and MinIO increase setup cost.
- Multiple runtime processes require stronger integration proof.
- Exact security and data-model choices still need high-risk story decisions.

## Follow-Up

- Verify current framework setup through Context7 when foundation work starts.
- Add exact runtime versions and validation commands in the selected foundation
  story.
