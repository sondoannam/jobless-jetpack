# Story Backlog

This backlog maps the accepted Jobless Jetpack product direction into candidate
epics. It is a delivery map, not an implementation claim.

Do not create every possible story packet up front. Create story packets when
the work is selected or when a product decision needs a durable place to land.

## Candidate Epics

| Epic | Description | Status |
| --- | --- | --- |
| E00 Product foundation | Seed intake, living contracts, workflow and architecture decisions | active |
| E01 Local application foundation | pnpm/Turborepo, local services, Prisma connection, API and web shells | active |
| E02 Authentication | Seed administrator, login, protected routes, rotation, logout | unsliced |
| E03 Career profile vault | YAML validation, normalized versions, active snapshot, history | unsliced |
| E04 JD workspace | Text/PDF/DOCX intake, extraction, dashboard, metadata, archive | unsliced |
| E05 JD analysis | Provider-backed structured analysis, review, retries, run logs | unsliced |
| E06 Tailoring plan | Strategy, evidence selection, review, notes, regeneration | unsliced |
| E07 Resume generation | Structured package, claims trace, gap and review reports | unsliced |
| E08 Resume review and PDF | Markdown versions, ATS renderer, page warning, download | unsliced |
| E09 Application tracking | Applied/rejected/archive lifecycle and notes | unsliced |
| E10 Provider and prompt operations | LLM adapters, prompt versions, failure handling, evaluation | unsliced |
| E11 Portfolio readiness | Sample-data demo, deployment guide, privacy-safe case study | deferred |

## Implemented Foundation Slice

**Monorepo foundation**

Implemented by `US-001`:

- Root pnpm workspace and Turborepo configuration.
- Pinned Node, pnpm, Turborepo, and Prettier versions.
- Shared root format, build, lint, typecheck, and test commands.
- Executable workspace-configuration contract tests.
- Dependency cooldown, frozen-lockfile, peer, and audit proof.

## Next Candidate Slice

**Local infrastructure**

Add:

- PostgreSQL, Redis, and MinIO through Docker Compose.
- Health checks and deterministic bucket initialization.
- Environment documentation without domain schema.
- Platform smoke proof.

Keep domain schema, authentication, queue processors, and product CRUD out of
the infrastructure slice.
