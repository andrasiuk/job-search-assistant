FROM node:26.15.0-bookworm-slim AS build

WORKDIR /workspace
RUN npm install --global pnpm@12.29.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/contracts/package.json packages/contracts/package.json

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm --filter @job-search/contracts build \
  && pnpm --filter @job-search/api build \
  && pnpm install --filter @job-search/api... --prod --frozen-lockfile

FROM node:26.15.0-bookworm-slim AS runtime

ENV NODE_ENV=production \
    API_HOST=0.0.0.0 \
    API_PORT=3000 \
    DATA_DIR=/var/lib/job-search-assistant \
    LOG_LEVEL=info

WORKDIR /workspace

RUN groupadd --system --gid 10001 app \
  && useradd --system --uid 10001 --gid app --home-dir /workspace --shell /usr/sbin/nologin app \
  && mkdir -p /var/lib/job-search-assistant \
  && chown -R app:app /var/lib/job-search-assistant /workspace

COPY --from=build --chown=app:app /workspace/node_modules ./node_modules
COPY --from=build --chown=app:app /workspace/apps/api/node_modules ./apps/api/node_modules
COPY --from=build --chown=app:app /workspace/packages/contracts/node_modules ./packages/contracts/node_modules
COPY --from=build --chown=app:app /workspace/apps/api/package.json ./apps/api/package.json
COPY --from=build --chown=app:app /workspace/apps/api/dist ./apps/api/dist
COPY --from=build --chown=app:app /workspace/packages/contracts/package.json ./packages/contracts/package.json
COPY --from=build --chown=app:app /workspace/packages/contracts/dist ./packages/contracts/dist

USER app

EXPOSE 3000
CMD ["node", "apps/api/dist/server.js"]
