# US-006 — Integrated Quality Gate

## Status

Implemented.

## Lane

Normal.

## Contract

Prove the application foundation as one system and preserve the proof in local
commands, CI, and Harness.

## Acceptance Criteria

- Root format, lint, typecheck, test, and build commands pass.
- A browser smoke test proves the web application renders API health.
- Contract mismatch behavior is covered.
- CI uses frozen pnpm installation and the pinned Node version.
- Peer dependency and high-severity vulnerability checks pass.
- Each story has a deterministic Harness verification command and evidence.

## Proof

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
pnpm install --frozen-lockfile
pnpm peers check
pnpm audit --audit-level high
scripts/bin/harness-cli story verify-all
```
