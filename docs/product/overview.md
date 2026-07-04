# Product Overview

## Product

Jobless Jetpack is a local-first, AI-assisted job application cockpit for Son.
It converts a raw job description into a truthful, job-specific resume package,
supports manual review, renders an ATS-friendly PDF, and tracks application
history.

The product optimizes relevance without fabricating experience.

## Primary User

Son is the v1 user and administrator. He needs to:

- Import a job description quickly.
- Understand role fit, requirements, hidden signals, and gaps.
- Select a realistic positioning strategy.
- Review why evidence was selected or omitted.
- Edit the generated Markdown before export.
- Download an application-ready PDF.
- Track the application outcome.

A future demo visitor is a secondary persona. Demo behavior must use isolated
sample data and must not expose Son's private profile, job descriptions, or
generated artifacts.

## Goals

- Reduce the time required to tailor a resume for each job.
- Keep every employer-facing claim truthful and evidence-backed.
- Support reviewable reasoning rather than opaque one-shot generation.
- Produce a selectable-text, ATS-friendly PDF.
- Preserve job descriptions, resume versions, generation runs, and application
  status.
- Remain useful locally before portfolio or deployment polish.

## Supported Strategies

| Strategy | Realistic level | Confidence | Primary emphasis |
| --- | --- | --- | --- |
| Frontend | Junior to middle | High | React, TypeScript, enterprise UI delivery, state, API integration |
| Fullstack | Fresher to junior | Medium | Frontend foundation, NestJS, APIs, realtime and worker integration |
| AI application / RAG | Fresher to junior | Medium | LLM workflows, RAG ingestion, parsing, ASR, AI product integration |

The product must not position Son as a senior backend engineer, senior ML
engineer, research scientist, production MLOps owner, cloud infrastructure
expert, or model-training expert without new verified evidence.

## MVP

The MVP is complete when Son can:

1. Log in with the seeded local administrator.
2. Import and activate a validated career profile snapshot.
3. Paste a job description.
4. Run structured JD analysis.
5. review and approve a tailoring plan.
6. Generate an evidence-traced Markdown resume package.
7. Edit and save the Markdown.
8. Render and download an ATS-friendly PDF.
9. Mark the job as applied.

## V1

V1 extends the MVP with:

- Text-based PDF and DOCX JD import.
- Multiple-application dashboard.
- Full claims trace, gap report, and review report.
- Resume version history.
- Two-page PDF warning.
- Application status and notes.
- Database-backed generation logs.
- File-based prompt versioning.
- MinIO artifact storage.

## Non-Goals

V1 excludes:

- Auto-application to job boards.
- JD URL crawling or scraping.
- OCR for scanned job descriptions.
- Existing-CV parsing.
- Public signup, payments, or subscriptions.
- Multiple resume templates.
- Browser extensions.
- Model training or fine-tuning.
- Production multi-user SaaS operations.
- Full cloud-native microservices.
- Multi-language UI.

## Product Success

The product succeeds when it helps Son apply faster while keeping every final
claim defensible. Portfolio value is secondary to a reliable personal workflow.
