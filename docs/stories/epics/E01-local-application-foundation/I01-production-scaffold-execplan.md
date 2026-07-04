# Production Application Scaffold Implementation Plan

> **Execution rule:** Execute inline in story order. Khuym and parallel project
> structures are prohibited. Every behavior follows red-green-refactor.

**Goal:** Build shared engineering configuration, runtime transport contracts,
a production NestJS API shell, a production TanStack Start web shell, and an
integrated browser/CI quality gate.

**Architecture:** Framework-neutral Zod schemas define HTTP boundaries.
NestJS/Express owns server concerns; TanStack Router and Query own navigation
and server state; Axios is transport; Zustand is reserved for real client-only
state. Shared tooling keeps TypeScript and ESLint consistent without sharing
application internals.

**Tech Stack:** Node 24, pnpm 11, Turborepo 2, TypeScript, ESLint flat config,
Vitest, Zod 4, NestJS 11, Express, Pino, TanStack Start, React 19, TanStack
Query, Axios, Zustand, Tailwind CSS 4, Playwright.

---

## Task 1: Shared engineering configuration (`US-002`)

**Files:**

- Create: `packages/typescript-config/package.json`
- Create: `packages/typescript-config/base.json`
- Create: `packages/typescript-config/node.json`
- Create: `packages/typescript-config/library.json`
- Create: `packages/typescript-config/react.json`
- Create: `packages/typescript-config/test/config.test.mjs`
- Create: `packages/eslint-config/package.json`
- Create: `packages/eslint-config/base.js`
- Create: `packages/eslint-config/node.js`
- Create: `packages/eslint-config/react.js`
- Create: `packages/eslint-config/test/config.test.mjs`
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`

- [ ] Write Node tests that assert the config files and package exports exist,
  strict mode is active, Node uses `NodeNext`, React uses `react-jsx`, and the
  ESLint exports are flat-config arrays.
- [ ] Run both tests before creating configuration files and confirm they fail
  because the package files are absent.
- [ ] Add the minimum configuration packages and exact dependency versions
  allowed by the 24-hour release cooldown.
- [ ] Implement strict configurations with:

```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "exactOptionalPropertyTypes": true,
  "noImplicitOverride": true,
  "noFallthroughCasesInSwitch": true,
  "forceConsistentCasingInFileNames": true,
  "skipLibCheck": true
}
```

- [ ] Export `base`, `node`, and `react` ESLint arrays. Node globals belong only
  in the Node export; browser globals and React Hooks rules belong only in the
  React export.
- [ ] Run:

```bash
pnpm --filter @jobless-jetpack/typescript-config test
pnpm --filter @jobless-jetpack/eslint-config test
pnpm lint
pnpm typecheck
```

Expected: all configuration tests and root orchestration pass.

## Task 2: Runtime transport contracts (`US-003`)

**Files:**

- Create: `packages/contracts/package.json`
- Create: `packages/contracts/tsconfig.json`
- Create: `packages/contracts/eslint.config.js`
- Create: `packages/contracts/vitest.config.ts`
- Create: `packages/contracts/src/health.ts`
- Create: `packages/contracts/src/errors.ts`
- Create: `packages/contracts/src/index.ts`
- Create: `packages/contracts/src/contracts.test.ts`
- Modify: `pnpm-lock.yaml`

- [ ] Write failing tests for canonical and malformed health/error payloads.
- [ ] Confirm RED because the schemas do not exist.
- [ ] Implement:

```ts
export const HealthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.literal("jobless-jetpack-api"),
  version: z.string().min(1),
  timestamp: z.iso.datetime(),
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
```

```ts
export const ApiErrorSchema = z.object({
  statusCode: z.number().int().min(400).max(599),
  code: z.string().min(1),
  message: z.string().min(1),
  requestId: z.string().min(1),
  timestamp: z.iso.datetime(),
  path: z.string().startsWith("/"),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;
```

- [ ] Export only `health`, `errors`, and the package index. Do not add domain,
  database, service, or UI types.
- [ ] Run the story proof commands and confirm declaration output exists.

## Task 3: NestJS API configuration boundary (`US-004`)

**Files:**

- Create: `apps/api/package.json`
- Create: `apps/api/tsconfig.json`
- Create: `apps/api/tsconfig.build.json`
- Create: `apps/api/eslint.config.js`
- Create: `apps/api/nest-cli.json`
- Create: `apps/api/vitest.config.ts`
- Create: `apps/api/src/config/app-config.schema.ts`
- Create: `apps/api/src/config/app-config.ts`
- Create: `apps/api/src/config/app-config.test.ts`

- [ ] Write failing tests that reject missing/invalid environment values and
  accept:

```ts
{
  NODE_ENV: "test",
  PORT: "3001",
  API_PREFIX: "api/v1",
  WEB_ORIGIN: "http://localhost:3000",
  LOG_LEVEL: "silent",
}
```

- [ ] Confirm RED because `parseAppConfig` does not exist.
- [ ] Implement a backend-local Zod schema. It must return typed values with a
  numeric port and normalized origin.
- [ ] Keep configuration types inside `apps/api`; do not export them through
  `@jobless-jetpack/contracts`.
- [ ] Run the config tests, lint, and typecheck.

## Task 4: NestJS HTTP foundation (`US-004`)

**Files:**

- Create: `apps/api/src/health/health.controller.ts`
- Create: `apps/api/src/health/health.module.ts`
- Create: `apps/api/src/http/api-exception.filter.ts`
- Create: `apps/api/src/http/request-id.ts`
- Create: `apps/api/src/app.module.ts`
- Create: `apps/api/src/bootstrap.ts`
- Create: `apps/api/src/main.ts`
- Create: `apps/api/src/app.e2e.test.ts`

- [ ] Write HTTP integration tests first for:

```text
GET /api/v1/health -> 200 and HealthResponseSchema parses
GET /api/v1/missing -> 404 and ApiErrorSchema parses
responses include x-request-id
responses include Helmet security headers
configured CORS origin is allowed
```

- [ ] Confirm RED because the NestJS application factory does not exist.
- [ ] Implement one reusable `createApp()` bootstrap used by production and
  tests.
- [ ] Configure Pino request logging, request IDs, Helmet, CORS, URI prefix,
  global exception mapping, Swagger outside production, and shutdown hooks.
- [ ] Implement the health controller through Terminus without database or
  provider indicators.
- [ ] Run API tests, lint, typecheck, and build.

## Task 5: TanStack Start transport and state boundaries (`US-005`)

**Files:**

- Create: `apps/web/package.json`
- Create: `apps/web/tsconfig.json`
- Create: `apps/web/eslint.config.js`
- Create: `apps/web/vite.config.ts`
- Create: `apps/web/vitest.config.ts`
- Create: `apps/web/src/env.ts`
- Create: `apps/web/src/lib/http.ts`
- Create: `apps/web/src/features/system/health.query.ts`
- Create: `apps/web/src/features/system/health.query.test.ts`

- [ ] Write failing tests that prove:

```text
valid health JSON returns HealthResponse
malformed health JSON throws a Zod contract error
missing VITE_API_BASE_URL fails configuration parsing
Axios uses the configured base URL and timeout
```

- [ ] Confirm RED because the client and parser do not exist.
- [ ] Implement a configured Axios instance and parse `response.data` as
  `unknown` through `HealthResponseSchema`.
- [ ] Expose health data through reusable TanStack `queryOptions`.
- [ ] Install Zustand but create no store until a real client-only state owner
  exists.
- [ ] Run focused web tests, lint, and typecheck.

## Task 6: TanStack Start document and routes (`US-005`)

**Files:**

- Create: `apps/web/src/router.tsx`
- Create: `apps/web/src/routes/__root.tsx`
- Create: `apps/web/src/routes/index.tsx`
- Create: `apps/web/src/components/app-error.tsx`
- Create: `apps/web/src/components/not-found.tsx`
- Create: `apps/web/src/styles/app.css`
- Create: `apps/web/src/routes/index.test.tsx`

- [ ] Write component tests first for connected, loading, and error states.
- [ ] Confirm RED because the route components do not exist.
- [ ] Implement QueryClient router context, global metadata, stylesheet,
  error/not-found boundaries, and development-only devtools.
- [ ] Use Tailwind CSS v4 through `@tailwindcss/vite`.
- [ ] Render an honest application-foundation page with API connectivity, not a
  fake dashboard.
- [ ] Run web tests, lint, typecheck, and production build.

## Task 7: Integrated development and browser proof (`US-006`)

**Files:**

- Create: `playwright.config.ts`
- Create: `e2e/application-shell.spec.ts`
- Create: `.env.example`
- Modify: `package.json`
- Modify: `.gitignore`
- Modify: `pnpm-lock.yaml`

- [ ] Write the Playwright test first:

```ts
test("renders API connectivity", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Jobless Jetpack" })).toBeVisible();
  await expect(page.getByText("API connected")).toBeVisible();
});
```

- [ ] Confirm RED before the API and web process orchestration exists.
- [ ] Add `dev:api`, `dev:web`, `dev`, and `test:e2e` root scripts with explicit
  ports and environment.
- [ ] Configure Playwright `webServer` entries for API and web processes.
- [ ] Keep secrets out of `.env.example`; include only local non-sensitive
  defaults.
- [ ] Run the browser test and inspect the page through the in-app browser.

## Task 8: Continuous integration and final proof (`US-006`)

**Files:**

- Create: `.github/workflows/ci.yml`
- Modify: `README.md`
- Modify: `docs/stories/backlog.md`
- Modify: story files `US-002` through `US-006`

- [ ] Add CI using Node 24.14.1, pnpm 11.7.0, frozen install, Playwright browser
  installation, format, lint, typecheck, test, build, and E2E.
- [ ] Update local setup and command documentation.
- [ ] Mark each story implemented only after its own verification succeeds.
- [ ] Run:

```bash
pnpm install --frozen-lockfile
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
pnpm peers check
pnpm audit --audit-level high
scripts/bin/harness-cli story verify-all
scripts/bin/harness-cli audit
git diff --check
```

Expected: every command exits zero, all six implemented stories verify, Harness
entropy is zero, and only initiative files are changed.

## Task 9: Durable completion evidence

- [ ] Update proof flags separately:

```text
US-002 unit=yes
US-003 unit=yes
US-004 unit=yes integration=yes
US-005 unit=yes
US-006 integration=yes e2e=yes platform=yes
```

- [ ] Record a standard or detailed trace linked to intake `4`, with `US-002`
  as the primary story and the remaining stories listed in notes.
- [ ] Re-run trace scoring and the complete verification ladder before claiming
  completion.
