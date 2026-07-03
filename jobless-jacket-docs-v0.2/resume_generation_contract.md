# resume_generation_contract.md

## Purpose

This document defines how the Resume Generation Agent should generate a job-specific CV from Son's career profile, JD analysis, tailoring policy, and evidence mapping.

This is not a visual resume template.

A resume template controls how the CV looks.

This contract controls:

- which positioning strategy to use
- which sections to include or remove
- how sections should be ordered
- how bullets should be written
- how claims must be traced to evidence
- how gaps and risky claims should be reported
- which output files must be produced
- how PDF generation should be handled for real job applications

The final goal is to generate a practical, ATS-friendly, truthful CV that Son can actually use to apply for jobs.

---

## Core Principle

The generated CV must represent Son accurately.

The Agent should optimize relevance, not exaggeration.

The current realistic job targets are:

1. Frontend Developer / Frontend Engineer
   - Target level: junior to middle
   - Strongest fit

2. Fullstack Developer
   - Target level: fresher to junior
   - Acceptable fit when the JD is TypeScript/React/NestJS-oriented

3. AI Engineer / AI Application Engineer
   - Target level: fresher to junior
   - Acceptable only when the JD focuses on AI application development, LLM workflows, RAG application, or AI product integration
   - Not suitable for deep ML research, model training, senior MLOps, or heavy infrastructure roles

The Agent must not reposition Son beyond this reality.

---

## Relationship to Other Documents

The Resume Generation Agent must use these documents:

- `career_profile.yml`
  - Source of truth about Son's profile, skills, work experience, projects, and evidence.

- `tailoring_policy.md`
  - Defines what the Agent is allowed or not allowed to claim.

- `jd_analysis_contract.md`
  - Defines structured JD understanding before resume generation.

- `evidence_mapping.md`
  - Maps JD requirements to Son's verified evidence.

This contract should not duplicate all rules from those documents. It defines how to turn their outputs into a final CV package.

---

## Input

The Resume Generation Agent receives:

```yml
input:
  career_profile: career_profile.yml
  jd_analysis: jd_analysis.generated.yml
  tailoring_policy: tailoring_policy.md
  evidence_mapping: evidence_mapping.md
  user_options:
    target_language: en | vi
    target_role_strategy: auto | frontend | fullstack | ai_engineer
    target_level: auto | fresher | junior | middle
    page_limit: auto | 1 | 2
    output_format:
      - pdf
      - md
      - yml
      - json
    include_review_package: true | false
```

Default user options:

```yml
user_options:
  target_language: en
  target_role_strategy: auto
  target_level: auto
  page_limit: 2
  output_format:
    - pdf
    - md
    - yml
    - json
  include_review_package: true
```

---

## Output Package

For real job applications, PDF is required.

However, PDF should not be the only output. The Agent should generate structured and reviewable intermediate files first, then render the final PDF.

Required outputs:

```txt
outputs/
  tailored_resume.generated.yml
  tailored_resume.generated.json
  tailored_resume.md
  tailored_resume.pdf
  review_report.md
  claims_trace.json
  unsupported_gaps.md
```

### Output Roles

#### `tailored_resume.generated.yml`

Human-readable structured resume data.

Used for review and editing.

#### `tailored_resume.generated.json`

Machine-readable normalized resume data.

Used by renderer, validator, future UI, and agents.

#### `tailored_resume.md`

Readable Markdown version of the CV.

Used for quick review and version diff.

#### `tailored_resume.pdf`

Final application-ready CV.

This is the primary file used to apply for jobs.

#### `review_report.md`

Explains why the Agent selected this positioning, section order, projects, skills, and bullets.

This file is not sent to employers.

#### `claims_trace.json`

Maps each generated claim or bullet to supporting evidence.

This file is not sent to employers.

#### `unsupported_gaps.md`

Lists JD requirements that are not supported by Son's current profile.

This file is not sent to employers.

---

## Visual / Rendering Standard

Son's default CV style is simple, professional, and ATS-friendly.

The renderer should follow this default:

```yml
rendering:
  template: standard_ats
  avatar: false
  columns: single
  color: none_or_minimal
  graphics: false
  icons: optional_minimal
  page_size: A4
  target_pages: 2
  max_pages: 2
```

The CV should avoid:

- avatar
- heavy colors
- decorative layouts
- multi-column designs that hurt ATS parsing
- charts or skill bars
- icons that replace readable text
- overly compressed spacing

The CV may use:

- bold section headings
- simple horizontal spacing
- clean bullet points
- plain links
- consistent typography

---

## Strategy Model

The Agent must choose one of three realistic strategies.

The strategy must come from JD analysis and user options.

### 1. `frontend`

Use this for:

- Frontend Developer
- Frontend Engineer
- React Developer
- Next.js Developer
- UI Engineer
- Web Developer with strong frontend focus

Target level:

```yml
target_level:
  allowed:
    - junior
    - middle
  default: junior_or_middle
```

Positioning:

> Frontend Developer with strong React/TypeScript experience and practical fullstack/AI product exposure.

Main emphasis:

- React.js
- TypeScript
- Next.js
- Vite.js
- frontend architecture
- enterprise UI delivery
- state management
- API integration
- client/stakeholder collaboration
- product-oriented implementation

Secondary emphasis:

- NestJS/project backend exposure
- AI product projects only if useful as differentiation

Do not over-emphasize:

- RAG internals
- AI model details
- backend infrastructure
- Python internals

Recommended section order:

```txt
Header
Summary
Technical Skills
Work Experience
Selected Projects
Education
```

Recommended projects:

- Hanjin KAL
- CORREN
- XHotel
- Optional: Kapter Meeting or Kapter Subtitle if the JD values AI/product experience

---

### 2. `fullstack`

Use this for:

- Fullstack Developer
- Fullstack TypeScript Developer
- React + Node.js Developer
- Next.js + NestJS Developer
- Software Engineer roles where React/TypeScript is still central

Target level:

```yml
target_level:
  allowed:
    - fresher
    - junior
  default: junior
```

Positioning:

> Fullstack Developer with strong frontend foundation and practical TypeScript/NestJS project experience.

Main emphasis:

- React.js
- TypeScript
- Node.js
- NestJS
- REST API
- Socket.IO/WebSocket
- PostgreSQL
- Redis/BullMQ when relevant
- end-to-end project architecture
- integration of frontend, backend, worker, and AI service components

Secondary emphasis:

- AI-assisted application workflows
- team leadership in Kapter Meeting
- graduation project architecture

Do not over-emphasize:

- senior backend ownership
- production-scale distributed systems
- deep database optimization without evidence
- DevOps/cloud ownership

Recommended section order:

```txt
Header
Summary
Technical Skills
Work Experience
Selected Fullstack / AI Projects
Education
```

Recommended projects:

- Kapter Meeting
- Kapter - Bilingual Subtitle Generating Application
- Hanjin KAL
- Enterprise RAG Connector if the JD values backend/AI/data workflow

---

### 3. `ai_engineer`

Use this for:

- AI Engineer
- Junior AI Engineer
- AI Application Engineer
- LLM Application Developer
- RAG Engineer Intern / Junior
- AI Platform Intern
- AI Product Engineer

Target level:

```yml
target_level:
  allowed:
    - fresher
    - junior
  default: fresher_or_junior
```

Positioning:

> Junior AI Application Engineer with fullstack foundation and practical experience in AI workflow integration, RAG data acquisition, and audio/meeting AI products.

Main emphasis:

- AI application development
- LLM workflow integration
- RAG pipeline components
- parsing and data acquisition
- document ingestion
- ASR integration
- meeting summarization
- action item extraction
- bilingual subtitle generation
- product-oriented AI systems

Secondary emphasis:

- React/TypeScript/NestJS foundation
- frontend/backend integration
- AI coding workflow and team leadership

Do not apply this strategy if the JD primarily requires:

- model training
- deep learning research
- fine-tuning ownership
- CUDA/GPU optimization
- senior MLOps
- Kubernetes/cloud platform operations
- 3-5+ years of AI engineering experience

Recommended section order:

```txt
Header
Summary
Technical Skills
AI Training & Internship
Selected AI / Fullstack Projects
Work Experience
Education
```

Recommended projects:

- Enterprise RAG Connector
- Kapter Meeting
- Kapter - Bilingual Subtitle Generating Application
- Hanjin KAL only as professional software delivery support

---

## Strategy Selection Rules

The Agent should select strategy as follows:

```yml
strategy_selection:
  frontend:
    use_when:
      - JD strongly emphasizes React, Next.js, TypeScript, UI, frontend performance, component systems, dashboards, or web application delivery
      - Backend/AI requirements are minor or optional

  fullstack:
    use_when:
      - JD requires React/TypeScript plus Node.js/NestJS/REST APIs/database
      - The role is junior or does not require deep backend production ownership
      - AI experience is optional or product-focused

  ai_engineer:
    use_when:
      - JD is about AI application development, LLM integration, RAG, document ingestion, meeting/audio AI, or AI product workflows
      - The role is fresher/junior/intern-friendly
      - The role does not require deep ML research or senior MLOps ownership
```

If more than one strategy fits, choose the one that maximizes truthful fit, not title ambition.

Example:

- A JD titled "AI Engineer" but requiring mostly React + LLM API integration may use `fullstack` or `ai_engineer`.
- A JD titled "Software Engineer" but requiring mostly React UI should use `frontend`.
- A JD titled "Fullstack Engineer" requiring 5+ years, Kubernetes, AWS, Kafka, and microservices should likely be marked as weak fit, not forced.

---

## Page Length Rules

Default:

```yml
target_pages: 2
max_pages: 2
```

Use 1 page only when:

- The JD is internship/fresher and asks for concise CV
- The employer explicitly requests 1 page
- The application platform has strict length constraints

Use 2 pages by default because Son has:

- 2.5 years of professional frontend experience
- AI in Action training
- VinSmart Future internship
- Kapter Meeting project
- Graduation project
- Multiple enterprise projects

Never generate more than 2 pages unless explicitly requested.

Compression rules:

- UPSWING MEDIA should usually be one line or omitted if space is tight.
- CORREN and XHotel can be compressed for AI-focused CVs.
- Enterprise RAG Connector can be compressed for frontend-focused CVs.
- Kapter Meeting can be compressed for pure frontend roles.
- Do not include all project details if they do not support the JD.

---

## Standard CV Sections

The Agent may use these sections.

### Required Sections

```txt
Header
Summary
Technical Skills
Work Experience
Education
```

### Optional Sections

```txt
AI Training & Internship
Selected Projects
Selected Fullstack / AI Projects
Selected AI Projects
Personal Projects
Certifications
Links
```

### Avoided Sections

Avoid these unless explicitly requested:

```txt
Objective
Hobbies
References
Avatar
Skill bars
Self-rated percentages
Long personal story
```

---

## Header Rules

Header should include:

```yml
header:
  name: Doan Nam Son
  target_title: strategy_specific_title
  location: Hanoi, Vietnam
  phone: "+84374553099"
  email: sondoannam202@gmail.com
  github: "https://github.com/sondoannam"
  linkedin: optional_if_available
  portfolio: optional_if_available
```

Target title examples:

```yml
frontend:
  - Frontend Engineer
  - Frontend Developer

fullstack:
  - Fullstack Developer
  - Fullstack Software Engineer

ai_engineer:
  - Junior AI Application Engineer
  - AI Application Developer
  - RAG / AI Platform Intern
```

Do not use a title that overstates seniority.

---

## Summary Rules

The summary must be tailored to the selected strategy.

Length:

```yml
summary:
  min_lines: 2
  max_lines: 5
```

Tone:

- professional
- specific
- truthful
- not inflated

### Frontend Summary Direction

Should emphasize:

- 2.5 years of frontend experience
- React/TypeScript
- enterprise web applications
- frontend architecture/state management
- API integration
- AI/fullstack exposure only as secondary differentiation

Avoid making AI/RAG the main story.

### Fullstack Summary Direction

Should emphasize:

- strong frontend foundation
- TypeScript ecosystem
- practical NestJS/backend project experience
- fullstack AI-assisted product workflows
- junior-level fullstack positioning

Avoid sounding like a senior backend engineer.

### AI Engineer Summary Direction

Should emphasize:

- junior/fresher AI application direction
- fullstack foundation
- AI workflow integration
- RAG data acquisition/parsing
- ASR/LLM application projects
- practical product implementation, not model research

Avoid claiming deep ML expertise.

---

## Technical Skills Rules

Skills must be reordered for each JD.

The Agent must not simply dump all skills.

### Frontend Strategy

Recommended grouping:

```txt
Languages: TypeScript, JavaScript
Frontend: React.js, Next.js, Vite.js, Tailwind CSS
State & Data: TanStack Query, Zustand, Redux Toolkit, Jotai
UI: shadcn/ui, Ant Design, Chakra UI, MUI
Backend Exposure: Node.js, NestJS, REST API
Tools: Git, Docker, Figma
```

### Fullstack Strategy

Recommended grouping:

```txt
Languages: TypeScript, JavaScript, Python basic
Frontend: React.js, Next.js, Vite.js, Tailwind CSS
Backend: Node.js, NestJS, Express.js, REST API, Socket.IO
Database: PostgreSQL, MongoDB, Prisma ORM, Redis
Tools: Git, Docker, AI Coding Assistants
AI/Product Exposure: Whisper, OpenAI APIs, Qwen, RAG workflow
```

### AI Engineer Strategy

Recommended grouping:

```txt
Languages: TypeScript, JavaScript, Python
AI Application: LLM workflow integration, Whisper, OpenAI APIs, Qwen, ASR, summarization
RAG/Data: Document parsing, data acquisition, PyMuPDF, python-docx, LangChain, Chroma
Fullstack: React.js, Vite.js, NestJS, Socket.IO
Tools: Git, Docker, AI Coding Assistants
```

Rules:

- Keep frontend skills strong and visible in all strategies.
- Mark Python carefully if needed; do not present it as strongest language unless later confirmed.
- Do not include technologies just because the JD mentions them if Son has no evidence.

---

## Work Experience Rules

Work experience should prioritize professional employment first unless the AI strategy requires training/internship to be highlighted.

### AgileTech Vietnam

Use strongly for frontend and professional software delivery.

Allowed emphasis:

- enterprise frontend development
- React/TypeScript
- onsite collaboration
- remote international collaboration
- business workflows
- API integration
- state management

Avoid:

- invented metrics
- overclaiming full system architecture
- saying "senior" or "lead"

### VinGroup AI in Action / VinSmart Future

Use as:

- training + enterprise internship
- AI project experience
- RAG/parsing/data acquisition experience
- team/project leadership in Kapter Meeting

Do not overstate as long-term employment.

Preferred label options:

```txt
VINGROUP AI IN ACTION PROGRAM | AI Product Trainee / Team Lead
VINSMART FUTURE | Enterprise RAG Connector Intern
```

or grouped as:

```txt
VINGROUP AI IN ACTION PROGRAM | AI-Driven Product Engineer
```

Use grouping depending on CV space and JD relevance.

### UPSWING MEDIA

Use lightly.

Usually one line:

```txt
UPSWING MEDIA | Web Developer
June 2023 - September 2023 | Hanoi
Early professional web development role at a startup.
```

Omit if space is tight and the JD does not need early-career continuity.

---

## Project Section Rules

Projects should be selected based on JD relevance.

Do not include every project by default.

### Kapter Meeting

Best for:

- AI Engineer
- Fullstack Developer
- LLM application
- meeting assistant
- realtime audio
- browser extension
- team leadership

Allowed highlights:

- Led 3-member team
- Built Vite frontend, NestJS backend, Python AI worker, and browser extension
- Used Socket.IO for realtime communication
- Integrated Whisper/OpenAI/Qwen workflows
- Stable for English meetings
- Contributed around 70% of project code
- Designed AI coding harness/agent workflow for team delivery

Avoid:

- claiming mature multilingual support
- overstating production/commercial scale

### Kapter - Bilingual Subtitle Generating Application

Best for:

- AI Engineer
- Fullstack Developer
- AI media product
- graduation project
- ASR/translation workflows

Allowed highlights:

- Official graduation project
- Solo developer
- Integrated ASR, translation, backend processing, object storage, and mobile consumption
- Reported mean WER around 6.71% across reference cases
- Identified time-to-first-translation latency as future optimization target

Avoid:

- model training claims
- production-scale claims

### Enterprise RAG Connector

Best for:

- AI Engineer
- RAG intern/junior
- document processing
- data acquisition
- parsing
- AI platform

Allowed highlights:

- Parsing and data acquisition role
- Multi-format ingestion: PDF, DOCX, CSV, Markdown, text
- Google Drive public file/folder acquisition
- Metadata manifests, parser warnings, failure records
- Refactor toward monorepo with Vite/NestJS/Python AI services
- Current results promising for simpler layouts; complex Vietnamese table-heavy layouts still under improvement

Avoid:

- claiming full RAG ownership if teammate owned chunking/retrieval/chatbot
- claiming complete OCR support if only planned
- claiming perfect enterprise document parsing accuracy

---

## Bullet Generation Rules

Each bullet should have:

```yml
bullet:
  action: what Son did
  context: project/domain/system
  technology: relevant stack, only when useful
  outcome: result or purpose
  evidence_id: reference to career_profile/evidence_mapping
  risk_level: safe | careful | risky | unsupported
```

Final CV should only include:

- `safe`
- `careful` after review

Final CV must not include:

- `risky`
- `unsupported`

### Bullet Style

Good:

```txt
Led a 3-member team to build an English meeting assistant MVP with a Vite frontend, NestJS backend, Python AI worker, browser extension, and Socket.IO realtime communication.
```

Good:

```txt
Implemented document acquisition and parsing support for PDF, DOCX, CSV, Markdown, and text inputs in an enterprise RAG connector.
```

Good:

```txt
Built React/TypeScript modules for enterprise approval workflows and HR-lite operations, integrating REST APIs and managing client-side state with Zustand.
```

Bad:

```txt
Built a production-grade enterprise AI platform from scratch.
```

Bad:

```txt
Expert in backend, AI infrastructure, and MLOps.
```

Bad:

```txt
Improved retrieval accuracy by 50%.
```

unless the metric is later verified.

---

## Claims Trace Contract

Every generated bullet must have a trace entry.

Example:

```json
{
  "bullet_id": "work_hanjin_001",
  "text": "Built React/TypeScript modules for enterprise approval workflows and HR-lite operations, integrating REST APIs and managing client-side state with Zustand.",
  "source_entities": [
    "career_profile.work_experience.agiletech.projects.hanjin_kal_enterprise_management_system"
  ],
  "evidence_ids": [
    "frontend_enterprise_delivery",
    "frontend_core_strength"
  ],
  "risk_level": "safe",
  "notes": "No metric included because no retained performance number is available."
}
```

---

## Unsupported Gaps Contract

If the JD requires unsupported experience, the Agent should list it outside the CV.

Example:

```md
# Unsupported Gaps

## Kubernetes

The JD asks for Kubernetes production operation experience. Son's current profile does not contain verified Kubernetes experience. Do not include Kubernetes in the CV.

## Model fine-tuning

The JD asks for model fine-tuning. Son has experience integrating existing models and APIs, but no confirmed fine-tuning ownership.
```

---

## Review Report Contract

The review report should include:

```md
# Review Report

## Selected Strategy

frontend | fullstack | ai_engineer

## Target Level

junior | middle | fresher

## Why This Strategy

Short explanation.

## Section Plan

Included sections and ordering.

## Main Evidence Used

List of selected projects/experiences.

## Main Evidence Removed or Downplayed

List of omitted/compressed items and why.

## Risky Claims Removed

List of claims the Agent considered but removed.

## JD Gaps

List of unsupported JD requirements.

## Final Recommendation

Ready to apply / Needs manual review / Weak fit
```

---

## Markdown Resume Contract

The Markdown CV should be readable and close to final CV content.

Recommended structure:

```md
# Doan Nam Son - <Target Title>

Hanoi, Vietnam | phone | email | GitHub | LinkedIn

## Summary

...

## Technical Skills

...

## Work Experience

...

## Selected Projects

...

## Education

...
```

The Markdown file is for review, not necessarily the final visual format.

---

## PDF Rendering Contract

The PDF is the final apply-ready artifact.

PDF generation should:

- use `tailored_resume.generated.json` or `.yml` as input
- use a stable ATS-friendly template
- preserve readable text
- avoid image-only rendering
- avoid avatars or heavy visual layout
- keep within target page limit
- include selectable text
- preserve links if possible

The Agent should warn if content exceeds 2 pages.

PDF file name format:

```txt
Doan_Nam_Son_<TargetRole>_<CompanyName>.pdf
```

Examples:

```txt
Doan_Nam_Son_Frontend_Engineer_Viettel.pdf
Doan_Nam_Son_Fullstack_Developer_CompanyName.pdf
Doan_Nam_Son_Junior_AI_Engineer_CompanyName.pdf
```

---

## Final Validation Checklist

Before producing the final PDF, the Agent must check:

- Does the selected strategy match the JD?
- Is the target level realistic?
- Is the CV no more than 2 pages?
- Are all final bullets supported by evidence?
- Are unsupported JD requirements excluded from the CV?
- Are risky claims removed or softened?
- Are metrics only used when confirmed?
- Is frontend strength represented clearly?
- Are fullstack/AI claims phrased at fresher/junior level when appropriate?
- Is the final CV ATS-friendly and plain?
- Does the PDF contain selectable text?
- Does the review package explain major decisions?

---

## Default Decisions for Son

```yml
defaults:
  visual_style: plain_ats
  avatar: false
  target_pages: 2
  max_pages: 2
  final_apply_format: pdf
  internal_formats:
    - yml
    - json
    - md
  review_package: true
  primary_market_language: English
  supported_languages:
    - English
    - Vietnamese

  realistic_strategies:
    frontend:
      target_level:
        - junior
        - middle
      confidence: high

    fullstack:
      target_level:
        - fresher
        - junior
      confidence: medium

    ai_engineer:
      target_level:
        - fresher
        - junior
      confidence: medium
      allowed_scope:
        - AI application development
        - LLM workflow integration
        - RAG application/data acquisition
        - ASR/audio AI product workflow
      disallowed_scope:
        - senior ML engineer
        - model training researcher
        - production MLOps engineer
        - deep infrastructure/platform engineer
```

---

## Summary

This contract should help the Resume Generation Agent generate CVs that are:

- job-specific
- truthful
- plain and ATS-friendly
- PDF-ready
- evidence-traced
- realistic about Son's current level
- flexible enough for Frontend, Fullstack, and Junior AI Engineer applications

The best CV is not the one that matches every keyword.

The best CV is the one that makes Son look like the strongest honest version of himself for that specific JD.
