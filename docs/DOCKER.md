# Local Docker Compose runtime

The local runtime contains exactly two application services:

- `web`: an unprivileged Nginx container serving the static React build and proxying same-origin `/api/` requests.
- `api`: an unprivileged Express container with embedded SQLite/Drizzle scaffolding.

SQLite is not a separate service. Its files live in the private named volume `job-search-assistant-runtime`.

## Start

```sh
docker compose up --build -d
docker compose ps
```

The browser-facing port is bound only to `127.0.0.1`; it defaults to `4173` and can be changed with `WEB_PORT` in an untracked local `.env` file. The API has no published host port.

## Verify

```sh
curl --fail http://127.0.0.1:4173/healthz
curl --fail http://127.0.0.1:4173/api/health
```

The first endpoint checks the web container. The second is proxied to the API's typed health endpoint.

## Logs and stop

```sh
docker compose logs --follow web api
docker compose down
```

Ordinary `docker compose down` preserves the named runtime volume. Do not use `docker compose down --volumes` as a normal stop or troubleshooting step: it deletes persisted runtime data. The volume is private local application state and must never be copied into the public source repository.

The Docker build context excludes local environment files, package-manager credentials, runtime data, and generated outputs at any workspace depth. The root `.env.example` is included as a public configuration template. CI verifies the exclusions with synthetic workspace files.

The Compose topology has no public ingress, tunnel, cloud deployment, database container, Redis, broker, scheduler or worker.
