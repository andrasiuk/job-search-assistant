# AI Job Search Assistant

Public source repository for a local, single-user AI-assisted job-search application. The repository is being bootstrapped; the current foundation milestone intentionally contains no product workflows.

## Current scope

- TypeScript/pnpm monorepo: `apps/api`, `apps/web`, `packages/contracts`.
- Feature-empty Express API and accessible React/Vite placeholder.
- SQLite/Drizzle infrastructure scaffolding.
- Local-only Docker Compose with exactly web and api services.
- Deterministic lint, format, type, test, build and container validation.
- Human-supervised AI development instructions pinned to AI Software Factory candidate `1.0.0-pre.5`.

No real job-source adapters, user/profile schema, product routes, AI/Telegram integrations, scheduler, worker, cloud hosting or employer submission are included in this foundation.

## Development

Prerequisites and exact commands will be documented after the foundation toolchain is committed and verified. Do not treat target commands as verified before CI and clean-checkout acceptance.

## Privacy

The repository is public. Runtime data, personal documents, database files, backups, logs and credentials must remain private and outside Git and Docker build contexts. Only placeholders and synthetic fixtures belong here.

## Project instructions

Read [AGENTS.md](AGENTS.md), then the relevant accepted product and architecture documents in `docs/`. Linear tracks tasks; repository docs and ADRs record durable technical decisions.
