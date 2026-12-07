## Agent context

- **Architecture map:** [`src/doc/architecture.md`](src/doc/architecture.md) — layers, state (`gs` / `bs` / `uiState`), sim vs battle, data/mods, and “start here” paths.
- **Sim UI:** `.cursor/rules/ui-design-system.mdc` — parchment book left, dark data panel right, walnut table; brass chrome, gold highlights only.
- **Svelte:** prefer Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`, `onclick`) — see `.cursorrules`.
- **Repeat workflows:** `.cursor/skills/` (`create-card`, `create-sim-event`, `create-sim-effect`, `complete-flavors`, `explain-ai-play`).
- **Design / writing:** `src/doc/` (writing bible, NPCs, world, game rules). Not runtime.

## UI Style Guide

Readability first, minimal decoration.
Re-use styles from `src/app.css` when possible.
