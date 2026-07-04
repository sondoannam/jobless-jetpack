# Jobless Jetpack Docs v0.2

This folder contains the v0.2 seed design documents for Jobless Jetpack.

These files are historical input for the first Harness product intake. Living
product truth is maintained under `docs/product/`, `docs/ARCHITECTURE.md`,
selected story packets, decisions, and executable proof.

## Current Documents

### `tailoring_policy.md`

Defines what the Tailoring Agent is allowed and not allowed to write.

### `jd_analysis_contract.md`

Defines the structured output format for analyzing a JD before generating a tailored CV.

### `evidence_mapping.md`

Maps common JD requirements to Son's verified projects, work experience, and evidence.

### `resume_generation_contract.md`

Defines how the Resume Generation Agent should generate a job-specific CV package, including strategy selection, section order, evidence tracing, review reports, and PDF output.

### `SPEC.md`

Defines the overall architecture and design of the JD-to-CV Tailoring Agent project.

## Key Current Decision

Realistic application strategies:

- Frontend Developer / Engineer: junior to middle
- Fullstack Developer: fresher to junior
- AI Engineer / AI Application Engineer: fresher to junior

Default final application format:

- PDF

Internal agent/review formats:

- YAML
- JSON
- Markdown
