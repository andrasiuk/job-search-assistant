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

The API defaults to `127.0.0.1:3000`. The web development server defaults to `127.0.0.1:5173`. Vite strips the `/api` prefix before forwarding same-origin requests. For example, `http://127.0.0.1:5173/api/health` reaches the local API’s `/health` endpoint.

## Configure the host development servers

Set overrides in the shell that launches each development server. The host API reads inherited environment variables, and Vite reads its proxy target from the launching shell. The repository root `.env` template configures [Docker Compose](DOCKER.md#configure-the-web-port).

| Variable           | Host default            | Purpose                                                                      |
| ------------------ | ----------------------- | ---------------------------------------------------------------------------- |
| `NODE_ENV`         | `development`           | API runtime mode.                                                            |
| `API_HOST`         | `127.0.0.1`             | API bind address. Keep it on loopback for local development.                 |
| `API_PORT`         | `3000`                  | API listening port.                                                          |
| `DATA_DIR`         | `./data`                | API storage directory. With the workspace command, this is `apps/api/data/`. |
| `LOG_LEVEL`        | `info`                  | API log level.                                                               |
| `API_PROXY_TARGET` | `http://127.0.0.1:3000` | Vite proxy target. Match it to the API address and port.                     |

For example, after building the shared contracts, run these commands in separate terminals to use a different local API port and data directory.

```sh
API_HOST=127.0.0.1 API_PORT=3001 DATA_DIR=./data/dev pnpm --filter @job-search/api dev
API_PROXY_TARGET=http://127.0.0.1:3001 pnpm --filter @job-search/web dev
```

The API logs readiness after it binds. If startup reports `HTTP server failed to listen`, check the configured bind address and whether the port is available. Startup events omit bind configuration values and raw listen errors. Request failures log a fixed message without the request body or the original parser error.

## Quality commands

```sh
pnpm lint
pnpm format:check
pnpm test
pnpm typecheck
pnpm build
```

Run `pnpm test` directly after a frozen install. The test command builds the shared contracts before starting Vitest. CI also runs tests before typechecking or building the applications. Tests use synthetic data, temporary isolated directories and local HTTP servers. They do not call live job sources, paid APIs, Telegram or employer systems.

Repository-level pnpm settings are in `pnpm-workspace.yaml`. CI scans every commit in the pull request range or the range introduced by a push with Gitleaks. On the first push to a branch, it scans all history reachable from the new branch tip. Merge commits are scanned relative to their first parent while all commits in the range remain in scope. A separate detection test puts a generated synthetic token in a disposable merge commit and removes the file before the tip. The detection check fails if the scanner reports no finding or cannot complete the scan.

## Dependency updates

Dependabot groups the CodeQL `init` and `analyze` actions because both steps must run the same pinned revision. Review the required `validate` and `Analyze TypeScript` checks when updating them.

## Scope reminder

This milestone provides infrastructure only. Job discovery, profile data, application workflows, selection, AI integrations and live source adapters are not implemented.
