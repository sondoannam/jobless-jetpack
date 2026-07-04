# Jobless Jetpack v0.2 Spec Ingestion Plan

> **Execution rule:** Follow this Harness story packet inline. Do not use Khuym
> skills or introduce a parallel project-management structure.

**Goal:** Convert the approved v0.2 seed documents into concise living Harness
contracts without scaffolding application code.

**Architecture:** Keep the seed documents stable as historical input. Split
current truth across focused product contracts, architecture boundaries,
durable decisions, a candidate roadmap, and Harness records.

**Tech Stack:** Markdown, Git, SQLite-backed Harness CLI.

---

### Task 1: Establish repository identity and agent workflow

**Files:**

- Modify: `AGENTS.md`
- Modify: `README.md`
- Modify: `jobless-jacket-docs-v0.2/README.md`
- Modify: `jobless-jacket-docs-v0.2/SPEC.md`

- [x] Replace generic repository identity with Jobless Jetpack.
- [x] Preserve the Harness reading order and add the Khuym prohibition.
- [x] Correct seed-document title and version mismatches.
- [x] Verify names with:

```bash
rg -n "Jobless Jacket|Career Vault" AGENTS.md README.md docs/product docs/ARCHITECTURE.md jobless-jacket-docs-v0.2
rg -n '^Version: `0\\.1`' jobless-jacket-docs-v0.2/SPEC.md
```

Expected: no stale product-name or seed-version matches.

### Task 2: Create the living product contract

**Files:**

- Modify: `docs/product/README.md`
- Create: `docs/product/overview.md`
- Create: `docs/product/workflow.md`
- Create: `docs/product/truth-and-evidence.md`
- Create: `docs/product/artifacts.md`
- Create: `docs/product/roadmap.md`

- [x] Capture current scope, strategies, MVP, v1, and explicit non-goals.
- [x] Define workflow stages, review gates, statuses, and retry behavior.
- [x] Define evidence sources, claim risk levels, and forbidden claims.
- [x] Define input/output artifacts and ATS PDF requirements.
- [x] Map candidate milestones without claiming implementation.

### Task 3: Record technical and workflow decisions

**Files:**

- Modify: `docs/ARCHITECTURE.md`
- Create: `docs/decisions/0008-jobless-jetpack-product-baseline.md`
- Create: `docs/decisions/0009-harness-only-project-workflow.md`
- Create: `docs/decisions/0010-local-first-application-architecture.md`
- Create: `docs/decisions/0011-evidence-backed-generation.md`

- [x] Describe the proposed monorepo components and dependency boundaries.
- [x] Separate accepted baseline from unresolved implementation decisions.
- [x] Record the Khuym exclusion as a durable workflow decision.
- [x] Record evidence-backed generation as a non-negotiable behavior.

### Task 4: Create the candidate delivery map

**Files:**

- Modify: `docs/stories/README.md`
- Modify: `docs/stories/backlog.md`

- [x] Add candidate epics from foundation through portfolio readiness.
- [x] Select monorepo foundation as the next candidate story.
- [x] Keep all unselected work unsliced and unimplemented.

### Task 5: Register and verify Harness state

**Durable records:**

- Story: `US-000`
- Decisions: `0008` through `0011`

- [x] Add the story with a deterministic documentation verification command.
- [x] Add the four accepted decision records.
- [x] Mark only documentation proof as implemented evidence.
- [x] Run:

```bash
scripts/bin/harness-cli story verify US-000
scripts/bin/harness-cli query matrix
scripts/bin/harness-cli query decisions
scripts/bin/harness-cli audit
git diff --check
git status --short
```

Expected: story verification passes, decisions are registered, no whitespace
errors exist, and only intended documentation files are changed.

### Task 6: Close with trace evidence

- [x] Record a detailed high-risk trace linked to intake `2` and story
  `US-000`.
- [x] Include files read, files changed, decisions, validation results, and
  remaining open questions.
- [x] Confirm the trace meets the detailed tier.
