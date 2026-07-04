# 0012 Runtime-Validated Transport Contracts

Date: 2026-07-04

## Status

Accepted

## Context

The API and web application need shared transport DTOs. TypeScript-only
interfaces disappear at runtime, so they cannot prove that an HTTP response
matches the compile-time expectation.

Sharing backend entities or framework DTO classes would expose internal
implementation details and couple the web application to NestJS or Prisma.

## Decision

Create `@jobless-jetpack/contracts` as a framework-neutral package containing
Zod 4 schemas and inferred TypeScript types for data that crosses application
boundaries.

Only cross-boundary request, response, event, and public error contracts belong
in the package. Backend domain objects, repositories, service interfaces,
Prisma models, queue internals, and provider payloads remain private.

Consumers must parse untrusted boundary data before promoting it to a trusted
contract type.

## Alternatives Considered

1. Share TypeScript interfaces only. Rejected because runtime data remains
   unchecked.
2. Share NestJS DTO classes. Rejected because it couples frontend code to a
   backend framework.
3. Generate the first client from OpenAPI. Deferred until endpoint volume makes
   generation more valuable than direct schemas.

## Consequences

Positive:

- Runtime and compile-time contracts originate together.
- Contract drift fails at the consuming boundary.
- Framework and persistence details stay private.

Tradeoffs:

- Zod becomes a runtime dependency of contract consumers.
- OpenAPI integration needs a NestJS-side adapter.

## Follow-Up

- Re-evaluate generated clients after several stable API domains exist.
