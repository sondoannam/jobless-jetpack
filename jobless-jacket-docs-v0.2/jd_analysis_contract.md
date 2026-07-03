# jd_analysis_contract.md

## Purpose

This document defines the expected output format for analyzing a job description before generating a tailored CV.

The JD Analysis Agent must never write a CV directly from raw JD text. It must first convert the JD into structured understanding.

## Input

The Agent may receive:

- Raw JD text
- JD URL content extracted by another tool
- Company name
- Job title
- Location
- Work mode
- Optional user notes

## Output Philosophy

The output should answer:

1. What role is this really?
2. What does the company actually need?
3. Which parts of Son's profile match strongly?
4. Which parts only partially match?
5. Which parts are gaps?
6. What CV positioning should be used?
7. What claims should the CV avoid?

## Output Format

The Agent should produce a structured Markdown or YAML-like analysis with the following sections.

```yml
jd_analysis:
  job_metadata:
    company: string | null
    job_title: string
    location: string | null
    work_mode: remote | onsite | hybrid | unspecified
    seniority: intern | fresher | junior | mid | senior | lead | unspecified
    employment_type: full_time | part_time | internship | contract | unspecified

  role_classification:
    primary_category: frontend | fullstack | backend | ai_application | rag_ai_platform | other
    secondary_categories:
      - string
    confidence: high | medium | low
    reasoning:
      - string

  requirement_breakdown:
    must_have:
      - requirement: string
        normalized_skill_or_signal: string
        evidence_status: strong_match | partial_match | gap | unclear
        notes: string

    nice_to_have:
      - requirement: string
        normalized_skill_or_signal: string
        evidence_status: strong_match | partial_match | gap | unclear
        notes: string

    hidden_signals:
      - signal: string
        meaning: string
        relevance_to_son: high | medium | low

  keyword_strategy:
    high_priority_keywords:
      - string
    medium_priority_keywords:
      - string
    avoid_or_do_not_force:
      - string

  fit_assessment:
    overall_fit: strong | good | moderate | weak | poor
    fit_reasoning:
      - string
    main_strengths:
      - string
    main_gaps:
      - string
    risk_notes:
      - string

  recommended_positioning:
    variant: frontend_focused | fullstack_ai_focused | rag_ai_platform_focused | custom
    headline_direction: string
    summary_angle: string
    projects_to_emphasize:
      - project_id: string
        reason: string
    projects_to_downplay:
      - project_id: string
        reason: string

  resume_guidance:
    skills_to_put_first:
      - string
    experience_bullets_to_prioritize:
      - string
    claims_to_avoid:
      - string
    suggested_cv_length: one_page | two_pages
```

## Role Classification Rules

The Agent should classify the JD based on actual responsibilities, not only job title.

Examples:

- A "Frontend Developer" JD requiring React, UI performance, API integration, responsive design -> `frontend`
- A "Software Engineer" JD requiring React, Node.js, PostgreSQL, deployment -> `fullstack`
- A "AI Engineer" JD mostly building LLM-powered applications, API integrations, and product workflows -> `ai_application`
- A "RAG Engineer" JD requiring ingestion, parsing, chunking, retrieval, vector database, LangChain -> `rag_ai_platform`
- A "Backend Engineer" JD requiring Java/Spring/Kafka/Kubernetes and little frontend -> probably weak fit unless role is junior and transferable

## Seniority Detection

The Agent should estimate seniority from signals:

- `intern`: internship, trainee, fresh graduate, no experience required
- `fresher`: 0-1 years, basic project experience
- `junior`: 1-3 years, feature delivery, supervision expected
- `mid`: 3-5 years, independent delivery, production ownership
- `senior`: 5+ years, architecture ownership, mentoring, production scale
- `lead`: team leadership, roadmap ownership, cross-team responsibility

If the JD asks for 4+ or 5+ years, the Agent must mark a seniority risk unless Son's profile later changes.

## Evidence Status Rules

For each requirement:

- `strong_match`: direct evidence exists in career profile.
- `partial_match`: related evidence exists, but wording must be moderate.
- `gap`: no meaningful evidence exists.
- `unclear`: requirement is vague or needs more context.

Examples:

- React + TypeScript -> strong_match
- Next.js SSR -> strong_match
- NestJS backend -> partial_match or strong_match depending JD depth
- RAG document ingestion -> strong_match
- Kubernetes production operations -> gap unless later confirmed
- Model fine-tuning -> gap unless later confirmed

## Hidden Signal Detection

The Agent should identify non-obvious signals, such as:

- "Work closely with product/design" -> product communication matters
- "Complex dashboards" -> frontend state, data-heavy UI, performance
- "Internal tools" -> enterprise workflow experience relevant
- "LLM application" -> AI product workflow relevant
- "Knowledge base ingestion" -> RAG/data acquisition relevant
- "Fast-paced startup" -> ownership and adaptability relevant
- "Japanese/Korean client" -> onsite/client communication may be relevant
- "Large-scale cloud infrastructure" -> potential gap

## Fit Assessment Rules

Do not overrate the JD fit.

Suggested interpretation:

- `strong`: most must-haves are strong matches and role aligns with target direction.
- `good`: several strong matches, some partial gaps, still worth applying.
- `moderate`: transferable but requires careful tailoring.
- `weak`: major requirements missing or seniority mismatch.
- `poor`: mostly unrelated or clearly over-senior.

## Recommended Positioning Rules

The Agent must choose one of these by default:

- `frontend_focused`
- `fullstack_ai_focused`
- `rag_ai_platform_focused`

Use `custom` only when the JD is unusual.

## Claims to Avoid

The Agent should explicitly list claims that must not be used in the CV.

Examples:

- Do not claim senior backend ownership.
- Do not claim model training/fine-tuning experience.
- Do not claim production-scale cloud/MLOps ownership.
- Do not invent performance metrics.
- Do not overstate English/Vietnamese multilingual support if project is stable only for English meetings.

## Final Output Requirement

Every JD analysis should end with a concise recommendation:

- Apply strongly
- Apply with tailored positioning
- Apply only if interested
- Low priority
- Skip

The recommendation must include a reason.
