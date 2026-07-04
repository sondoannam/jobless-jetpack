# US-001 — Monorepo Foundation

## Status

Implemented

## Lane

Tiny

## User Story

As a developer, I want a pinned pnpm and Turborepo workspace so that future web,
API, and shared packages enter one consistent build and validation system.

## Scope

In scope:

- Root `package.json` with pinned Node and pnpm requirements.
- `pnpm-workspace.yaml` package discovery and dependency safety settings.
- `turbo.json` task contracts.
- Root build, development, format, lint, typecheck, and test commands.
- Deterministic workspace configuration tests.
- Lockfile and generated-output ignore rules.

Out of scope:

- `apps/web` or `apps/api`.
- Framework dependencies.
- HTTP endpoints.
- PostgreSQL, Prisma, Redis, BullMQ, or MinIO.
- Domain packages or placeholder module trees.
- Authentication.

## Acceptance Criteria

- `pnpm install --frozen-lockfile` succeeds after the lockfile exists.
- Node and pnpm versions are explicit.
- The workspace discovers future `apps/*` and `packages/*` packages.
- Turborepo defines `build`, `dev`, `lint`, `typecheck`, and `test`.
- Development tasks are persistent and uncached.
- Build tasks depend on upstream builds and declare cache outputs.
- Root format, build, lint, typecheck, and test commands succeed.
- The workspace contract test fails without required configuration and passes
  with the completed scaffold.
- No application behavior is claimed or scaffolded.

## Validation Evidence

- Workspace contract: 4 tests passed.
- Frozen install: passed with pnpm 11.7.0.
- Formatting: passed with Prettier 3.9.4.
- Turborepo build, lint, typecheck, and test orchestration: passed with zero
  packages in scope, as expected for this root-only story.
- Peer dependency check: no issues.
- High-severity dependency audit: no known vulnerabilities.
- Initial install correctly rejected Turborepo 2.10.3 because it was inside the
  24-hour release cooldown; the mature 2.10.2 release is pinned instead.

## Proof

```bash
pnpm test:workspace
pnpm format:check
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm install --frozen-lockfile
pnpm audit --audit-level high
scripts/bin/harness-cli story verify US-001
```

## Context Sources

- `docs/ARCHITECTURE.md`
- `docs/product/roadmap.md`
- `docs/stories/backlog.md`
- Current pnpm workspace documentation via Context7.
- Current Turborepo task configuration documentation via Context7.
