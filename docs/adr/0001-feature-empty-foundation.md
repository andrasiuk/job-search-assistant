# ADR 0001: Feature-empty local engineering foundation

- Status: Accepted for ENG-8 foundation.
- Context: Establish a reproducible public source repository before implementing product workflows.
- Decision: Use a strict TypeScript pnpm workspace with React/Vite web, Express API, shared Zod infrastructure contracts, embedded SQLite/Drizzle scaffolding, and a two-service local Compose topology. Keep the first implementation feature-empty except for an infrastructure health endpoint and placeholder UI.
- Constraints: no product routes/DTOs/tables, real source adapters, OpenAI/Telegram clients, parsers, scheduler, worker, deployment or public ingress in this milestone.
- Consequences: foundation checks and container topology can be validated independently. Product modules must be introduced by later authorized feature issues with their own acceptance criteria.
