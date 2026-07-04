# 0014 Frontend State Ownership

Date: 2026-07-04

## Status

Accepted

## Context

TanStack Start, Router, Query, and Zustand can all hold state. Without explicit
ownership, route state, server cache, local UI state, and global client state
can be duplicated and drift.

## Decision

- TanStack Router owns route params and URL search state.
- TanStack Query owns asynchronous server state and caching.
- Zustand owns durable client-only state that must span unrelated components.
- React component state owns local transient UI state.
- Axios is transport only and does not own application state.

Do not copy Query data into Zustand. Do not create a global store until a real
client-only state requirement exists.

## Alternatives Considered

1. Put all state in Zustand. Rejected because it duplicates routing and server
   cache responsibilities.
2. Use Query and component state only. Viable initially, but Zustand is retained
   as the selected client-state tool for later cross-component UI state.
3. Assign state by ownership boundary. Accepted.

## Consequences

Positive:

- Each state category has one owner.
- Server cache invalidation remains in Query.
- URL-addressable state remains shareable.

Tradeoffs:

- Developers must classify state before choosing a tool.
- Zustand may remain installed but unused in the first screen.

## Follow-Up

- Introduce the first Zustand store only with a concrete client-state story.
