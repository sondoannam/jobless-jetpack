# 0008 Jobless Jetpack Product Baseline

Date: 2026-07-04

## Status

Accepted

## Context

The repository was initialized from the generic Harness and then received the
v0.2 Jobless Jetpack seed documents. The generic README and empty product-doc
structure did not identify the actual product, while extending the large seed
specification indefinitely would conflict with the Harness source lifecycle.

There were also inconsistent names: the intended product is Jobless Jetpack,
while some earlier material used Career Vault or the repository's former
Jobless Jacket name.

## Decision

The canonical product name is **Jobless Jetpack**.

The v0.2 files under `jobless-jacket-docs-v0.2/` remain stable seed input and
historical context. Living product truth is maintained in `docs/product/`,
`docs/ARCHITECTURE.md`, selected story packets, durable Harness records, and
executable proof.

The product baseline is a local-first, evidence-backed job application cockpit
for JD analysis, tailoring plans, resume generation and review, ATS PDF export,
and application tracking.

## Alternatives Considered

1. Keep the generic Harness identity. Rejected because agents cannot reliably
   locate current product intent.
2. Keep the monolithic seed specification as the daily plan. Rejected because
   smaller contracts are easier to maintain and validate.
3. Rename the product to match the former repository directory. Rejected
   because the product owner confirmed Jobless Jetpack.

## Consequences

Positive:

- Product identity and source hierarchy are explicit.
- Seed input remains inspectable without becoming competing living truth.
- Future work can update focused contracts and decisions.

Tradeoffs:

- Some detailed seed requirements remain in historical input until their story
  is selected.
- The current workspace path may retain the former repository name.

## Follow-Up

- Select and intake the monorepo foundation story.
- Rename the seed-doc directory only if path consistency becomes worth the
  resulting reference churn.
