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

Build the shared contracts before starting the API from a fresh checkout. Run this command again after changing the contracts:

```sh
pnpm --filter @job-search/contracts build
```

Run the API and web development servers in separate terminals:

```sh
pnpm --filter @job-search/api dev
pnpm --filter @job-search/web dev
```

The API defaults to `127.0.0.1:3000`; the web development server defaults to `127.0.0.1:5173`. Vite strips the `/api` prefix before forwarding same-origin requests. For example, `http://127.0.0.1:5173/api/health` reaches the local API’s `/health` endpoint. The proxy target can be overridden with `API_PROXY_TARGET`.

The API logs readiness after it binds. If startup reports `HTTP server failed to listen`, check the configured bind address and whether the port is available. Startup events omit bind configuration values and raw listen errors. Request failures log a fixed message without the request body or the original parser error.

## Quality commands

```sh
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

Tests use synthetic data, temporary isolated directories and local HTTP servers. They do not call live job sources, paid APIs, Telegram or employer systems.

Repository-level pnpm settings are in `pnpm-workspace.yaml`. CI scans every commit in the pull request range or the range introduced by a push with Gitleaks. On the first push to a branch, it scans all history reachable from the new branch tip. Merge commits are scanned relative to their first parent while all commits in the range remain in scope. A separate detection test puts a generated synthetic token in a disposable merge commit and removes the file before the tip. The detection check fails if the scanner reports no finding or cannot complete the scan.

## Scope reminder

This milestone provides infrastructure only. Job discovery, profile data, application workflows, selection, AI integrations and live source adapters are not implemented.
