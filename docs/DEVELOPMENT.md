# Local development

## Prerequisites

- Node.js 26.15.0 (see `.node-version`).
- pnpm 12.29.0.
- Docker Engine with Docker Compose v2 for the containerized local runtime.

## Install

```sh
pnpm install --frozen-lockfile
```

## Run the applications

Run the API and web development servers in separate terminals:

```sh
pnpm --filter @job-search/api dev
pnpm --filter @job-search/web dev
```

The API defaults to `127.0.0.1:3000`; the web development server defaults to `127.0.0.1:5173`. Vite proxies same-origin `/api` requests to the local API. The proxy target can be overridden with `API_PROXY_TARGET`.

## Quality commands

```sh
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

Tests use synthetic data, temporary isolated directories and local HTTP servers. They do not call live job sources, paid APIs, Telegram or employer systems.

Repository-level pnpm settings are in `pnpm-workspace.yaml`. CI scans checked-out Git commits with Gitleaks and requires the same scanner to detect a generated synthetic token in a temporary directory. The detection check fails if the scanner reports no finding or cannot complete the scan.

## Scope reminder

This milestone provides infrastructure only. Job discovery, profile data, application workflows, selection, AI integrations and live source adapters are not implemented.
