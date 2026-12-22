---
name: create-card
description: >-
  Compiles a natural-language card description into CardTemplate JSON identical
  to the card builder (src/tools/card-builder serializeCard). Use when the user
  asks to create, draft, or write a card, card template, or card JSON, or
  describes a card with shorthand such as CC mana cost, color pips (G U B R),
  X/Y/Z stats, pools, unit types, or triggers.
---

# Create a card template

Emit one card object: the JSON `serializeCard` writes in `src/tools/card-builder/model.ts`.
Pretty-print with a 2-space indent. The object is the whole reply unless the user also asks
to file it.

Closed vocabularies and every effect's argument keys are in [reference.md](reference.md).
Read it before emitting an effect that is not `addCounters`, `staticStats`, `staticKeyword`,
`temporaryEffect`, `damageUnit`, `drawCard`, or `summon`. If a key is still unclear, copy
`EFFECT_FIELDS` in `src/tools/card-builder/model.ts` or a neighbor in `src/data/sim/npc_cards/`.
Do not invent keys.

## Shorthand

The user writes mechanics in a compact line. These phrases are exact:

- mana cost is "CC", e.g. 2CC is cost: 2
- colors are G (green) U (blue) B (black) R (red)
- X/Y/Z represents unit stats (power/retaliate/health)

Also accept `cost 2`, `2 mana`, `3 green`, and a run of the same letter (`GGG` = 3 green).
Color count is the number glued to the letter. Several colors stay in the order written
(`2B 2U` → black 2, then blue 2). JSON stat order is `power`, `maxHealth`, `retaliate`, which is
not the X/Y/Z order: `1/0/6` is power 1, retaliate 0, maxHealth 6.

| Phrase | Field |
| --- | --- |
| a unit-type word (`beast`, `elemental`, `halfing`, …) | `unitTypes` array, spoken order. Spelling is the enum value (`halfing`, not halfling). |
| `pools molly event` / `pool emma, base` | `poolKeys`, split on commas or spaces, spoken order |
| `flying`, `haste`, `armor 1`, `2 poisonous` | printed `keywords` (see below) |
| `spell` | `type: "spell"` |
| `land` | `type: "land"` |

A cast effect with no `X/Y/Z` and no unit type is a spell. A land word is a land. Otherwise the card is a unit.

Printed stats that the user leaves out: power 1, retaliate 0, maxHealth 1 (the builder defaults).
When an **On Deploy** `staticStats` is meant to be the whole stat ("set to", "equal to" a dynamic
value), print **0** for each replaced stat. `staticStats` adds; a base of 0 makes the bonus the
entire value. `+1 power` on a trigger is the ability, not the printed stat.

## Identity

- `name` is the display name the user gives (`called`, `named`, or a name beside the shorthand). Keep their capitalization.
- `id` and `imageFileName` are the slug of `name` unless the user gives an id (a token before `:`, or `id molly_just_a_rabbit`). Both fields are that same string.
- Slug: trim, lowercase, strip apostrophes, turn every other non-alphanumeric run into `_`, strip leading and trailing `_`. `Nature's Revolt` → `natures_revolt`.
- No name and no id: ask once. Do not invent a title.

## Shape

Field order matches the builder. Omit a key when its section says the value is empty.

```json
{
  "id": "slug",
  "name": "Display Name",
  "imageFileName": "slug",
  "cost": 2,
  "colors": [{ "color": "green", "count": 3 }],
  "poolKeys": ["molly", "event"],
  "type": "unit",
  "power": 0,
  "maxHealth": 1,
  "retaliate": 0,
  "keywords": { "flying": true, "armor": 1 },
  "unitTypes": ["beast"],
  "abilities": []
}
```

- `colors` is always present (use `[]` when the card has none). Drop a color whose count is 0.
- Omit `poolKeys`, `keywords`, `unitTypes`, and `abilities` when empty.
- Unit: always `power`, `maxHealth`, `retaliate`.
- Spell: `actions` instead of the unit body. No power, health, keywords, or unit types.
- Land: `health`, then `retaliate` only when the user states it, then `abilities`, then `ruinsAbilities`. Omit either ability array when empty.

Keywords: booleans are `true` (`ranged`, `haste`, `moveAndAttack`, `trample`, `zerk`, `cleave`,
`lance`, `flying`, `immobile`, `armorPiercing`). Numbers are `armor`, `resist`, `poisonous`,
`regeneration` (0 is allowed). "Armor piercing" → `armorPiercing`. "Move and attack" → `moveAndAttack`.
A keyword the card **has** is printed. A keyword it **gains** later is `staticKeyword` or `temporaryEffect`.

## Abilities

```json
{
  "trigger": { "type": "On Death", "range": { "allies": true } },
  "actions": [
    { "effect": { "name": "staticStats", "args": { "power": 1, "retaliate": 1 } } }
  ]
}
```

`cost` and `exhausts` follow `actions`, and only when used. `exhausts: true` is a tap / exhaust
activation. `cost` on the ability is mana spent to activate it; `CC` is the card's own cost.

Trigger `type` strings (spaces and capitals are significant):

| User says | `type` |
| --- | --- |
| before it takes damage / before damage | `Before Damage` |
| after combat / after it fights | `After Combat` |
| after it moves | `After Moving` |
| before it moves | `Before Moving` |
| dies / on death | `On Death` |
| on deploy / enters / when played | `On Deploy` |
| at the start of the turn | `On Turn Start` |
| on reach / when it reaches the opponent | `On Reach` |
| when a card is drawn | `On Card Drawn` |
| when a land is destroyed | `On Land Destroyed` |
| activated, `{2}:`, exhaust to | `Activated` |
| while / as long as | `Static` |

`Static` may include `staticRecompute`: an array of those trigger strings. Omit it to recompute on every trigger.

**Trigger `range` chooses whether the ability fires** (who did the thing), relative to this permanent.
**Effect `range` chooses who the effect hits.** **`targets` is a player choice** at cast or activation.
**`fromTriggerParam`** (`attacker`, `defender`, `mover`, `unit`) points the effect at the unit in the trigger payload.

| User says | Where it goes |
| --- | --- |
| it / this / itself | trigger `range: { "self": true }` |
| an ally dies, an ally moves | trigger `range: { "allies": true }` |
| another ally | `allies` + `excludeSelf` |
| an enemy | `ennemies` (two n's) |
| a plant is deployed | trigger `range: { "unitType": "plant" }` |
| any unit / whenever a unit | trigger `range: { "all": true }` |
| it gets +1 / add counters (no other recipient) | no effect range; the source unit is the implicit target |
| allied beasts in the same row | effect `range` |
| target an enemy unit | `targets: [{ "type": "unit_ennemies", "count": 1 }]` |
| the defender (after combat) | `fromTriggerParam: "defender"` |

Spell and activated effects that name a chosen object need `targets`. A ranged "all enemies" effect has an effect `range` and no `targets`. Two effects that share one chosen target are one `combine` action. Two effects with different recipients are two actions (buff armored units, and also draw a card).

Range flags, any combination: `all`, `self`, `addSelf`, `excludeSelf`, `allies`, `ennemies`, `adjacent`, `sameRow`, `sameColumn`, `inFrontOf`, plus `unitType`, `hasKeyword`, `hasStatus` (`any`, `poison`, `mezz`, `root`, `stun`, `daze`, `vulnerable`), `color` (`red`, `blue`, `green`, `black`).

Leave out an argument that equals the builder default: `damagePlayer.opposingPlayer` true (opponent), `fight.mutual` true, `staticKeyword.reset` true, `addCounters.valueIsMultiplier` false, `summon.isRespawn` false. Emit the flag only when the card differs (`opposingPlayer: false` damages the controller).

`staticKeyword` always has `abilityName` (camelCase, unique on the card, usually the id) and `keyword`. Numeric keywords also have `keyWordValue` (capital W).

`temporaryEffect` is "this turn" / "until end of turn". Its `effect` object holds the same keyword keys plus `power` and `retaliate`.

Dynamic values, exact strings: `cards in hand`, `units`, `units in graveyards`, `ennemy units`, `buildings`, `units with status`, `energy counters`, `rage counters`, `turns`, `allied units`, `max health`, `retaliate`. A type filter is an object: `{ "value": "allied units", "args": { "unitType": "plant" } }`. The written number is multiplied by that value (`power: 1` + `cards in hand` → +1 per card).

## Examples

Shorthand below is the mechanics line. `id` is the label; `name` is the display name given with the request.

**molly_just_a_rabbit**, name `Just a Rabbit`. `beast 0/0/1 2CC 3G, before it takes damage: add 4 growth counters. pools molly event`

```json
{
  "id": "molly_just_a_rabbit",
  "name": "Just a Rabbit",
  "imageFileName": "molly_just_a_rabbit",
  "cost": 2,
  "colors": [{ "color": "green", "count": 3 }],
  "poolKeys": ["molly", "event"],
  "type": "unit",
  "power": 0,
  "maxHealth": 1,
  "retaliate": 0,
  "unitTypes": ["beast"],
  "abilities": [
    {
      "trigger": { "type": "Before Damage", "range": { "self": true } },
      "actions": [
        {
          "effect": {
            "name": "addCounters",
            "args": { "counterType": "growth", "counterValue": 4 }
          }
        }
      ]
    }
  ]
}
```

**muse**, name `Muse`. `elemental 7CC 3U, on deploy its power and health is set to the number of cards in hand. pools emma base`

```json
{
  "id": "muse",
  "name": "Muse",
  "imageFileName": "muse",
  "cost": 7,
  "colors": [{ "color": "blue", "count": 3 }],
  "poolKeys": ["emma", "base"],
  "type": "unit",
  "power": 0,
  "maxHealth": 0,
  "retaliate": 0,
  "unitTypes": ["elemental"],
  "abilities": [
    {
      "trigger": { "type": "On Deploy", "range": { "self": true } },
      "actions": [
        {
          "effect": {
            "name": "staticStats",
            "args": { "power": 1, "maxHealth": 1, "dynamicValue": "cards in hand" }
          }
        }
      ]
    }
  ]
}
```

**the_rearguard**, name `the_rearguard`. `2CC 2B, 1/0/6, pools ousmane base, when an ally dies it gets +1 power +1 retaliate`

```json
{
  "id": "the_rearguard",
  "name": "the_rearguard",
  "imageFileName": "the_rearguard",
  "cost": 2,
  "colors": [{ "color": "black", "count": 2 }],
  "poolKeys": ["ousmane", "base"],
  "type": "unit",
  "power": 1,
  "maxHealth": 6,
  "retaliate": 0,
  "abilities": [
    {
      "trigger": { "type": "On Death", "range": { "allies": true } },
      "actions": [
        {
          "effect": {
            "name": "staticStats",
            "args": { "power": 1, "retaliate": 1 }
          }
        }
      ]
    }
  ]
}
```

## Filing

When the user asks to add the card, append the object to `src/data/sim/npc_cards/<file>.json`.
Pick the file by the pool key that matches a filename (`molly`, `emma`, `ousmane`, `the-dude`,
`administrator`), else the file they name. Keep the existing array and indent. Skip the write
when that `id` is already present, and say so.

## Check before returning

- Trigger strings, effect names, target `type` values, and dynamic-value strings match [reference.md](reference.md).
- Range uses `ennemies`. Counters are `growth`, `decay`, `energy`, `rage`.
- Argument key order follows the effect's row in the reference (that is the builder's order).
- No empty optional objects, no `rarity`, no comment keys.
- One card object, unless they asked for several (then a JSON array).
