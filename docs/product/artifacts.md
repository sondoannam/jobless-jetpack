# Artifact Contract

## Source Artifacts

The system may retain:

- Original `career_profile.yml`.
- Uploaded JD PDF or DOCX.
- Pasted JD text snapshot.
- Prompt files and prompt versions.
- User notes and approved corrections.

The human-authored `career_profile.yml` is the profile source of truth. Each
valid import creates a normalized, immutable profile version for generation.

## Generation Package

Each successful resume-generation run produces:

```text
tailored_resume.generated.yml
tailored_resume.generated.json
tailored_resume.md
review_report.md
claims_trace.json
unsupported_gaps.md
```

The final export adds:

```text
tailored_resume.pdf
```

## Artifact Roles

| Artifact | Role | Employer-facing |
| --- | --- | --- |
| Generated YAML | Human-readable structured resume | No |
| Generated JSON | Normalized renderer and validation input | No |
| Markdown | User review and editing surface | No |
| Review report | Explains strategy and evidence choices | No |
| Claims trace | Maps bullets to evidence and risk | No |
| Unsupported gaps | Records requirements that must not be claimed | No |
| PDF | Final application artifact | Yes |

## Versioning

- Original generated content is preserved.
- Manual edits create a distinguishable revision or resume version.
- The selected PDF records which resume version produced it.
- A retry creates a new generation run rather than overwriting a failure.
- Prompt identifier and version are stored with each generation run.

The exact synchronization rule between edited Markdown and structured resume
data remains an architecture decision for the relevant implementation story.

## Storage

PostgreSQL stores product metadata and relationships. MinIO stores uploaded and
generated files behind a storage abstraction.

Object paths must be scoped by user and owning domain record. The exact path
convention, retention policy, and signed-download behavior are unresolved until
the storage story is selected.

## PDF Requirements

The `standard_ats` template must produce:

- A4 pages.
- Selectable text.
- Single-column layout.
- Plain typography and minimal color.
- No avatar, charts, skill bars, or decorative graphics.
- Preserved readable links where possible.
- No more than two pages unless the user explicitly overrides the limit.

Suggested filename:

```text
Doan_Nam_Son_<TargetRole>_<CompanyName>.pdf
```

Page overflow must be reported. The system must not silently treat an
over-length document as application-ready.
