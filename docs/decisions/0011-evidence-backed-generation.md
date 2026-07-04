# 0011 Evidence-Backed Resume Generation

Date: 2026-07-04

## Status

Accepted

## Context

The product uses LLMs to interpret job descriptions and draft resume content.
An unconstrained model could fabricate experience, inflate seniority, invent
metrics, or turn unsupported JD requirements into unsafe claims.

For a real job application, plausible wording is not sufficient proof.

## Decision

Evidence-backed generation is a non-negotiable product invariant.

Every employer-facing claim must trace to an approved profile, evidence entry,
user-confirmed fact, or verified artifact. JD requirements are classified as
strong matches, partial matches, gaps, or unclear. Generated claims are
classified as safe, careful, risky, or unsupported.

Only safe and manually reviewed careful claims may reach the final resume.
Risky and unsupported claims are excluded and reported outside the resume.
Every generated bullet retains source references and risk metadata.

Manual edits that materially change a claim must be revalidated before final
PDF export.

## Alternatives Considered

1. Trust the LLM prompt alone. Rejected because prompt compliance is not a
   deterministic integrity boundary.
2. Generate freely and rely only on final human proofreading. Rejected because
   unsupported content could be difficult to detect and trace.
3. Require structured traceability and human review gates. Accepted because it
   makes mistakes inspectable and prevents silent promotion.

## Consequences

Positive:

- Final claims are defensible.
- Unsupported requirements remain visible without contaminating the resume.
- Review reports explain why content was selected, softened, or removed.
- Generation quality can be evaluated against stable evidence.

Tradeoffs:

- Generation requires additional structured output and validation.
- Manual edits need an evidence-review path.
- Some keyword alignment is intentionally sacrificed for truthfulness.

## Follow-Up

- Define the executable evidence validator with the resume-domain story.
- Add deterministic fixtures for safe, careful, risky, and unsupported claims.
