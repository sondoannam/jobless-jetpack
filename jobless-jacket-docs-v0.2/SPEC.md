# Jobless Jetpack — SPEC.md

Version: `0.1`  
Status: Draft for architecture/design discussion  
Owner: Son  
Product type: Local-first AI productivity tool for job application workflow  
Primary user: Son first, demo/multi-user readiness later

---

## 1. Product Summary

**Jobless Jetpack** is a local-first AI-assisted CV tailoring system designed to help Son apply to jobs faster and more accurately.

The product ingests a Job Description (JD), analyzes the role requirements, maps those requirements against Son's `career_profile.yml`, generates a tailoring plan, produces a JD-specific CV package, allows manual Markdown review/editing, and renders an ATS-friendly PDF for job applications.

The product is built first for personal productivity, but with clean boundaries so it can later become a portfolio/demo project.

---

## 2. Product Philosophy

### 2.1 Core idea

> Help Son become the strongest honest version of himself for each JD.

The product should not fabricate experience. It should help surface the right evidence from Son's profile and transform it into a focused CV.

### 2.2 Local-first principle

The first version prioritizes fast personal usage over public deployment.

The system should run well on Son's local PC/MacBook using local services:

- PostgreSQL
- Redis
- MinIO
- NestJS API
- TanStack Start frontend
- BullMQ worker entrypoint
- Playwright PDF renderer

### 2.3 Deployment-ready principle

Even though v1 is local-first, the codebase must be designed with future deployment in mind:

- multi-user-ready database model
- JWT auth flow
- clean monorepo package boundaries
- file/object storage abstraction
- provider abstraction for LLMs
- API/worker separable at process level
- no hardcoded single-user assumptions in core domain logic

---

## 3. Goals

### 3.1 Primary goals

1. Reduce time spent manually tailoring CVs for each JD.
2. Keep tailored CVs truthful and evidence-backed.
3. Support frontend, fullstack, and junior AI Engineer application strategies.
4. Generate application-ready PDF CVs.
5. Store JD history, generated CV versions, and application status.
6. Provide review artifacts so Son can inspect why the Agent made certain choices.
7. Build a portfolio-worthy project without slowing down the real job search workflow.

### 3.2 Secondary goals

1. Provide a clean demo path after Son finds a job or decides to polish the project.
2. Support future multi-user mode.
3. Support future BYOK LLM credentials.
4. Support future public deployment.
5. Support future CV template variations.

---

## 4. Non-goals

The following are explicitly out of scope for v1:

1. Auto-apply to job boards.
2. JD URL crawling/scraping.
3. OCR for scanned PDFs.
4. Complex document parsing like enterprise RAG ingestion.
5. CV import/parser from existing PDF CV.
6. Multi-template resume marketplace.
7. Browser extension.
8. Public signup.
9. Payment/subscription.
10. Fine-tuning or training AI models.
11. Full cloud-native microservice architecture.
12. Multi-language UI.
13. Production-grade multi-user SaaS operations.

---

## 5. Target Application Strategies

Jobless Jetpack supports three realistic application strategies.

### 5.1 Frontend Strategy

Target roles:

- Frontend Developer
- Frontend Engineer
- React Developer
- Next.js Developer
- Web Developer with strong frontend focus

Target level:

- Junior
- Middle

Confidence:

- High

Primary emphasis:

- React.js
- TypeScript
- Next.js
- Vite.js
- frontend architecture
- enterprise UI delivery
- state management
- API integration
- onsite/client collaboration
- product-oriented frontend delivery

### 5.2 Fullstack Strategy

Target roles:

- Fullstack Developer
- Fullstack TypeScript Developer
- React + Node.js Developer
- Next.js + NestJS Developer

Target level:

- Fresher
- Junior

Confidence:

- Medium

Primary emphasis:

- strong frontend foundation
- TypeScript ecosystem
- NestJS project experience
- REST API integration
- Socket.IO/WebSocket
- PostgreSQL
- Redis/BullMQ
- end-to-end AI/product workflow architecture

Avoid overclaiming:

- senior backend ownership
- production-scale distributed systems
- advanced DevOps/cloud ownership

### 5.3 AI Engineer Strategy

Target roles:

- Junior AI Engineer
- AI Application Engineer
- LLM Application Developer
- RAG Engineer Intern/Junior
- AI Product Engineer

Target level:

- Fresher
- Junior

Confidence:

- Medium

Primary emphasis:

- AI application development
- LLM workflow integration
- RAG data acquisition/parsing
- ASR/audio AI workflows
- meeting summarization
- action item extraction
- bilingual subtitle generation
- fullstack foundation

Avoid roles requiring:

- deep ML research
- model fine-tuning ownership
- CUDA/GPU optimization
- senior MLOps
- Kubernetes/cloud platform operations
- 3-5+ years of AI engineering experience

---

## 6. Primary User Personas

### 6.1 Son — Personal power user

Son is the primary user. He wants to tailor CVs quickly while applying to multiple jobs.

Needs:

- import JD quickly
- generate tailored CV package
- manually edit the Markdown before PDF export
- track status of applications
- preserve truthful profile evidence
- avoid wasting time on cloud/deployment complexity during the job search

### 6.2 Future demo visitor

A recruiter, interviewer, or portfolio reviewer may later access a demo version.

Needs:

- understand the project quickly
- test with sample profile/JD data
- see AI workflow clearly
- not access Son's private data
- see polished UI and project architecture

This persona is not the v1 priority but informs architecture decisions.

---

## 7. System Overview

### 7.1 High-level workflow

```txt
Login
-> Dashboard
-> Import JD
-> Analyze JD
-> Review JD Analysis
-> Generate Tailoring Plan
-> Review/Edit Plan
-> Generate Resume Package
-> Edit Markdown
-> Render PDF
-> Mark Application Status
```

### 7.2 Main domain objects

```txt
User
CareerProfile
CareerProfileVersion
JobApplication
JobDescription
JDAnalysis
TailoringPlan
ResumeVersion
GeneratedArtifact
GenerationRun
RefreshToken
PromptVersion
```

---

## 8. Technical Baseline

### 8.1 Monorepo

Use:

```txt
pnpm workspace + Turborepo
```

Proposed structure:

```txt
apps/
  web/
  api/

packages/
  db/
  contracts/
  agent/
  resume/
  render/
  llm/
  storage/
  config/

infra/
  docker/
  scripts/
  env/

docs/
  product/
  architecture/
  engineering/
  career-vault/
```

### 8.2 Frontend

Use:

```txt
TanStack Start
TypeScript
Tailwind CSS
```

Responsibilities:

- dashboard UI
- auth screens
- JD import/edit screens
- generation workflow screens
- review/edit Markdown
- PDF preview/download
- application status tracking

### 8.3 Backend

Use:

```txt
NestJS
REST API
JWT access token + refresh token
Prisma
BullMQ
```

Responsibilities:

- auth
- user/profile/JD/resume CRUD
- generation run orchestration
- queue producers
- artifact metadata
- MinIO storage integration
- LLM provider calls through package boundary

### 8.4 Worker

Use the same NestJS codebase with separate entrypoint:

```txt
apps/api/src/main.ts      # HTTP API
apps/api/src/worker.ts    # BullMQ processors
```

v1 should not create a separate `apps/worker` unless required later.

Worker responsibilities:

- JD analysis
- tailoring plan generation
- resume generation
- claims tracing
- Markdown artifact generation
- HTML/PDF rendering
- artifact packaging
- retry handling

### 8.5 Database

Use:

```txt
PostgreSQL
Prisma ORM
```

### 8.6 Queue

Use:

```txt
Redis
BullMQ
```

### 8.7 Storage

Use:

```txt
MinIO
```

Store generated artifacts:

- uploaded JD files
- profile snapshots
- generated YAML
- generated JSON
- generated Markdown
- generated PDFs
- review reports
- claims trace JSON
- unsupported gaps Markdown
- optional zipped packages

### 8.8 PDF rendering

Use:

```txt
HTML/CSS -> Playwright -> PDF
```

Requirements:

- selectable text
- ATS-friendly
- A4
- no avatar
- plain layout
- max 2 pages
- stable single template for v1

### 8.9 LLM providers

v1:

- provider abstraction
- app-level API keys through `.env`
- development keys: OpenAI/Gemini personal keys
- no BYOK implementation in v1

Future:

- Gemini default
- OpenRouter fallback
- BYOK user credential storage
- provider usage dashboard

---

## 9. Authentication Specification

### 9.1 Auth model

Use full JWT flow:

```txt
access_token + refresh_token
```

### 9.2 Access token

Default:

```txt
expiresIn: 15 minutes
```

### 9.3 Refresh token

Default:

```txt
expiresIn: 7 or 30 days
```

Rules:

- stored hashed in DB
- rotated on refresh
- revoked on logout
- associated with user agent/IP metadata when available

### 9.4 Seed admin

v1 must provide seeded admin user:

```txt
ADMIN_EMAIL
ADMIN_PASSWORD
```

Seed command should create admin if not exists.

### 9.5 Signup

v1 does not support public signup.

---

## 10. Profile Specification

### 10.1 Source of truth

`career_profile.yml` is the human-editable source of truth.

### 10.2 Database snapshot

The system imports/validates/normalizes the YAML profile into DB snapshots.

Flow:

```txt
career_profile.yml
-> validate
-> normalize
-> create CareerProfileVersion
-> use latest active snapshot for generation
```

### 10.3 UI scope

v1 does not include full profile form editor.

v1 may include:

- view current active profile snapshot
- import/sync YAML profile
- show profile version history
- show validation errors

---

## 11. JD Management Specification

### 11.1 Supported JD input types

v1 supports:

1. Paste raw JD text
2. Upload JD PDF
3. Upload JD DOCX
4. Store/manage multiple JDs in dashboard

v1 does not support:

- JD URL crawling
- OCR scanned PDF
- image JD parsing

### 11.2 JD dashboard

Each JD/application should have:

```txt
company
roleTitle
sourceType
status
createdAt
updatedAt
latestResumeVersion
applicationStatus
```

Statuses:

```txt
draft
imported
analyzed
planned
resume_generated
pdf_exported
applied
rejected
archived
```

### 11.3 JD parsing rules

Raw text:

- accepted directly

PDF:

- text-based PDF extraction only
- if no extractable text, show unsupported/no-OCR warning

DOCX:

- basic text extraction

---

## 12. Agent Workflow Specification

### 12.1 Workflow stages

The system should use a staged workflow:

```txt
Stage 1: JD Analysis
Stage 2: Tailoring Plan
Stage 3: Resume Package Generation
Stage 4: Markdown Review/Edit
Stage 5: PDF Rendering
Stage 6: Status Tracking
```

### 12.2 Stage 1 — JD Analysis

Input:

- JD text
- optional company/role metadata

Output:

- structured JD analysis
- role classification
- seniority estimation
- must-have requirements
- nice-to-have requirements
- hidden signals
- keyword strategy
- fit assessment
- recommended positioning
- claims to avoid

### 12.3 Stage 2 — Tailoring Plan

Input:

- JD analysis
- active career profile snapshot
- tailoring policy
- evidence mapping

Output:

- selected strategy
- target level
- section plan
- skill prioritization
- selected projects
- downplayed/removed items
- major gaps
- risky claims to avoid

### 12.4 Stage 3 — Resume Package Generation

Input:

- approved tailoring plan
- active profile snapshot
- JD analysis
- evidence mapping
- resume generation contract

Output:

```txt
tailored_resume.generated.yml
tailored_resume.generated.json
tailored_resume.md
review_report.md
claims_trace.json
unsupported_gaps.md
```

### 12.5 Stage 4 — Markdown Review/Edit

User can edit generated Markdown before PDF rendering.

The edited Markdown should be stored as a new resume version or as an edited revision of the generated version.

### 12.6 Stage 5 — PDF Rendering

Input:

- approved/edited Markdown or structured JSON
- `standard_ats` template

Output:

```txt
tailored_resume.pdf
```

### 12.7 Stage 6 — Status Tracking

User can update application status:

```txt
applied
rejected
archived
```

---

## 13. Output Package Specification

Each resume generation run should produce:

```txt
tailored_resume.generated.yml
tailored_resume.generated.json
tailored_resume.md
tailored_resume.pdf
review_report.md
claims_trace.json
unsupported_gaps.md
```

PDF is the final application artifact.

YAML/JSON/Markdown are internal/review/agent artifacts.

---

## 14. User Stories and Acceptance Criteria

The roadmap is split into phases. Each phase should produce a usable increment.

---

# Phase 0 — Project Foundation

## Goal

Create the monorepo, local infrastructure, core app skeleton, and development workflow.

## User Stories

### Story 0.1 — Initialize monorepo

As a developer, I want a pnpm + Turborepo monorepo so that web, api, and shared packages can evolve cleanly.

Acceptance Criteria:

- Repository has `pnpm-workspace.yaml`.
- Repository has `turbo.json`.
- `apps/web` exists.
- `apps/api` exists.
- `packages/*` structure exists.
- Root scripts can run lint/build/dev tasks.
- README includes local setup instructions.

### Story 0.2 — Local infrastructure

As a developer, I want local infrastructure in `infra/` so that the product can run without cloud services.

Acceptance Criteria:

- `infra/docker/docker-compose.local.yml` exists.
- Docker compose starts PostgreSQL, Redis, and MinIO.
- `.env.example` documents required local variables.
- MinIO bucket creation script exists.
- Local infra can be started with one documented command.

### Story 0.3 — Prisma database setup

As a developer, I want Prisma configured so that the app has type-safe DB access.

Acceptance Criteria:

- Prisma schema exists in `packages/db` or agreed location.
- Prisma client can be generated.
- Initial migration can be applied.
- Prisma seed command exists.
- Seed command creates admin user if not exists.

### Story 0.4 — NestJS API skeleton

As a developer, I want a NestJS API app so that backend services can expose REST endpoints.

Acceptance Criteria:

- `apps/api` starts successfully.
- Health endpoint returns `ok`.
- API reads env config.
- API connects to PostgreSQL.
- API connects to Redis.
- API has module structure for auth, users, profiles, JD, resume, artifacts, queue.

### Story 0.5 — TanStack Start web skeleton

As a user, I want a working web app shell so that I can interact with the system.

Acceptance Criteria:

- `apps/web` starts successfully.
- App has basic layout.
- App has placeholder dashboard route.
- App can call API health endpoint.
- App has routing structure for login/dashboard/JDs/profile/settings.

---

# Phase 1 — Authentication and Admin User

## Goal

Implement full JWT authentication with seeded admin user.

## User Stories

### Story 1.1 — Login as admin

As Son, I want to log in with a seeded admin account so that only I can access the local app.

Acceptance Criteria:

- Seed admin user is created from env variables.
- Login endpoint accepts email/password.
- Invalid credentials return proper error.
- Valid credentials return access token and refresh token.
- Frontend login page stores auth state and redirects to dashboard.

### Story 1.2 — Access protected routes

As an authenticated user, I want protected API routes so that my data is not publicly accessible.

Acceptance Criteria:

- Protected endpoints require valid access token.
- Missing token returns 401.
- Expired token returns 401.
- Valid token allows access.
- Frontend redirects unauthenticated users to login.

### Story 1.3 — Refresh token rotation

As a user, I want refresh tokens to rotate so that sessions remain secure.

Acceptance Criteria:

- Refresh endpoint accepts valid refresh token.
- Refresh endpoint returns new access token and refresh token.
- Old refresh token becomes revoked/invalid.
- Refresh token is stored hashed in DB.
- Revoked refresh token cannot be reused.

### Story 1.4 — Logout

As a user, I want to log out so that my session is revoked.

Acceptance Criteria:

- Logout endpoint revokes current refresh token.
- Frontend clears auth state.
- Protected endpoints cannot be accessed after logout unless logged in again.

---

# Phase 2 — Career Profile Vault

## Goal

Import and manage `career_profile.yml` as the human-authored source of truth.

## User Stories

### Story 2.1 — Import career profile YAML

As Son, I want to import `career_profile.yml` so that the system can use my profile for generation.

Acceptance Criteria:

- User can upload or sync a YAML profile file.
- System parses YAML.
- System validates required fields.
- System stores normalized profile snapshot in DB.
- System stores original YAML artifact in MinIO.
- Validation errors are shown clearly.

### Story 2.2 — View active profile snapshot

As Son, I want to view my active profile snapshot so that I know what the Agent will use.

Acceptance Criteria:

- Profile page shows active profile version.
- Page displays owner, positioning, skills, work experience, projects, evidence bank.
- Page shows profile version timestamp.
- Page shows source artifact link.

### Story 2.3 — Profile version history

As Son, I want profile version history so that I can track changes over time.

Acceptance Criteria:

- Each import creates a new version.
- User can view previous versions.
- User can set a previous version as active.
- Active version is used by all new generation runs.

### Story 2.4 — Profile validation warnings

As Son, I want profile validation warnings so that I can improve the profile without blocking usage.

Acceptance Criteria:

- Missing optional fields are warnings.
- Missing required fields are errors.
- Warnings do not block import.
- Errors block activation.
- UI clearly separates errors and warnings.

---

# Phase 3 — JD Workspace

## Goal

Allow Son to import, store, view, and manage JDs.

## User Stories

### Story 3.1 — Create JD from raw text

As Son, I want to paste raw JD text so that I can quickly create a job application entry.

Acceptance Criteria:

- User can create JD from pasted text.
- User can enter company name and role title.
- System stores JD text in DB.
- System creates JobApplication record.
- Status becomes `imported`.

### Story 3.2 — Upload JD PDF

As Son, I want to upload a JD PDF so that I can analyze JDs sent as files.

Acceptance Criteria:

- User can upload PDF file.
- System stores original PDF in MinIO.
- System extracts text from text-based PDF.
- Extracted text is stored.
- If PDF has no extractable text, system shows no-OCR-supported warning.
- Status becomes `imported` when extraction succeeds.

### Story 3.3 — Upload JD DOCX

As Son, I want to upload a JD DOCX file so that I can analyze DOCX job descriptions.

Acceptance Criteria:

- User can upload DOCX file.
- System stores original DOCX in MinIO.
- System extracts text.
- Extracted text is stored.
- Status becomes `imported` when extraction succeeds.

### Story 3.4 — JD dashboard

As Son, I want a JD dashboard so that I can manage multiple job applications.

Acceptance Criteria:

- Dashboard lists all JobApplication records.
- Each row shows company, role title, status, latest resume version, updated date.
- User can filter by status.
- User can open a JD detail page.
- User can archive a JD.

### Story 3.5 — Edit JD metadata

As Son, I want to edit JD metadata so that I can correct company/title information.

Acceptance Criteria:

- User can edit company name.
- User can edit role title.
- User can edit notes.
- Changes are saved and reflected in dashboard.

---

# Phase 4 — JD Analysis Agent

## Goal

Generate structured JD analysis from raw JD text.

## User Stories

### Story 4.1 — Run JD analysis

As Son, I want to analyze a JD so that I understand fit, requirements, and recommended positioning.

Acceptance Criteria:

- User can trigger JD analysis.
- System enqueues analysis job.
- Worker processes job.
- LLM provider is called through provider gateway.
- Result follows `jd_analysis_contract.md`.
- Analysis is saved in DB.
- Analysis artifact is saved in MinIO.
- JobApplication status becomes `analyzed`.
- GenerationRun records provider/model/status/duration/error if any.

### Story 4.2 — View JD analysis

As Son, I want to view JD analysis so that I can review requirements before generating a CV.

Acceptance Criteria:

- UI displays role classification.
- UI displays seniority estimate.
- UI displays must-have requirements.
- UI displays nice-to-have requirements.
- UI displays hidden signals.
- UI displays strong matches, partial matches, gaps, and unclear items.
- UI displays recommendation: apply strongly/apply with tailoring/low priority/skip.

### Story 4.3 — Retry failed JD analysis

As Son, I want to retry failed analysis jobs so that transient LLM errors do not block me.

Acceptance Criteria:

- Failed run shows clear error.
- User can retry.
- Retry creates new GenerationRun.
- Previous failed run remains visible in logs.
- Successful retry updates JD status.

### Story 4.4 — DB-based run logs

As Son, I want generation run logs so that I can debug agent failures.

Acceptance Criteria:

- Each run records type, status, provider, model, prompt version, duration, error.
- UI shows latest runs for a JD.
- Failed runs expose non-sensitive error summary.
- API keys and secrets are never logged.

---

# Phase 5 — Tailoring Plan Agent

## Goal

Generate a reviewable tailoring plan before writing the CV.

## User Stories

### Story 5.1 — Generate tailoring plan

As Son, I want a tailoring plan so that I can approve the direction before generating a CV.

Acceptance Criteria:

- User can trigger tailoring plan after JD analysis.
- System uses active profile snapshot.
- System uses `tailoring_policy.md` and `evidence_mapping.md`.
- Plan includes selected strategy: frontend/fullstack/ai_engineer.
- Plan includes target level.
- Plan includes section order.
- Plan includes selected evidence/projects.
- Plan includes downplayed/removed items.
- Plan includes gaps and claims to avoid.
- Status becomes `planned`.

### Story 5.2 — Review tailoring plan

As Son, I want to review the plan so that I can prevent wrong positioning.

Acceptance Criteria:

- UI displays strategy and rationale.
- UI displays selected sections.
- UI displays selected projects/experiences.
- UI displays gaps.
- UI displays risky/avoided claims.
- User can approve plan.
- User can request regeneration.

### Story 5.3 — Edit tailoring plan notes

As Son, I want to add manual notes to the plan so that the final CV reflects my judgment.

Acceptance Criteria:

- User can add notes before resume generation.
- Notes are saved with the plan.
- Resume generation receives plan notes as input.
- Notes are visible in review report.

---

# Phase 6 — Resume Package Generation

## Goal

Generate a full resume package from an approved plan.

## User Stories

### Story 6.1 — Generate resume package

As Son, I want to generate a tailored resume package so that I can review and apply quickly.

Acceptance Criteria:

- Resume generation requires approved tailoring plan.
- Worker generates all required artifacts:
  - `tailored_resume.generated.yml`
  - `tailored_resume.generated.json`
  - `tailored_resume.md`
  - `review_report.md`
  - `claims_trace.json`
  - `unsupported_gaps.md`
- Artifacts are saved in MinIO.
- Metadata is saved in DB.
- ResumeVersion is created.
- Status becomes `resume_generated`.

### Story 6.2 — Claims trace

As Son, I want every bullet traced to evidence so that I can trust the generated CV.

Acceptance Criteria:

- `claims_trace.json` exists for each resume version.
- Each major bullet has source entity/evidence reference.
- Each bullet has risk level: safe/careful/risky/unsupported.
- Final Markdown excludes unsupported claims.
- Risky claims are removed or softened.

### Story 6.3 — Unsupported gaps report

As Son, I want unsupported JD gaps listed outside the CV so that I know what not to claim.

Acceptance Criteria:

- `unsupported_gaps.md` exists.
- Gaps are grouped by requirement/skill.
- Each gap explains why it is unsupported.
- Unsupported gaps are not inserted into final CV.

### Story 6.4 — Review report

As Son, I want a review report so that I understand why the Agent made certain choices.

Acceptance Criteria:

- `review_report.md` exists.
- Report includes selected strategy.
- Report includes target level.
- Report includes section plan.
- Report includes evidence used.
- Report includes evidence downplayed/removed.
- Report includes risky claims removed.
- Report includes final recommendation.

---

# Phase 7 — Markdown Review and Manual Edit

## Goal

Allow Son to manually edit the generated CV before PDF rendering.

## User Stories

### Story 7.1 — Preview Markdown CV

As Son, I want to preview the generated Markdown CV so that I can inspect it before rendering PDF.

Acceptance Criteria:

- UI displays Markdown content.
- UI renders Markdown preview.
- User can switch between edit and preview mode.
- User can view related review report/gaps/claims trace from same screen.

### Story 7.2 — Edit Markdown CV

As Son, I want to edit Markdown directly so that I can quickly fix wording.

Acceptance Criteria:

- User can edit Markdown.
- User can save edited Markdown.
- Save creates a new revision or updates current draft according to versioning decision.
- System preserves original generated version.
- Edited version can be used for PDF rendering.

### Story 7.3 — Version history for resume edits

As Son, I want resume version history so that I can revert if needed.

Acceptance Criteria:

- Each resume version has version number.
- User can view previous versions.
- User can duplicate a previous version.
- User can render PDF from selected version.

---

# Phase 8 — PDF Rendering

## Goal

Render the final application-ready PDF using the standard ATS template.

## User Stories

### Story 8.1 — Render PDF

As Son, I want to render a PDF from my edited CV so that I can apply to jobs.

Acceptance Criteria:

- User can trigger PDF render from selected Markdown/resume version.
- Worker renders HTML/CSS using `standard_ats` template.
- Playwright generates PDF.
- PDF is saved in MinIO.
- Artifact metadata is saved in DB.
- Status becomes `pdf_exported`.

### Story 8.2 — Download PDF

As Son, I want to download the PDF so that I can submit it to job portals.

Acceptance Criteria:

- User can download PDF.
- File name follows format:
  - `Doan_Nam_Son_<TargetRole>_<CompanyName>.pdf`
- PDF text is selectable.
- PDF links are preserved when possible.
- PDF is no more than 2 pages unless explicitly allowed.

### Story 8.3 — PDF render warning

As Son, I want warnings if the CV exceeds page limit so that I can shorten it.

Acceptance Criteria:

- System detects if rendered PDF exceeds 2 pages.
- UI shows warning.
- User can go back to Markdown editing.
- System does not silently produce a too-long CV without warning.

---

# Phase 9 — Application Tracking

## Goal

Track job application lifecycle after PDF export.

## User Stories

### Story 9.1 — Mark as applied

As Son, I want to mark a job as applied so that I can track my job search progress.

Acceptance Criteria:

- User can mark JobApplication as `applied`.
- Applied date is saved.
- Dashboard shows applied status.
- Latest PDF version is linked to applied record.

### Story 9.2 — Mark as rejected

As Son, I want to mark a job as rejected so that I can keep my dashboard accurate.

Acceptance Criteria:

- User can mark JobApplication as `rejected`.
- Rejected date is saved.
- User can add rejection notes.
- Dashboard can filter rejected jobs.

### Story 9.3 — Archive job

As Son, I want to archive jobs so that old or irrelevant entries do not clutter the dashboard.

Acceptance Criteria:

- User can archive a JobApplication.
- Archived jobs are hidden by default.
- User can view archived jobs via filter.
- User can unarchive.

### Story 9.4 — Application notes

As Son, I want to add notes per application so that I can remember context.

Acceptance Criteria:

- User can add/edit notes.
- Notes can include interview info, contact, follow-up, or manual observations.
- Notes are shown on JD detail page.

---

# Phase 10 — LLM Provider Gateway

## Goal

Support provider abstraction for reliable generation and future fallback.

## User Stories

### Story 10.1 — Configure app-level LLM provider

As a developer, I want app-level LLM provider config so that generation can use my local environment keys.

Acceptance Criteria:

- `.env.example` documents OpenAI/Gemini/OpenRouter variables.
- Provider gateway can call selected provider.
- Missing API key produces clear configuration error.
- Provider and model are recorded in GenerationRun.

### Story 10.2 — Prompt version tracking

As a developer, I want prompt versions recorded so that I can debug output quality over time.

Acceptance Criteria:

- Prompts are stored as files in repo.
- Each prompt has ID and version.
- GenerationRun stores prompt ID/version.
- Changing prompt version does not break old run history.

### Story 10.3 — Provider failure handling

As Son, I want failed LLM calls to be recoverable so that one timeout does not block my workflow.

Acceptance Criteria:

- LLM errors are caught and stored in GenerationRun.
- User sees retry option.
- Retry creates new run.
- Failed outputs are not treated as valid artifacts.

---

# Phase 11 — Demo/Portfolio Readiness

## Goal

Prepare the project to become a portfolio/demo app after v1 personal workflow works.

This phase is not required before Son uses the product personally.

## User Stories

### Story 11.1 — Demo mode

As a portfolio visitor, I want to try the app with sample data so that I can understand the workflow without accessing Son's private profile.

Acceptance Criteria:

- Demo account or demo mode exists.
- Demo uses sample career profile.
- Demo uses sample JD.
- Demo cannot access Son's real data.
- Demo can show generated artifacts or mocked generation if LLM keys are unavailable.

### Story 11.2 — Public deployment readiness

As Son, I want deployment documentation so that I can deploy the app when ready.

Acceptance Criteria:

- Deployment guide exists.
- Required env variables documented.
- Production storage/database options documented.
- Security notes documented.
- Auth signup/public demo decision documented.

### Story 11.3 — Portfolio case study

As Son, I want a case study page so that I can present the project in my portfolio.

Acceptance Criteria:

- Case study describes problem, architecture, agent workflow, local-first design, and results.
- Case study includes screenshots.
- Case study does not expose private CV/JD data.
- Case study explains why local-first was chosen.

---

## 15. Suggested Development Milestones

### Milestone A — Usable Local Shell

Includes:

- Phase 0
- Phase 1

Outcome:

- local app runs
- login works
- infra works

### Milestone B — Profile + JD Workspace

Includes:

- Phase 2
- Phase 3

Outcome:

- career profile imported
- JDs stored and managed

### Milestone C — Agent Analysis Loop

Includes:

- Phase 4
- Phase 5
- Phase 10 partial

Outcome:

- JD analysis works
- tailoring plan works
- run logs work

### Milestone D — Resume Generation Loop

Includes:

- Phase 6
- Phase 7

Outcome:

- resume package generated
- Markdown editable
- claims/gaps/review package available

### Milestone E — Apply-Ready PDF

Includes:

- Phase 8
- Phase 9

Outcome:

- PDF generated/downloadable
- applications tracked

### Milestone F — Portfolio Hardening

Includes:

- Phase 11

Outcome:

- demo/portfolio-ready version

---

## 16. MVP Definition

A practical MVP is achieved when Son can:

1. Log in.
2. Import active career profile YAML.
3. Paste a JD.
4. Run JD analysis.
5. Generate tailoring plan.
6. Generate resume Markdown.
7. Edit Markdown manually.
8. Render PDF.
9. Download PDF.
10. Mark job as applied.

MVP does not require:

- PDF/DOCX JD upload
- full dashboard polish
- demo mode
- BYOK
- multiple templates
- OCR

---

## 17. V1 Definition

V1 is achieved when the product supports:

1. All MVP features.
2. JD PDF/DOCX upload.
3. Multiple JD/application dashboard.
4. Full output package.
5. Claims trace.
6. Unsupported gaps.
7. Review report.
8. Resume version history.
9. PDF page limit warning.
10. Application status tracking.
11. DB-based generation logs.
12. File-based prompt versioning.
13. MinIO artifact storage.

---

## 18. Key Risks

### 18.1 Scope creep

Risk:

- The product can easily become a full career SaaS, resume builder, ATS tracker, or RAG system.

Mitigation:

- v1 stays local-first.
- No public signup.
- No auto-apply.
- No OCR.
- No CV parser.
- One template only.

### 18.2 LLM quality inconsistency

Risk:

- Free/cheap models may produce poor CV wording.

Mitigation:

- use provider abstraction
- prompt versioning
- manual Markdown edit before PDF
- review reports
- claims trace

### 18.3 Overclaiming

Risk:

- Agent may make Son sound more senior than reality.

Mitigation:

- tailoring policy
- evidence mapping
- claims trace
- risk levels
- manual review gates

### 18.4 PDF rendering complexity

Risk:

- PDF rendering can become time-consuming.

Mitigation:

- one ATS template
- Playwright local
- max 2 pages
- Markdown edit before rendering

### 18.5 Architecture overengineering

Risk:

- Building local infra, API, worker, storage, and agents may slow down real job search.

Mitigation:

- MVP path prioritizes paste JD -> Markdown -> PDF
- worker can initially run minimal queues
- defer demo/public features

---

## 19. Open Questions

These do not block v0.1 SPEC but should be resolved during architecture/design:

1. Access token storage strategy in frontend.
2. Refresh token cookie vs response-body handling.
3. Exact Prisma schema.
4. Exact artifact path convention in MinIO.
5. Whether PDF render uses Markdown as input or structured JSON as canonical input.
6. Exact strategy for keeping edited Markdown and generated JSON in sync.
7. Whether resume Markdown editor should support syntax highlighting.
8. Whether profile YAML is uploaded via UI or read from local path during dev.
9. Exact LLM provider/model defaults.
10. Prompt test/evaluation approach.

---

## 20. Default Decisions

```yml
project_name: Jobless Jetpack

architecture:
  mode: local-first
  monorepo: pnpm + Turborepo
  frontend: TanStack Start
  backend: NestJS
  api_style: REST
  worker: same NestJS app, separate entrypoint
  orm: Prisma
  database: PostgreSQL
  queue: Redis + BullMQ
  storage: MinIO
  pdf: HTML/CSS -> Playwright

auth:
  flow: JWT access token + refresh token
  seed_admin: true
  public_signup: false

profile:
  source_of_truth: career_profile.yml
  db_role: normalized snapshots/version history

jd_input:
  raw_text: true
  pdf: text-based only
  docx: basic extraction
  url_crawling: false
  ocr: false

resume:
  final_apply_format: PDF
  internal_formats:
    - YAML
    - JSON
    - Markdown
  editable_before_pdf: Markdown
  template_count_v1: 1
  template_name: standard_ats
  max_pages: 2

llm:
  provider_abstraction: true
  byok_v1: false
  prompt_management: file-based versioned_prompts

tracking:
  statuses:
    - draft
    - imported
    - analyzed
    - planned
    - resume_generated
    - pdf_exported
    - applied
    - rejected
    - archived
```

---

## 21. Final Product Statement

Jobless Jetpack is not just a resume generator.

It is a local-first job application cockpit that helps Son turn a raw JD into a truthful, evidence-backed, ATS-friendly PDF CV with reviewable reasoning and reusable application history.

The product should help Son apply faster today, while becoming a strong portfolio project tomorrow.
