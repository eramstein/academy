# Academy architecture

Short map for AI (and humans) working on this codebase. Prefer reading code for details; use this to know **where to start** and **what must not mix**.

## What it is

Svelte 5 + TypeScript + Vite single-page game: academy life sim + card battles.

- **Sim** — day/period time, places, NPCs, scenes, actions, events, crafting, decks/collection.
- **Battle** — turn-based TCG combat between player and foe decks.
- **UI** — presentation only; game rules live under `src/lib/sim` and `src/lib/battle`.

Production base path is `/artimine/` (see `vite.config.ts`). Dev serves `/`.

## Runtime layers

```
App.svelte
  └─ loadMods → loadEventTemplates → loadGameState + loadCardTemplates
  └─ Main.svelte
       ├─ Sim UI   when !gs.ongoingBattle (or battle not started)
       └─ Battle UI when gs.ongoingBattle && bs.turn > 0
```

| Layer | Path | Role |
| --- | --- | --- |
| Types / enums | `src/lib/_model/` | Shared contracts (`GameState`, `BattleState`, cards, events, UI enums) |
| Mutable state | `src/lib/_state/` | `gs`, `bs`, `uiState`, saves, settings |
| Sim logic | `src/lib/sim/` | World loop, actions, event effects, cards as academy items |
| Battle logic | `src/lib/battle/` | Turns, combat, abilities, AI |
| UI | `src/lib/ui/` | Svelte views; call into sim/battle, do not own rules |
| Authored data | `src/data/` | Events, NPCs, places, flavors, decks (JSON/TS/markdown) |
| Assets | `public/assets/` | Images, sounds (load via `getAssetPath()` / helpers in `_utils/asset-paths.ts`) |
| Local mods | `mods/<id>/` | Gitignored overlays (events + images); see `src/lib/mods.ts` |
| Dev tools | `src/tools/` | Event builder, card/flavor/NPC browsers (UI views, not shipped game rules) |
| Design docs | `src/doc/` | Writing bible, NPC notes, UI references — not runtime |

Path alias: `@/` → `src/`.

## State ownership

Three reactive roots (Svelte 5 runes):

| Symbol | File | Meaning |
| --- | --- | --- |
| `gs` | `_state/main.svelte.ts` | Full sim `GameState` (player, NPCs, scene, time, story tags, …) |
| `bs` | `_state/main.svelte.ts` | Active `BattleState` |
| `uiState` | `_state/state-ui.svelte.ts` | Current view, navigation, ephemeral UI |

Persistence:

- **Sim saves** → IndexedDB (`save-games.ts` / Dexie), named slots + quicksave.
- **Battle + UI** → `localStorage` keys alongside the active save flow.
- Load path migrates older save shapes in `loadGameStateFromLocalStorage`.

**Bridge sim ↔ battle:** `src/lib/sim/ongoing-battle.ts` sets `gs.ongoingBattle`, calls `initBattle`, and on finish records league/crafting/narration then clears the bridge. `Main.svelte` switches views off that flag + `bs.turn`.

## Sim (world)

Typical flow:

1. Time / place → `scene.ts` builds the current scene (narration, events, actions).
2. Player picks an **action** → `sim/actions/` (`_actions.ts` dispatch).
3. Events fire from catalogs → `sim/events.ts` + **effects** in `sim/effects/` (`_effects.ts` + `EventEffectType`). Legendary quests fire the same way from `sim/legendaries.ts`, but only for cards already in `gs.legendaryCards`.
4. Actions/effects mutate `gs`; narration goes through `narration.ts`.

Important folders:

| Path | Use |
| --- | --- |
| `sim/actions/` | Player verbs (move, socialize, craft, match, trade, …) |
| `sim/effects/` | Event outcome mutators (gold, relations, story tags, start match, …) |
| `sim/cards/` | Crafting, flavors, NPC card templates, budgets, creation |
| `sim/scene.ts` / `scene-director.ts` | Scene assembly and multi-step direction |
| `sim/events.ts` | Event template catalog, triggers, working set / progress |
| `sim/legendaries.ts` | Legendary catalog, activate, quest triggers, reward choices |
| `sim/chat-topics.ts` | Conversation topic runtime |
| `sim/init.ts` | Default `GameState` + new-game init |

**Do not** put battle combat rules here. Starting a match belongs in sim (`actions/match`, `effects/match`, `ongoing-battle`); resolving attacks belongs in `battle/`.

## Battle (TCG)

| Path | Use |
| --- | --- |
| `battle/init.ts` | Build `bs` from decks/collections |
| `battle/turn.ts`, `combat.ts`, `move.ts`, `spell.ts` | Core loop |
| `battle/ability.ts`, `effects/` | Card ability templates / primers / labels |
| `battle/ai/` | Search-based AI (+ worker); fixtures under `ai/fixtures/` |
| `battle/target.ts`, `boards.ts`, `unit.ts` | Targeting and board units |

Card **templates** are shared model types in `_model/model-battle.ts`; sim owns collection/crafting progression, battle owns in-fight instances.

## UI

| Path | Use |
| --- | --- |
| `ui/sim/` | Book (left) + data panel (right); Scene, crafting overlays, character |
| `ui/battle/` | Board, hand, units, prompts |
| `ui/cards/` | Shared card presentations |
| `ui/_helpers/`, `_keybinds/`, `_transitions/` | Cross-cutting UI utilities |
| `app.css` | Global tokens (brass/gold, fonts, surfaces) |

Sim chrome follows `.cursor/rules/ui-design-system.mdc` (parchment book left, dark data right, walnut table). Prefer existing textures and CSS variables; load assets through path helpers, not hardcoded `/assets/...`.

Use **Svelte 5** runes (`$state`, `$derived`, `$effect`, `$props`, `onclick`).

## Data vs code

| Content | Where | Notes |
| --- | --- | --- |
| Event prose + structure (source) | `src/data/sim/events/**/*.md` | Compile into JSON via create-sim-event skill |
| Event runtime catalog | `src/data/sim/events.json` | Merged with enabled mods at runtime |
| Places / regions | `src/data/sim/places.ts` | Merged into `gs` on load |
| NPCs | `src/data/npcs.ts` + `npc_cards/`, `npc_decks/` | |
| Chat topics | `src/data/sim/chat_topics/` | |
| Artifacts | `src/data/sim/artifacts/` | |
| Flavor templates | `src/data/sim/card_flavor_templates.json` | |
| Legendary cards / quests | `src/data/sim/legendaries/*.json` | Loaded like NPC cards; activated into `gs.legendaryCards` |
| Color pie / base decks | `src/data/color-pie.json`, `base-deck.ts` | |

Local **mods** (`mods/<id>/events.json`, `images/...`): not in git; discovered via `/api/mods` in dev or `mods/index.json` in static builds. Toggle in settings (`disabledMods`).

## Dev tools

- `src/tools/*` — in-app editors (event builder, card builder, flavor browser, NPC cards), selected via `UiView` in `App.svelte`.
- `/ff <day>` — dev console. Plays the sim forward to that day (`src/lib/sim/fast-forward.ts`): first event option, one league match a day (random result), conjure with no materials. Skips enchanting and empty-period travel.
- Vite middleware in `vite.config.ts` + `vite/mods.ts` — mods manifest, event save APIs, image resolution.

## Start here for common tasks

| Task | Start |
| --- | --- |
| New player action | `sim/actions/` + wire in `_actions.ts` / action templates |
| New event outcome effect | `sim/effects/` + `EventEffectType` in `enums-sim.ts` — skill: `create-sim-effect` |
| New / sync story event | Markdown under `data/sim/events/` → `events.json` — skill: `create-sim-event` |
| Battle ability / combat change | `battle/` + `battle/effects/`; types in `model-battle.ts` |
| Battle AI behavior | `battle/ai/` — skill: `explain-ai-play` for “why did it…” |
| Sim screen / data panel UI | `ui/sim/` (Scene, SceneActions, SimData, Character) |
| Battle screen UI | `ui/battle/` |
| Card presentation | `ui/cards/` (+ battle `Card.svelte` for in-fight) |
| Fill flavor gaps | skill: `complete-flavors` |
| Card template from a description | skill: `create-card`; JSON is `serializeCard` in `src/tools/card-builder/model.ts` |
| Types for a feature | `_model/model-sim.ts` or `model-battle.ts` (+ enums) |
| Persist / migrate save fields | `_state/main.svelte.ts` load path + `defaultGameState` |
| Legendary cards / quests | `sim/legendaries.ts` + `data/sim/legendaries/` |
| Assets / icons | `public/assets/images/...` + `_utils/asset-paths.ts` |

## Agent guidance index

| File | Purpose |
| --- | --- |
| `AGENTS.md` | Always-on pointers |
| `.cursor/rules/ui-design-system.mdc` | Sim UI visual system |
| `.cursorrules` | Svelte 5 syntax preferences |
| `.cursor/skills/*` | Repeatable workflows (cards, events, effects, flavors, AI play) |
| `src/doc/writing/`, `npc/`, `world/`, `game_rules/` | Narrative and design intent |
| `src/doc/ui/*.png` | Visual references for sim/battle chrome |

Keep this file short. When architecture changes, update the relevant section here rather than adding parallel docs.
