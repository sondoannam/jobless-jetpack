# 0013 NestJS Express API Baseline

Date: 2026-07-04

## Status

Accepted

## Context

NestJS supports Express and Fastify. The product will later accept multipart JD
files and needs mature testing, security middleware, Swagger, structured logs,
and broad NestJS ecosystem compatibility.

## Decision

Use NestJS 11 with the Express adapter for the initial API.

The API uses validated configuration, Pino request logging, Helmet, explicit
CORS policy, graceful shutdown, Swagger outside production, and Terminus-ready
health checks.

The decision may be revisited only with measured performance or compatibility
evidence. Framework adapter choice must not leak into domain or application
logic.

## Alternatives Considered

1. Fastify. Viable, but deferred because the initial workload does not justify
   additional adapter-specific integration choices.
2. Express. Accepted as the lowest-risk NestJS baseline for uploads and
   Supertest.

## Consequences

Positive:

- Default NestJS documentation and ecosystem paths apply.
- Multipart and HTTP integration testing remain straightforward.

Tradeoffs:

- Fastify may offer higher raw throughput.
- Adapter migration would require interface-level testing.

## Follow-Up

- Benchmark only if API throughput becomes a measured constraint.
