# 0009 Harness-Only Project Workflow

Date: 2026-07-04

## Status

Accepted

## Context

This repository was initialized with a project-specific Harness framework that
defines intake, risk lanes, product contracts, story packets, decisions,
validation proof, durable records, and traces.

Khuym skills expect their own project structure and phase lifecycle. Using both
would create conflicting sources for plans, stories, phase state, and agent
instructions.

## Decision

Harness is the sole project workflow for Jobless Jetpack.

Agents must not use Khuym skills in this repository. Other implementation,
documentation, debugging, testing, and external-tool skills are allowed only
when their artifacts fit inside the Harness source hierarchy and do not create
a parallel project-management structure.

The stable rule is recorded in `AGENTS.md`.

## Alternatives Considered

1. Use Harness and Khuym together. Rejected because their overlapping phase and
   artifact structures would drift.
2. Replace Harness with Khuym. Rejected because the product owner selected the
   installed Harness framework.
3. Use Harness as the workflow and compatible skills as tactical helpers.
   Accepted because it preserves one source of project truth.

## Consequences

Positive:

- Agents have one intake, planning, proof, and trace lifecycle.
- Product and delivery state stay queryable through Harness.
- Tactical skills can still improve implementation quality.

Tradeoffs:

- Khuym-specific orchestration and memory artifacts are unavailable here.
- Compatible skills may need their default output path adapted to Harness.

## Follow-Up

- Reject future workflow additions that duplicate Harness unless the product
  owner explicitly supersedes this decision.
