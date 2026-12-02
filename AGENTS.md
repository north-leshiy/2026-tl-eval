# Corporate eval on open-slide

- Main presentation: `slides/corporate-eval/index.tsx`, 26 pages on a 1920×1080 canvas.
- Previous 22-page version: `slides/corporate-eval-before-rewrite/index.tsx`. Keep this archive intact unless explicitly asked to edit it.
- Work locally. Do not push or deploy unless the user explicitly asks.
- Read `.agents/skills/slide-authoring/SKILL.md` before editing pages.
- Preserve the Russian text, page order, and index-aligned `notes` export unless the user asks to change them.
- Scope main-deck styles to `.eval-page` and archive styles to `.eval-archive-page`; use the exported design tokens for palette and fonts.
- Main-deck headings and body use local SB Sans Display. Align the first heading line of content pages with the pagination circle.
- During local editing, use the running dev server with HMR for previews. Do not run builds for routine content or styling changes.
- Run `npm run typecheck` when TypeScript changes need checking. Run a production build only before publication, when build configuration/dependencies change, or when the user explicitly requests it.
- GitHub Pages deploys through `.github/workflows/deploy.yml` on pushes to `main`.
- Regenerate engine-managed skills with `npm run sync:skills` after engine updates.
