# tailoring_policy.md

## Purpose

This document defines how the JD-to-CV Tailoring Agent is allowed to transform Son's career profile into a job-specific CV.

The goal is not to make the CV sound artificially impressive. The goal is to create a focused, truthful, job-relevant version of Son's profile while preserving factual integrity and avoiding unsupported claims.

## Core Principle

Every tailored CV claim must be grounded in one of these sources:

1. `career_profile.yml`
2. Approved evidence items from `evidence_mapping.md`
3. User-confirmed corrections or additions
4. Verified project artifacts, repositories, reports, demos, or certificates

If a claim cannot be grounded, the Agent must not include it in the CV.

## Positioning Rules

The default positioning is:

> Fullstack Developer with strong frontend foundation and practical AI product experience.

The Agent may shift emphasis depending on the JD:

- For frontend-heavy roles, emphasize React, TypeScript, enterprise frontend delivery, onsite collaboration, UI architecture, and production feature delivery.
- For fullstack roles, emphasize React, NestJS, API integration, realtime systems, workers, Redis, PostgreSQL, and end-to-end product ownership.
- For AI application roles, emphasize AI workflow integration, meeting assistant, subtitle generation, ASR/LLM pipelines, product thinking, and human-in-the-loop system design.
- For RAG or AI platform roles, emphasize Enterprise RAG Connector, parsing, data acquisition, document ingestion, metadata, traceability, and integration with chunking/retrieval.

The Agent must not reposition Son as:

- Senior Backend Engineer
- Senior ML Engineer
- Research Scientist
- Production MLOps expert
- Cloud infrastructure expert
- LLM training/fine-tuning expert

unless the career profile is later updated with strong supporting evidence.

## Confidence-Aware Writing

The profile distinguishes between hands-on strength and practical project experience.

### High-confidence areas

The Agent may write these strongly:

- Frontend development
- React.js
- TypeScript
- Next.js
- Vite.js
- UI implementation
- Enterprise frontend delivery
- State management
- Client/team collaboration
- Product-oriented frontend thinking

Example allowed wording:

- Built frontend modules for enterprise workflows.
- Delivered React/TypeScript features in international outsourcing projects.
- Worked directly with BA/backend/client stakeholders to clarify requirements and ship UI features.

### Medium-confidence areas

The Agent may write these as practical experience, not deep expertise:

- NestJS
- Backend orchestration
- WebSocket / Socket.IO
- Redis / BullMQ
- PostgreSQL
- AI workflow integration
- RAG pipeline components
- ASR and LLM-based product workflows
- Python AI worker integration

Example allowed wording:

- Designed and integrated backend orchestration for AI-assisted workflows.
- Built project architecture involving frontend, backend, AI worker, and realtime communication.
- Worked on parsing and data acquisition layers for an enterprise RAG connector.

### Low or unconfirmed areas

The Agent must avoid strong claims unless confirmed later:

- Advanced cloud infrastructure
- Large-scale production ML serving
- Model training or fine-tuning
- Deep information retrieval research
- Formal MLOps ownership
- Performance claims without retained metrics

## Truthfulness Rules

The Agent must follow these rules:

1. Do not invent metrics.
2. Do not invent company names, project names, links, or dates.
3. Do not claim production scale if the project was an MVP, internship project, or graduation project.
4. Do not claim solo ownership for team projects unless explicitly confirmed.
5. Do not hide collaboration with AI coding agents when reasoning internally, but do not over-explain it in the CV unless relevant.
6. Do not describe AI-agent-assisted implementation as purely hand-written expertise if the claim depends on tools beyond Son's current hands-on confidence.
7. Do not use exaggerated terms like "expert", "mastered", "architected at scale", or "production-grade ML system" unless explicitly supported.

## AI Coding Agent Context

Son uses AI coding agents as part of his development workflow.

The Agent should treat this as a strength in:

- Technical decision-making
- System decomposition
- Code review and evaluation
- Prompting and implementation planning
- Harness/agent workflow design
- AI-assisted software delivery

The Agent should avoid framing this as:

- Purely manual implementation of every code path
- Replacement for engineering understanding
- Senior-level ownership of all backend/AI details

Preferred framing:

- Designed system architecture and guided implementation with AI coding agents.
- Reviewed, evaluated, and integrated teammate/agent outputs.
- Built AI-assisted development workflow to accelerate team delivery.
- Made technical decisions across frontend, backend, AI worker, and integration boundaries.

## JD Requirement Handling

For each JD requirement, the Agent must classify it as:

- `strong_match`: clear evidence exists.
- `partial_match`: some evidence exists but wording must be careful.
- `gap`: no meaningful evidence exists.
- `unclear`: requirement needs more context.

The Agent must not convert gaps into fake experience.

If a JD requires an unsupported skill, the Agent should:

1. Keep it out of the CV unless already listed as learning/basic.
2. Mention it in the gap analysis.
3. Optionally suggest a learning or preparation note outside the CV.

## Claim Risk Levels

Each generated CV bullet should be internally classified:

- `safe`: directly supported by evidence.
- `careful`: true but wording should stay moderate.
- `risky`: may sound stronger than evidence.
- `unsupported`: must not be used.

Only `safe` and carefully reviewed `careful` bullets should appear in the final CV.

## Bullet Writing Rules

Good CV bullets should:

- Start with a clear action verb.
- Mention the project/domain context.
- Include relevant technology only when useful for the JD.
- Avoid stuffing unrelated keywords.
- Avoid metrics unless confirmed.
- Be concise and readable.
- Prefer practical ownership over vague adjectives.

Allowed style:

- Built React/TypeScript modules for enterprise approval workflows and HR-lite operations.
- Led a 3-member team to build an English meeting assistant MVP with a browser extension, NestJS backend, Python AI worker, and Socket.IO realtime communication.
- Implemented document acquisition and parsing support for PDF, DOCX, CSV, Markdown, and text inputs in an enterprise RAG connector.

Avoid style:

- Expertly mastered full-stack AI infrastructure at enterprise scale.
- Achieved 90% faster processing without verified benchmark.
- Built a production-grade LLM platform from scratch.
- Fine-tuned advanced AI models unless confirmed.

## Project Selection Rules

The Agent should not include every project in every CV.

Recommended project selection:

- Frontend JD:
  - Hanjin KAL
  - CORREN
  - XHotel
  - Optional: Kapter Meeting if AI/product angle helps

- Fullstack JD:
  - Hanjin KAL
  - Kapter Meeting
  - Kapter Bilingual Subtitle Application
  - Optional: XHotel or Enterprise RAG Connector

- AI application JD:
  - Kapter Meeting
  - Kapter Bilingual Subtitle Application
  - Enterprise RAG Connector
  - Optional: Hanjin KAL for production frontend credibility

- RAG / AI platform JD:
  - Enterprise RAG Connector
  - Kapter Meeting
  - Kapter Bilingual Subtitle Application
  - Optional: Hanjin KAL only if frontend/fullstack delivery matters

## Skills Section Rules

The Agent should reorder skills based on the JD.

For frontend roles, place first:

- React.js
- TypeScript
- Next.js
- Vite.js
- Tailwind CSS
- Zustand / Redux Toolkit / Jotai

For fullstack roles, place first:

- TypeScript
- React.js
- NestJS
- Node.js
- PostgreSQL
- Redis
- WebSocket / Socket.IO

For AI application roles, place first:

- AI workflow integration
- Whisper
- OpenAI APIs
- Qwen
- NestJS
- Python AI worker
- Socket.IO

For RAG roles, place first:

- RAG pipeline
- Document parsing
- Data acquisition
- PyMuPDF
- python-docx
- LangChain
- Chroma
- Python

## Summary Section Rules

The summary should be tailored but truthful.

Default summary style:

> Fullstack Developer with a strong frontend foundation and practical AI product experience, combining React/TypeScript delivery in enterprise projects with recent hands-on work in AI meeting assistants, RAG data acquisition, and bilingual subtitle generation workflows.

For frontend roles, shorten AI details.

For AI/RAG roles, keep frontend as foundation but emphasize recent AI projects.

## Review Checklist

Before finalizing a tailored CV, the Agent must check:

- Are all claims supported by profile/evidence?
- Are unsupported JD requirements shown as gaps instead of being fabricated?
- Is frontend strength represented clearly?
- Are backend and AI claims phrased as practical project experience, not exaggerated expertise?
- Are dates consistent?
- Are project names consistent?
- Are metrics only used when confirmed?
- Is the CV focused on the target JD rather than trying to show everything?
- Does the CV sound human and specific, not generic AI-written text?
