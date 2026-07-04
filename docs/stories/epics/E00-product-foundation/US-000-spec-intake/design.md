# US-000 Design — Living Product Contract

## Source Hierarchy

The v0.2 documents under `jobless-jacket-docs-v0.2/` remain stable seed input.
They are not extended as the daily product plan.

Current truth is maintained through:

1. `docs/product/` for product behavior and constraints.
2. `docs/ARCHITECTURE.md` for accepted technical boundaries.
3. `docs/stories/` and the durable Harness matrix for selected work.
4. `docs/decisions/` for durable tradeoffs.
5. Executable tests once application implementation exists.

## Document Boundaries

- `overview.md`: purpose, users, goals, non-goals, strategies, MVP, and v1.
- `workflow.md`: staged generation flow, review gates, statuses, and retries.
- `truth-and-evidence.md`: allowed evidence, claim risk, and prohibited claims.
- `artifacts.md`: required inputs, generated outputs, storage roles, and PDF
  constraints.
- `roadmap.md`: milestones and candidate epics without implementation claims.
- `docs/ARCHITECTURE.md`: runtime components, dependencies, data flow,
  security boundaries, and unresolved decisions.

## Harness Workflow

`AGENTS.md` is the stable entrypoint. It names Jobless Jetpack, requires the
existing Harness reading order, and explicitly prohibits Khuym skills because
their project structure conflicts with this repository's Harness lifecycle.

New work follows:

```text
intent -> intake -> living contract -> selected story -> proof -> trace
```

## Durable Records

This intake is represented by:

- High-risk intake `#2`.
- Story `US-000` with a deterministic documentation verification command.
- Accepted decisions for product baseline, workflow ownership, local-first
  architecture, and evidence-backed generation.
- A completed trace after validation.

## Error Handling

- Seed documents are preserved when a living contract omits detail.
- Unresolved architecture choices remain explicitly unresolved rather than
  being guessed.
- No story is marked implemented without evidence.
- Naming validation rejects `Jobless Jacket` and stale `Career Vault` product
  titles in tracked Markdown.

## Alternatives Considered

1. One living document per original phase. Rejected because it creates too
   many speculative files before work is selected.
2. Keep `SPEC.md` as the living plan. Rejected because it conflicts with the
   Harness post-spec lifecycle.
3. Use a compact set of domain contracts plus candidate epics. Accepted because
   it preserves product truth without manufacturing implementation detail.
