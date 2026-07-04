# Stories

Stories are work packets. They turn product intent into bounded implementation
and validation work.

## Current Story

- `E00-product-foundation/US-000-spec-intake/` — high-risk intake of the
  Jobless Jetpack v0.2 seed specification into living product and architecture
  contracts.

The next candidate is the monorepo foundation. It does not become active until
it passes intake and receives its own packet or tiny-lane record.

## Normal Story

Use `docs/templates/story.md` for normal feature work.

Suggested path:

```text
docs/stories/epics/E01-domain-name/US-001-short-story-title.md
```

## High-Risk Story

Use `docs/templates/high-risk-story/` when the feature intake classifies work as
high-risk.

Suggested path:

```text
docs/stories/epics/E02-risky-domain/US-012-risky-story-title/
  execplan.md
  overview.md
  design.md
  validation.md
```

## Status Flow

```text
planned -> in_progress -> implemented
                  |
                  v
               changed
                  |
                  v
               retired
```

A roadmap entry is not a selected story. Only create packets for work the
product owner has selected or for decisions that need a durable work surface.
