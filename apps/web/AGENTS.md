# Web workspace instructions

Follow root `AGENTS.md`. This is a minimal accessible React/Vite placeholder shell only. Do not add job listings, profile/onboarding, selection, application or other product screens. Use same-origin `/api` configuration; never embed backend secrets. Ensure keyboard accessibility and meaningful document metadata.

## shadcn/ui conventions

- Use the web workspace's [component configuration](components.json). Keep shared primitives under `src/components/ui` and import them via `#components/ui/*`. Keep local helpers under `src/lib` and reusable UI hooks under `src/hooks`.
- Style primitives with semantic Tailwind utilities such as `bg-background`, `bg-card`, `text-card-foreground`, and `border-border`. Define shared tokens in `src/styles.css`. Use Lucide for icons.
- Add only primitives required by an approved issue. From the repository root, preview the files and dependencies with the pinned CLI. This example previews a Card.

  ```sh
  pnpm --dir apps/web dlx shadcn@4.24.1 add card --dry-run
  ```

  Use the approved component name in place of `card`. Remove `--dry-run` to apply the addition after reviewing the preview. Review the generated source and lockfile, add any semantic tokens the component needs, and verify keyboard interaction and visible focus.
