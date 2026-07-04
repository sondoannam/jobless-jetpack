# Truth and Evidence Contract

## Core Rule

Every employer-facing claim must be grounded in at least one approved source:

1. The active `career_profile.yml` snapshot.
2. An approved entry from the evidence mapping.
3. A user-confirmed correction or addition.
4. A verified repository, report, demonstration, certificate, or project
   artifact.

If support cannot be found, the claim must not appear in the resume.

## Requirement Classification

Every relevant JD requirement is classified as:

- `strong_match`: direct evidence exists.
- `partial_match`: related evidence exists but wording must remain moderate.
- `gap`: no meaningful evidence exists.
- `unclear`: the requirement needs more context.

Gaps belong in analysis and the unsupported-gap report. They must not be
converted into fabricated experience.

## Claim Risk

Generated bullets carry an internal risk:

- `safe`: directly and clearly supported.
- `careful`: true, but wording or scope can be overstated.
- `risky`: likely to imply more than the evidence supports.
- `unsupported`: no acceptable support.

Only `safe` and manually reviewed `careful` bullets may reach the final resume.
`risky` and `unsupported` bullets are excluded.

## Writing Rules

Resume bullets should:

- Begin with a clear action.
- Name useful project or business context.
- Include technology only when relevant.
- Prefer concrete ownership over vague adjectives.
- Avoid keyword stuffing.
- Use metrics only when the source retains and supports them.
- Keep team contribution and project maturity accurate.

The product must not invent dates, company names, project names, links,
metrics, scale, solo ownership, deployment status, or technical depth.

## Confidence Boundaries

Strong wording is appropriate for verified frontend delivery, React,
TypeScript, Next.js, Vite, state management, API integration, and stakeholder
collaboration.

Moderate project-experience wording is required for NestJS, backend
orchestration, Redis/BullMQ, PostgreSQL, AI workflow integration, RAG
components, ASR, and Python AI services unless stronger evidence is added.

The system must avoid unsupported claims about:

- Senior backend or distributed-system ownership.
- Model training or fine-tuning.
- Deep ML or retrieval research.
- Production MLOps or GPU optimization.
- Kubernetes or major cloud-platform operations.
- Enterprise-scale reliability without retained proof.

## AI-Assisted Development

AI coding agents may be described as part of Son's engineering workflow when
relevant. Preferred evidence concerns system decomposition, technical
decisions, review, integration, prompt design, and AI-assisted delivery.

The resume must not imply purely manual authorship or senior-level mastery when
the claim depends on capabilities beyond Son's verified hands-on confidence.

## Traceability

Each generated bullet must retain:

- Stable bullet identifier.
- Final text.
- Source entity references.
- Evidence identifiers.
- Risk level.
- Review notes where wording was softened or a metric was omitted.

Manual edits that add or materially alter a claim must be revalidated before
PDF export.

## Privacy

Career profiles, job descriptions, generation prompts, traces, and resume
artifacts contain personal information. A future demo must use isolated sample
data and must not expose Son's real records.
