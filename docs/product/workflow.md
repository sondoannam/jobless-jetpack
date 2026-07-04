# Product Workflow

## Primary Flow

```text
Login
  -> Dashboard
  -> Import JD
  -> Analyze JD
  -> Review analysis
  -> Generate tailoring plan
  -> Review or annotate plan
  -> Generate resume package
  -> Review and edit Markdown
  -> Render PDF
  -> Download and mark applied
```

Generation is staged intentionally. The system must not generate a final resume
directly from raw JD text.

## Stage 1: JD Intake

Supported v1 sources:

- Pasted text.
- Text-based PDF.
- DOCX.

The original file is retained as an artifact when one is uploaded. A PDF with
no extractable text produces a clear no-OCR warning and does not silently enter
analysis with empty content.

## Stage 2: JD Analysis

The analysis identifies:

- Role category, secondary categories, and estimated seniority.
- Must-have and nice-to-have requirements.
- Hidden hiring signals.
- Strong matches, partial matches, gaps, and unclear requirements.
- Keyword priorities and terms that must not be forced.
- Overall fit and realistic application recommendation.
- Recommended positioning and claims to avoid.

The current structured contract remains available in
`jobless-jacket-docs-v0.2/jd_analysis_contract.md`.

## Stage 3: Tailoring Plan

The plan combines the approved JD analysis with the active career profile,
truthfulness policy, and evidence mapping. It selects:

- Frontend, fullstack, or AI application strategy.
- Realistic target level.
- Section order and skill priority.
- Work and projects to emphasize, compress, or omit.
- Unsupported gaps and risky claims.

The user reviews the plan before resume generation and may attach manual notes.

## Stage 4: Resume Package

Generation creates structured resume data, Markdown, a review report, claims
trace, and unsupported-gap report. Unsupported or unreviewed risky claims are
excluded from employer-facing output.

Each attempt creates a `GenerationRun` with type, status, provider, model,
prompt version, duration, and a non-sensitive error summary.

## Stage 5: Manual Review

The generated Markdown is preserved. User edits produce a new revision or
version so that generated and manually approved content remain distinguishable.

The review screen should expose the resume, review report, claims trace, and
unsupported gaps together.

## Stage 6: PDF Export

The selected resume version is rendered with the single `standard_ats`
template. The system warns when output exceeds two pages and lets the user
return to editing.

## Stage 7: Application Tracking

The application may be marked applied, rejected, or archived. Dates, notes, and
the selected PDF version remain associated with the application.

## Status Model

```text
draft
  -> imported
  -> analyzed
  -> planned
  -> resume_generated
  -> pdf_exported
  -> applied
  -> rejected

Any inactive application may become archived and later be restored.
```

Status transitions represent completed product stages, not merely button
clicks. Failed generation does not advance the application status.

## Retry Rules

- A retry creates a new `GenerationRun`.
- Failed runs remain visible for diagnosis.
- Failed or partial outputs are never promoted as valid artifacts.
- Provider secrets and raw credentials are never logged.
- A successful retry may advance the associated product status.
