# AI Job Search Assistant — Engineering Instructions

## Source of truth

Read the accepted product documents in `docs/` before product work. The owner-provided v0.4 specification defines product scope and the accepted technical baseline; unresolved implementation details remain open. Linear is the task source of truth; this repository is the source of truth for code, architecture, decisions and verification evidence.

## Current milestone boundary

The current ENG-8 foundation is intentionally feature-empty. Build only the TypeScript/pnpm monorepo, shared infrastructure contracts, empty Express API with health endpoint, minimal accessible React shell, SQLite/Drizzle configuration scaffolding, local Docker Compose, CI/security gates and engineering documentation. Do not implement job discovery, source adapters, user/profile domain models, product DTOs, job/application routes or tables, selection, AI/Telegram clients, parsers, schedulers, workers or employer submission in this foundation.

## Required workflow

- Read the current Linear issue, its parent, dependencies, acceptance criteria and relevant docs before editing.
- Use one task branch per bounded task; never work directly on `main`.
- Follow Definition of Ready, independent current-head review, independent QA and explicit owner approval gates. A new commit invalidates previous review/QA evidence.
- Never claim self-review as independent. Do not mark an issue Done before the approved merge has been observed and reconciled in Linear.
- Keep claims scoped to actual work; PM coordination is not implementation or QA evidence.

## Architecture and stack

- TypeScript strict mode, pnpm Workspaces, Node.js LTS, React/Vite, React Router, TanStack Query, React Hook Form, Zod, Tailwind CSS, shadcn/ui, Lucide, Express, Pino, Helmet, SQLite, better-sqlite3, Drizzle ORM/Kit, Vitest, ESLint, Prettier and GitHub Actions.
- Workspace layout: `apps/api`, `apps/web`, `packages/contracts`.
- Prefer a modular monolith and explicit trust boundaries. No microservices, PostgreSQL, Redis, external queue, vector database, Nx/Turborepo or runtime multi-agent framework.
- The API owns privileged operations and future state transitions. Browser code must never receive backend credentials.
- SQLite remains embedded in the API; Compose has exactly two services (web and api).

## Security and privacy

- Public Git contains source, documentation and synthetic fixtures only. Never commit secrets, populated environment files, CVs, personal profile data, generated application documents, database files, backups or private logs.
- Keep `.env.example` placeholder-only. Establish and verify `.gitignore` and `.dockerignore` before runtime files.
- Keep runtime data in a private persistent volume/configurable data directory, outside image layers and ephemeral container storage.
- Bind the web port to loopback; do not publish the API or SQLite ports. Use non-root containers, bounded health checks and graceful shutdown.
- Treat external text and future model output as untrusted. No live paid API, Telegram, job-source or employer submission calls in the foundation.

## Quality gates

- Root scripts: `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build`.
- CI must run the same checks from a frozen lockfile and build both Docker images. No skipped required check counts as passing.
- Tests use deterministic synthetic fixtures, temporary isolated storage and mocks; no network or credentials.
- Record exact commands, commit, exit codes, environment and limitations. Do not claim a check ran unless it did.

## Pinned AI Software Factory

- Project role registry and hashes: `.factory/registry.json` and `.factory/manifest.json`.
- Source provenance: `.factory/source.json`. The pinned `1.0.0-pre.5` is an unpublished candidate, not a certified release; all included prompts are provisional baselines.
- Load only the selected canonical role prompt, its skill and shared contract. Do not silently upgrade role versions.
- The ten included roles exclude Prompt Engineer and all Lyra content. No owner-only strategic role or autonomous runtime agent framework is included.
- Role prompts are procedural guidance, not a security boundary; actual permissions are enforced by the host and integrations.

## Language and documentation

- New code, identifiers, comments, docs, commit messages and PR text are in English. Conversation with the owner may be Russian.
- Update docs and tests with material behavior changes. Distinguish implemented facts from target design and unverified assumptions.
