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

## Back up the runtime volume

Run these commands from the repository root after building the API image. Stopping the services before archiving keeps the SQLite database and its journal files consistent. The archive is private runtime data. Keep it outside the checkout.

```sh
umask 077
backup_dir=$(mktemp -d "$HOME/job-search-backup.XXXXXXXX")
backup="$backup_dir/runtime.tar.gz"

docker compose stop &&
  docker compose run --rm --no-deps -T api tar -C /var/lib/job-search-assistant -czf - . > "$backup.partial" &&
  tar -tzf "$backup.partial" >/dev/null &&
  mv "$backup.partial" "$backup" &&
  docker compose up -d
```

Keep the path in `$backup` for recovery. If backup fails, review the error and restart the original services with `docker compose up -d`. An archive with the `.partial` suffix is incomplete.

## Restore into a new volume

Use an archive made with the backup procedure. Continue in the same shell or set `backup` to the archive path and `backup_dir` to its private directory. The override mounts a new volume. The original volume remains available for rollback.

```sh
restore_dir=$(mktemp -d "$backup_dir/restore.XXXXXXXX")
restore_volume="job-search-assistant-$(basename "$restore_dir")"
override="$restore_dir/compose.restore.yaml"
printf 'volumes:\n  job-search-runtime:\n    name: %s\n' "$restore_volume" > "$override"

restored_compose() {
  docker compose -f compose.yaml -f "$override" "$@"
}

(
  set -e
  if docker volume inspect "$restore_volume" >/dev/null 2>&1; then
    echo "Restore volume already exists." >&2
    exit 1
  fi
  tar -tzf "$backup" >/dev/null
  docker compose stop
  restored_compose run --rm --no-deps -T api tar --no-same-owner -C /var/lib/job-search-assistant -xzf - < "$backup"
  restored_compose up -d --wait --wait-timeout 60
)
```

After the services pass their health checks, verify the restored data. Keep the override and use it in subsequent Compose commands while running from the restored volume. To return to the original volume, stop the restored services and start the default configuration:

```sh
restored_compose stop && docker compose up -d
```

The Docker build context excludes local environment files, package-manager credentials, runtime data, and generated outputs at any workspace depth. The root `.env.example` is included as a public configuration template. CI verifies the exclusions with synthetic workspace files.

The Compose topology has no public ingress, tunnel, cloud deployment, database container, Redis, broker, scheduler or worker.
