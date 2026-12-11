# Local Docker Compose runtime

The local runtime contains exactly two application services:

- `web`: an unprivileged Nginx container serving the static React build and proxying same-origin `/api/` requests.
- `api`: an unprivileged Express container with embedded SQLite/Drizzle scaffolding.

SQLite is not a separate service. Its files live in the private named volume `job-search-assistant-runtime`. This name is shared across Compose projects on the same Docker host. For a second checkout or a local test, use an override that assigns its `job-search-runtime` volume a distinct Docker volume name, as shown in the recovery procedure.

## Configure the web port

The web service binds to `127.0.0.1` and uses port `4173` by default. To customize the port, set `WEB_PORT` in the repository root `.env` or in the shell running Compose. If you have no `.env`, use `.env.example` as the template. The API has no published host port. Its bind address, port, log level, and storage path inside the container come from `compose.yaml`. See [host development settings](DEVELOPMENT.md#configure-the-host-development-servers) for the non-containerized API and Vite commands.

## Start

```sh
docker compose up --build -d
docker compose ps
```

## Verify

```sh
curl --fail http://127.0.0.1:4173/healthz
curl --fail http://127.0.0.1:4173/api/health
```

The first endpoint checks the web container. The second is proxied to the API's typed health endpoint. If you set `WEB_PORT`, use that port in both commands.

## Logs and stop

```sh
docker compose logs --follow web api
docker compose down
```

Ordinary `docker compose down` preserves the named runtime volume. Do not use `docker compose down --volumes` as a normal stop or troubleshooting step: it deletes persisted runtime data. The volume is private local application state and must never be copied into the public source repository.

## Back up the runtime volume

Run these commands from the repository root after starting the API at least once. If `docker compose down` removed the containers, run `docker compose up -d` first. The backup uses the volume mounted by the existing API container, including when a restore override is active. It stops the stack and checks for other containers that still mount that volume. Keep all other writers stopped until the archive is complete. The archive is private runtime data. Keep it outside the checkout.

```sh
umask 077
backup_dir=$(mktemp -d "$HOME/job-search-backup.XXXXXXXX")
backup="$backup_dir/runtime.tar.gz"

(
  set -e
  api_container=$(docker compose ps --all --quiet api)
  if [ -z "$api_container" ]; then
    echo "Start the API once before backing up its volume." >&2
    exit 1
  fi
  source_volume=$(docker inspect --format '{{range .Mounts}}{{if eq .Destination "/var/lib/job-search-assistant"}}{{.Name}}{{end}}{{end}}' "$api_container")
  test -n "$source_volume"
  api_image=$(docker inspect --format '{{.Image}}' "$api_container")
  docker compose stop
  active_mounts=$(docker ps --quiet --filter "volume=$source_volume")
  if [ -n "$active_mounts" ]; then
    echo "Another running container mounts the runtime volume. Stop it before taking a backup." >&2
    exit 1
  fi
  docker run --rm --network none --read-only \
    --mount "type=volume,source=$source_volume,target=/var/lib/job-search-assistant,readonly" \
    --entrypoint tar "$api_image" -C /var/lib/job-search-assistant -czf - . > "$backup.partial"
  tar -tzf "$backup.partial" >/dev/null
  mv "$backup.partial" "$backup"
  docker compose start --wait --wait-timeout 60
)
```

Keep the path in `$backup` for recovery. If backup fails, resolve the error before retrying or restarting the existing services with `docker compose start`. An archive with the `.partial` suffix is incomplete.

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

After the services pass their health checks, verify the restored data. Keep the override and use it in subsequent Compose commands while running from the restored volume. If extraction, health checks, or data verification fail, return to the original volume with the same rollback commands:

```sh
restored_compose stop && docker compose up -d
```

The Docker build context excludes local environment files, package-manager credentials, runtime data, and generated outputs at any workspace depth. The root `.env.example` is included as a public configuration template. CI verifies the exclusions with synthetic workspace files.

The Compose topology has no public ingress, tunnel, cloud deployment, database container, Redis, broker, scheduler or worker.
