# Architecture

**Status:** Foundation architecture snapshot based on the accepted v0.4 technical baseline and ENG-8. This file records the current foundation topology; it does not replace the detailed source Architecture document, which remains in the owner-provided specification package.

## System topology

```mermaid
flowchart LR
  Browser[Browser] --> Web[React / Vite or Nginx]
  Web -->|same-origin /api| API[Express API]
  API --> DB[(Embedded SQLite)]
  API --> Files[(Private runtime volume)]
  API --> Ext[Future external APIs]
```

The local runtime contains exactly two application services: `web` and `api`. SQLite is embedded in the API process; there is no database container. The web service is the only host-published service and binds to loopback. Nginx proxies same-origin `/api/` requests to the internal API service. The API has no published host port.

## Workspace boundaries

| Workspace            | Responsibility in the foundation                                                                                                                | Explicit exclusions                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `apps/web`           | Accessible React/Vite shell, routing/query-provider baseline and same-origin API proxy                                                          | Job list, profile/onboarding, selection, application and product screens            |
| `apps/api`           | Express bootstrap, Zod-validated configuration, Pino logging, Helmet, health endpoint, graceful shutdown, SQLite/Drizzle connection scaffolding | Product routes, business tables, AI/Telegram/source clients, workers and schedulers |
| `packages/contracts` | Shared Zod infrastructure/API boundary schemas and inferred TypeScript types                                                                    | Job, profile, application and selection DTOs                                        |

The repository is a TypeScript/pnpm workspace. Shared compiler and quality configuration lives at the root. Package builds follow workspace dependency order; the contracts package is built before API consumers.

## Request and trust boundaries

- The browser talks to the web origin. The web proxy forwards `/api/` requests to the private API service.
- The API validates configuration and request boundaries. Backend credentials must never be embedded in browser assets.
- The API owns future state changes and durable workflows. Client-side checks are not authorization.
- External job listings, uploaded documents and future model output are untrusted content. Do not execute or interpolate them into commands, HTML or SQL.
- Public Git contains source, documentation, placeholders and synthetic fixtures only. Runtime databases, CVs, generated application documents, backups, logs and credentials stay outside Git and Docker build contexts.

## Persistence and runtime

SQLite remains inside the API container and stores runtime state under the configurable private data directory. Compose mounts a named persistent volume at `/var/lib/job-search-assistant`. Ordinary rebuilds and `docker compose down` / `up` preserve this volume. A destructive volume removal is not a normal stop/restart operation.

Containers run non-root, drop Linux capabilities, disallow privilege escalation, use read-only root filesystems and mount only the writable runtime paths they require. The web port binds to `127.0.0.1`; the API is reachable only over the Compose network.

## Quality and operations

The root quality gates are lint, formatting, strict TypeScript typecheck, Vitest, production build and Docker image builds. GitHub Actions uses the same scripts with a frozen pnpm lockfile. Gitleaks scans source history and runs an isolated synthetic detection probe; CodeQL analyzes JavaScript/TypeScript. These checks do not replace independent current-head review, QA mapped to acceptance criteria or explicit owner merge approval.

No production deployment, cloud hosting, public ingress, database server, Redis, broker, scheduler, worker, runtime multi-agent framework or paid scanner is part of the foundation.
