# AI Job Search Assistant

Public source repository for a local, single-user AI-assisted job-search application. The repository is being bootstrapped; the current foundation milestone intentionally contains no product workflows.

## Product baseline

The owner-provided v0.4 specification is preserved in [Product Vision](docs/PRODUCT_VISION.md) and [Requirements](docs/REQUIREMENTS.md). Source feasibility is a separate research task documented in [Job Source Research](docs/JOB_SOURCE_RESEARCH.md).

## Current engineering foundation

- TypeScript/pnpm monorepo: `apps/api`, `apps/web`, `packages/contracts`.
- Feature-empty Express API and accessible React/Vite placeholder.
- SQLite/Drizzle infrastructure scaffolding.
- Local-only Docker Compose with exactly web and api services.
- Deterministic lint, format, type, test, build and container validation.
- Human-supervised AI development instructions pinned to AI Software Factory candidate `1.0.0-pre.5`.

No real job-source adapters, user/profile schema, product routes, AI/Telegram integrations, scheduler, worker, cloud hosting or employer submission are included in this foundation.

## Development

See [local development](docs/DEVELOPMENT.md) and [repository instructions](AGENTS.md). Prerequisites and exact commands are pinned in the repository; CI validates the same root scripts from the frozen pnpm lockfile.

## Privacy

The repository is public. Runtime data, personal documents, database files, backups, logs and credentials must remain private and outside Git and Docker build contexts. Only placeholders and synthetic fixtures belong here.

Linear tracks tasks; repository docs and ADRs record durable technical decisions.
