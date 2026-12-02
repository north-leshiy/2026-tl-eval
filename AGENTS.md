# Corporate eval on open-slide

- Main presentation: `slides/corporate-eval/index.tsx`, 26 pages on a 1920×1080 canvas.
- Previous 22-page version: `slides/corporate-eval-before-rewrite/index.tsx`. Keep this archive intact unless explicitly asked to edit it.
- Work locally. Do not push or deploy unless the user explicitly asks.
- Read `.agents/skills/slide-authoring/SKILL.md` before editing pages.
- Preserve the Russian text, page order, and index-aligned `notes` export unless the user asks to change them.
- Scope main-deck styles to `.eval-page` and archive styles to `.eval-archive-page`; use the exported design tokens for palette and fonts.
- Main-deck headings and body use Arial. Align the first heading line of content pages with the pagination circle.
- Favor an open layout in presentations. On a 1920×1080 canvas, start with 40–56px between independent groups or table columns, 32–48px of card padding, and 16–24px of vertical padding per table row.
- Give diagram labels at least 24px of horizontal breathing room inside their nodes, and leave clear space around arrows and freestanding labels. Rebalance columns and redistribute space when content feels crowded. Verify affected slides at 1920×1080 in the preview, including their longest labels and densest rows.
- During local editing, use the running dev server with HMR for previews. Do not run builds for routine content or styling changes.
- Run `npm run typecheck` when TypeScript changes need checking. Run a production build only before publication, when build configuration/dependencies change, or when the user explicitly requests it.
- GitHub Pages deploys through `.github/workflows/deploy.yml` on pushes to `main`.
- Regenerate engine-managed skills with `npm run sync:skills` after engine updates.
