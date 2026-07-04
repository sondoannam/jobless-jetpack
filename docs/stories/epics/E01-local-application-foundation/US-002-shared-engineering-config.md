# US-002 — Shared Engineering Configuration

## Status

Implemented.

## Lane

Normal.

## Contract

Create reusable TypeScript and ESLint packages for Node libraries, NestJS, and
React without coupling application code to one another.

## Acceptance Criteria

- Strict base, Node, library, and React TypeScript configurations exist.
- ESLint uses flat configuration and type-aware TypeScript rules.
- Node and React consumers extend the correct configurations.
- Package exports are explicit.
- Configuration fixtures prove that expected strictness is active.
- Root build, lint, typecheck, and test commands execute package tasks.

## Proof

```bash
pnpm --filter @jobless-jetpack/typescript-config test
pnpm --filter @jobless-jetpack/eslint-config test
pnpm lint
pnpm typecheck
```
