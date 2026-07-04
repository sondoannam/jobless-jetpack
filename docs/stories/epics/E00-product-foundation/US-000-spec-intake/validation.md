# US-000 Validation

## Proof Strategy

This story changes product and architecture documentation only. Proof therefore
checks completeness, naming consistency, required cross-links, durable Harness
records, and repository hygiene. It does not claim application behavior.

## Test Plan

| Layer | Cases |
| --- | --- |
| Document contract | Required living product files exist and are non-empty |
| Naming | Canonical product name is Jobless Jetpack |
| Harness integration | Intake, story, decisions, matrix, and trace are queryable |
| Architecture | Accepted baseline and unresolved decisions are separated |
| Repository | Markdown changes pass `git diff --check` |

## Fixtures

- `jobless-jacket-docs-v0.2/SPEC.md`
- `jobless-jacket-docs-v0.2/tailoring_policy.md`
- `jobless-jacket-docs-v0.2/jd_analysis_contract.md`
- `jobless-jacket-docs-v0.2/evidence_mapping.md`
- `jobless-jacket-docs-v0.2/resume_generation_contract.md`

## Commands

```bash
test -s docs/product/overview.md
test -s docs/product/workflow.md
test -s docs/product/truth-and-evidence.md
test -s docs/product/artifacts.md
test -s docs/product/roadmap.md
rg -n "Jobless Jacket|Career Vault" AGENTS.md README.md docs/product docs/ARCHITECTURE.md jobless-jacket-docs-v0.2
rg -n '^Version: `0\\.1`' jobless-jacket-docs-v0.2/SPEC.md
scripts/bin/harness-cli story verify US-000
scripts/bin/harness-cli query matrix
scripts/bin/harness-cli query decisions
scripts/bin/harness-cli audit
git diff --check
```

## Acceptance Evidence

The story is accepted when all required files exist, stale naming checks return
no matches, the deterministic story verification passes, four decisions are
registered, the Harness audit completes, and `git diff --check` is clean.
