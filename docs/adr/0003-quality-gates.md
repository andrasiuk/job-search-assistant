# ADR 0003: Deterministic quality gates

- Status: Accepted.
- Context: The foundation needs reproducible local and hosted validation before reviewed merges.
- Decision: Root scripts provide lint, formatting, strict typecheck, tests and production build. GitHub Actions runs the same commands from a frozen pnpm lockfile and builds both Docker images. Add Gitleaks and Dependabot configuration; use a free GitHub-native security check where available. No deployment workflow or paid scanner.
- Consequences: Required checks must execute (not skip) on a real PR before branch protection is configured. Current-head independent review, QA and explicit owner merge approval remain separate procedural gates.
