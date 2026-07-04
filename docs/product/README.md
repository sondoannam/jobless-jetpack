# Product Docs

This directory is the living product contract for **Jobless Jetpack**.

Read:

- `overview.md` — purpose, users, scope, strategies, MVP, and v1.
- `workflow.md` — staged generation and application lifecycle.
- `truth-and-evidence.md` — non-negotiable claim and evidence rules.
- `artifacts.md` — source, review, storage, and application artifacts.
- `roadmap.md` — candidate delivery sequence without implementation claims.

The v0.2 documents under `jobless-jacket-docs-v0.2/` are seed input and
historical context. When a living contract and the seed differ, resolve the
difference through intake and a decision record rather than silently editing
both as parallel sources of truth.

## Update Rule

When behavior changes:

1. Update the affected product doc.
2. Update or create the story packet.
3. Update durable proof status with `scripts/bin/harness-cli story add` or
   `scripts/bin/harness-cli story update`.
4. Record a decision if the change affects architecture, scope, risk, or a
   previously settled product rule.
