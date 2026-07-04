# Agent Instructions

## Project

This repository builds **Jobless Jetpack**, a local-first, evidence-backed job
application cockpit for turning a job description into a truthful tailored
resume package and ATS-friendly PDF.

Before product work:

- Treat `jobless-jacket-docs-v0.2/` as seed input and historical context.
- Treat `docs/product/`, `docs/ARCHITECTURE.md`, selected story packets, and
  executable proof as living truth.
- Never claim application behavior exists until source and validation prove it.
- Preserve the truthfulness and evidence-tracing rules in
  `docs/product/truth-and-evidence.md`.

## Project Workflow

Use this repository's Harness lifecycle for intake, planning, stories,
decisions, validation, and traces.

Do **not** use Khuym skills in this repository. Khuym expects a project
structure and phase workflow that conflicts with the installed Harness
framework. Other skills may assist implementation only when they preserve
Harness as the source of workflow truth.

<!-- HARNESS:BEGIN -->
## Harness

This repo uses Harness. Before work, read:

- `README.md`
- `docs/HARNESS.md`
- `docs/FEATURE_INTAKE.md`
- `docs/ARCHITECTURE.md`
- `docs/CONTEXT_RULES.md`
- `docs/TOOL_REGISTRY.md`
- `scripts/bin/harness-cli query matrix` on macOS/Linux, or `.\scripts\bin\harness-cli.exe query matrix` on Windows

Use the Rust Harness CLI at `scripts/bin/harness-cli` on macOS/Linux or
`scripts/bin/harness-cli.exe` on Windows as the main operational tool. Before a
step that could use an external tool, run `scripts/bin/harness-cli query tools
--capability <name> --status present` to see what is equipped; an absent
capability is a clean skip.
<!-- HARNESS:END -->
