# evidence_mapping.md

## Purpose

This document maps common JD requirements to Son's verified evidence.

The goal is to help the Tailoring Agent select the right experience, projects, skills, and wording without hallucinating.

## Source Entities

The current evidence bank contains these major entities:

- `hanjin_kal_enterprise_management_system`
- `corren_seaport_logistics`
- `xhotel_booking_platform`
- `upswing_media`
- `kapter_meeting`
- `vinsmart_future_enterprise_rag_connector`
- `kapter_bilingual_subtitle_generating_application`

## Global Positioning

Default positioning:

> Fullstack Developer with strong frontend foundation and practical AI product experience.

Use this when a JD mixes frontend/fullstack requirements with AI product or internal platform work.

## Frontend Evidence

### React.js / TypeScript

Strong evidence:

- Hanjin KAL Enterprise Management System
- CORREN Seaport Logistics Management
- XHotel
- Kapter Meeting
- Kapter Bilingual Subtitle Generating Application

Allowed claims:

- Delivered React/TypeScript features in enterprise and product environments.
- Built frontend modules for internal workflows, logistics operations, and booking flows.
- Worked with component libraries and state management tools including Chakra UI, Redux Toolkit, Zustand, Jotai, Ant Design, and Tailwind CSS.

Avoid claims:

- Do not claim frontend performance metrics unless specific numbers are later provided.
- Do not claim design-system ownership unless later confirmed.

### Next.js

Strong evidence:

- XHotel

Allowed claims:

- Built booking interfaces and landing pages using Next.js 14.
- Applied SSR and SEO-oriented implementation patterns.

Avoid claims:

- Do not claim advanced Next.js infrastructure or large-scale production ownership unless later confirmed.

### Vite

Strong evidence:

- Kapter Meeting frontend
- Kapter Meeting extension
- Enterprise RAG Connector frontend

Allowed claims:

- Set up Vite/TypeScript frontend architecture for AI-assisted applications.
- Built project structure involving Vite frontend and browser extension modules.

### State Management

Strong evidence:

- Hanjin KAL: Zustand
- CORREN: Redux Toolkit
- XHotel: Jotai

Allowed claims:

- Managed complex frontend state in enterprise workflows using Zustand.
- Worked with Redux Toolkit and Jotai in production or project contexts.

## Backend / Fullstack Evidence

### NestJS / Node.js

Practical evidence:

- Kapter Meeting backend orchestration
- Kapter Bilingual Subtitle Generating Application
- Enterprise RAG Connector backend orchestration

Allowed claims:

- Designed and integrated NestJS backend services for AI-assisted product workflows.
- Built backend orchestration around realtime communication, workers, and AI service integration.
- Used NestJS as part of fullstack project architecture.

Careful wording:

- Use "working experience", "practical experience", or "project experience".
- Avoid "senior backend engineer" tone.

Avoid claims:

- Do not claim deep backend production ownership.
- Do not claim advanced distributed systems experience beyond project scope.

### WebSocket / Socket.IO / Realtime

Strong or practical evidence:

- Kapter Meeting
- Kapter Bilingual Subtitle Generating Application

Allowed claims:

- Used Socket.IO for realtime communication in a meeting assistant MVP.
- Designed realtime or near-realtime AI workflows for audio processing and subtitle delivery.

Careful wording:

- Kapter Meeting is stable for English meetings.
- Do not imply mature multilingual production support.

### Redis / BullMQ / Workers

Practical evidence:

- Kapter Bilingual Subtitle Generating Application
- Possible related architecture in AI workflows

Allowed claims:

- Designed worker-based processing flows for media/AI tasks.
- Used Redis/BullMQ in backend pipeline architecture.

Avoid claims:

- Do not claim large-scale queue infrastructure ownership.

## AI Product Evidence

### Meeting Summarization / Action Items

Strong evidence:

- Kapter Meeting

Allowed claims:

- Led a 3-member team to build an AI meeting assistant MVP.
- Built a Google Meet extension workflow for real-time meeting audio capture.
- Designed a system with Vite frontend, NestJS backend, Python AI worker, browser extension, and Socket.IO communication.
- Integrated Whisper, OpenAI, and Qwen-based AI workflows.
- Generated meeting summaries and post-meeting artifacts/action items for member assignment.
- Contributed approximately 70% of the project code and led technical decisions.

Careful wording:

- Stable for English meetings.
- Do not imply fully polished commercial product.

Avoid claims:

- Do not claim reliable multilingual meeting support unless later confirmed.
- Do not claim production deployment to external users unless later confirmed.

### ASR / Machine Translation / Subtitle Generation

Strong evidence:

- Kapter - Bilingual Subtitle Generating Application

Allowed claims:

- Built an official graduation project for bilingual subtitle generation from media or links.
- Integrated ASR, machine translation, subtitle alignment, backend processing, object storage, and mobile consumption flow.
- Evaluated output with WER metrics and reported mean WER around 6.71% across reference cases.
- Identified time-to-first-translation latency as a key limitation and optimization target.

Careful wording:

- This is a graduation project, not a commercial production system.
- Use "integrated models/APIs" rather than "developed ML models from scratch".

Avoid claims:

- Do not claim model training or fine-tuning.
- Do not claim simultaneous interpreting unless requirement is only "near-real-time" processing.

## RAG / AI Platform Evidence

### Document Parsing and Data Acquisition

Strong evidence:

- VinSmart Future Enterprise RAG Connector

Allowed claims:

- Worked on parsing and data acquisition for an enterprise RAG connector.
- Implemented acquisition and parsing support for local files and Google Drive public file/folder sources.
- Supported parsing for PDF, DOCX, CSV, Markdown, and text files.
- Used PyMuPDF and python-docx for document extraction.
- Added metadata manifests, parser warnings, failure records, and traceability for downstream RAG workflows.
- Refactored the project toward a stronger monorepo architecture with Vite frontend, NestJS orchestration, and Python AI services.

Careful wording:

- Current results are promising for documents with simpler layouts.
- Table-heavy and complex Vietnamese enterprise documents remain active improvement areas.

Avoid claims:

- Do not claim full enterprise-grade accuracy for all document layouts.
- Do not claim OCR completion if it is only planned.
- Do not claim ownership of retrieval/chunking/chatbot if teammates handled those areas, except integration with downstream flow.

### LangChain / Chroma / RAG Pipeline

Practical evidence:

- Enterprise RAG Connector

Allowed claims:

- Integrated parsing outputs with downstream chunking/retrieval flow.
- Worked in a RAG system where parsing quality directly affects retrieval and answer quality.
- Gained practical experience with LangChain/Chroma-based RAG workflows.

Avoid claims:

- Do not claim deep retrieval ranking research.
- Do not claim full ownership of all RAG layers unless later confirmed.

## Team Leadership Evidence

### Team Lead

Strong evidence:

- Kapter Meeting

Allowed claims:

- Led a 3-member team.
- Set up the codebase and architecture.
- Designed an AI coding harness/agent workflow for team development.
- Reviewed teammate results and made technical decisions.
- Took ownership of integration and deployment.
- Contributed approximately 70% of the project code.

Careful wording:

- This was a training project, not a formal company management role.

Avoid claims:

- Do not claim long-term engineering management experience.
- Do not claim official tech lead title outside the project context.

## Client / Professional Delivery Evidence

### Onsite Enterprise Collaboration

Strong evidence:

- Hanjin KAL project at AgileTech Vietnam

Allowed claims:

- Worked onsite with Korean client stakeholders.
- Clarified requirements with BA/backend/client teams.
- Delivered frontend features under tight deadlines.
- Contributed as a key member on a strategic enterprise project.

Avoid claims:

- Do not invent business impact metrics.
- Do not claim ownership of full ERP system architecture.

### Remote International Collaboration

Strong evidence:

- CORREN S.A project

Allowed claims:

- Worked in a remote, multi-vendor environment with international collaboration.
- Delivered frontend tasks through Jira/GitHub workflows.
- Integrated UI modules with backend APIs.

Avoid claims:

- Do not overstate leadership if role was task-based frontend delivery.

## Weak or Minimal Evidence

### Upswing Media

Use lightly.

Allowed claims:

- First professional web development role at an early-stage startup.
- Worked on web development tasks in a startup environment.

Avoid claims:

- Do not give detailed achievements unless later provided.
- Do not emphasize this role unless the CV needs early-career continuity.

## Requirement-to-Evidence Guide

### If JD asks for React / TypeScript

Use:

- Hanjin KAL
- CORREN
- XHotel
- Kapter Meeting if fullstack/AI context helps

### If JD asks for Next.js

Use:

- XHotel
- Mention Next.js in skill section

### If JD asks for Vite

Use:

- Kapter Meeting
- Enterprise RAG Connector frontend
- Frontend skill section

### If JD asks for frontend performance

Use carefully:

- Hanjin KAL re-render optimization can be mentioned without numbers.
- Do not invent metrics.

### If JD asks for enterprise systems

Use:

- Hanjin KAL
- CORREN
- Enterprise RAG Connector

### If JD asks for fullstack

Use:

- Kapter Meeting
- Kapter Bilingual Subtitle Application
- Enterprise RAG Connector
- Hanjin KAL for frontend credibility

### If JD asks for NestJS

Use:

- Kapter Meeting
- Kapter Subtitle
- Enterprise RAG Connector backend orchestration

### If JD asks for realtime

Use:

- Kapter Meeting with Socket.IO
- Kapter Subtitle with WebSocket/progressive subtitle flow

### If JD asks for AI application

Use:

- Kapter Meeting
- Kapter Subtitle
- Enterprise RAG Connector

### If JD asks for RAG

Use:

- Enterprise RAG Connector first
- Kapter Meeting only if LLM app/product workflow helps
- Kapter Subtitle only if broader AI pipeline experience helps

### If JD asks for document parsing

Use:

- Enterprise RAG Connector only

### If JD asks for team leadership

Use:

- Kapter Meeting

### If JD asks for deployment

Use carefully:

- Kapter Meeting deployment
- Project integration ownership
- Do not claim cloud production operations unless later confirmed

### If JD asks for Python

Use:

- AI Engine Worker in Kapter Meeting
- AI Engine / document processing in Enterprise RAG Connector
- Parsing tools: PyMuPDF, python-docx

### If JD asks for ML model training

Mark as gap unless new evidence is added.

### If JD asks for Kubernetes / AWS / GCP / Azure

Mark as gap or weak unless new evidence is added.

### If JD asks for 5+ years / senior role

Mark as seniority risk.

## Recommended Evidence Priority by Role

### Frontend Developer

1. Hanjin KAL
2. CORREN
3. XHotel
4. Kapter Meeting if AI/product differentiation is useful

### Fullstack Developer

1. Kapter Meeting
2. Hanjin KAL
3. Kapter Bilingual Subtitle Application
4. Enterprise RAG Connector

### AI Application Developer

1. Kapter Meeting
2. Kapter Bilingual Subtitle Application
3. Enterprise RAG Connector
4. Hanjin KAL as professional delivery support

### RAG / AI Platform Intern

1. Enterprise RAG Connector
2. Kapter Meeting
3. Kapter Bilingual Subtitle Application
4. Hanjin KAL only if frontend/fullstack delivery is relevant

## Final Guardrail

When in doubt, choose the more truthful, slightly more modest wording.

A tailored CV that is 90% aligned and fully defensible is better than a CV that is 100% keyword-matched but risky.
