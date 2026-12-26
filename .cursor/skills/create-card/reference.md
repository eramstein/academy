# Card template reference

Values below are the ones `serializeCard` in `src/tools/card-builder/model.ts` writes.
Argument keys are listed in builder order. Omit a key marked default when the value is that default.

## Enums

**type:** `unit` | `spell` | `land`

**color:** `red` | `blue` | `green` | `black` — letters R U G B

**unitTypes:** `mushroom` `beast` `human` `dwarf` `giant` `elemental` `spirit` `dragon` `demon` `halfing` `plant` `construct` `building` `undead` `elf` `greenskin` `insect` `monster`

**counters:** `growth` `decay` `energy` `rage`

**statuses** (`applyUnitStatus`, `removeUnitStatus`, and range `hasStatus`): `mezz` `stun` `root` `daze` `vulnerable`. `removeUnitStatus` and range `hasStatus` also accept `poison`; `hasStatus` also accepts `any`.

**keywords** (boolean): `ranged` `haste` `moveAndAttack` `trample` `zerk` `cleave` `lance` `flying` `immobile` `armorPiercing`

**keywords** (number): `armor` `resist` `poisonous` `regeneration`

**trigger type:** `Static` `Activated` `Before Damage` `After Combat` `After Moving` `Before Moving` `On Death` `On Deploy` `On Turn Start` `On Reach` `On Card Drawn` `On Land Destroyed`

**trigger params** (`fromTriggerParam`): `attacker` `defender` `mover` `unit`

**dynamicValue** string, or `{ "value": "<string>", "args": { "unitType": "<unit type>", "adjacent": true } }` when a count is limited to a type and/or adjacency (`units`, `allied units`, `ennemy units` read `args.unitType`; `units` also reads `args.adjacent`):

| String | Counts |
| --- | --- |
| `units` | units in play |
| `units in graveyards` | unit cards in both graveyards |
| `ennemy units` | opponent's units |
| `buildings` | units of type building |
| `units with status` | units that have any status |
| `energy counters` | energy counters on your units |
| `rage counters` | rage counters on all units |
| `turns` | battle turn, halved and rounded up |
| `cards in hand` | your hand size |
| `allied units` | your units |
| `max health` | this unit's max health |
| `retaliate` | this unit's retaliate |

**targets[].type** (always include `count`, default 1):

| User says | `type` |
| --- | --- |
| this permanent | `self` |
| a unit | `unit` |
| an enemy unit | `unit_ennemies` |
| an ally unit | `unit_allies` |
| a cell | `cell` |
| an allied cell | `cell_ally` |
| an enemy cell | `cell_enemy` |
| an empty cell | `cell_empty` |
| a card in hand | `hand_card` |
| a card in the graveyard | `graveyard_card` |
| a card in the deck | `deck_card` |
| a land | `land` |
| a player | `player` |

**range** (trigger or effect): flags `all` `self` `addSelf` `excludeSelf` `allies` `ennemies` `adjacent` `sameRow` `sameColumn` `inFrontOf` (each `true`), plus `unitType`, `hasKeyword` (a keyword key), `hasStatus`, `color` (`red` | `blue` | `green` | `black`).

## Effects

Shared optional tails, included in the order shown on each row:

- `range` — who is affected, relative to the source (or to the chosen target, which is then filtered)
- `fromTriggerParam` — one trigger param; replaces range and targets
- `dynamicValue` — multiplies the numeric amount

| `name` | Args |
| --- | --- |
| `reanimate` | none. Targets: a graveyard unit, then a cell. Leave one out to choose it at random. |
| `damagePlayer` | `damage` (default 1). `opposingPlayer` default **true**, omit when true; `false` hits the caster. |
| `damageLand` | `damage` |
| `damageUnit` | `damage`, `range`, `fromTriggerParam`, `dynamicValue`, `randomTargets` |
| `healUnit` | `health`, `range` |
| `addCounters` | `counterType` (default `growth`), `counterValue` (default 1), `range`, `fromTriggerParam`, `dynamicValue`, `valueIsMultiplier` (default false, omit), `randomTargets` |
| `staticStats` | `power`, `maxHealth`, `retaliate` (each optional; omit the ones not mentioned), `range`, `dynamicValue`, `fromTriggerParam`. Adds to current stats. |
| `staticKeyword` | `abilityName` (required string), `keyword`, `keyWordValue` (numeric keywords), `range`, `reset` (default **true**, omit; `false` stacks), `fromTriggerParam` |
| `temporaryEffect` | `effect` (keyword keys plus `power` / `retaliate`), `range`. Lasts until end of turn. |
| `untapPlayer` | none |
| `incrementColor` | `color` (default `red`) |
| `applyUnitStatus` | `statusType` (default `mezz`), `duration` (default 1), `range`, `fromTriggerParam` |
| `removeUnitStatus` | `statusType` (omit to remove every status, including `poison`), `duration` (omit to clear fully; otherwise subtract that many turns), `range`, `fromTriggerParam` |
| `summon` | `summonedUnit` (a full unit template: id, name, imageFileName, cost, colors, type `unit`, power, maxHealth, retaliate, plus keywords / unitTypes / abilities when it has them), `isRespawn` (default false, omit; true summons at this permanent's position), `randomPositions` |
| `darkRitual` | `effect`: `damage` or `heal` (default `damage`). Targets: the sacrificed unit, then the unit that is damaged or healed. |
| `transferCounters` | `counterType` |
| `transformCounters` | `fromCounterType`, `toCounterType`, `range` |
| `drawCard` | `cardCount` (default 1) |
| `destroyUnit` | `range` |
| `bounceUnit` | `range` |
| `fortifyLand` | `amount` |
| `refreshUnit` | `range` |
| `forceMoveUnit` | none. Targets: a unit, then a cell. |
| `controlUnit` | none. Targets: a unit, then a cell. |
| `swapUnits` | none. Target two units on the same side (`count` 2). |
| `fight` | `mutual` (default **true**, omit; `false` means only the target fights the source), `sameSidePossible` (default false), `targetInFront` (default false). One target fights the source; `count` 2 makes the two chosen units fight. |
| `cycleCards` | none. Targets are the cards to cycle. `count` is how many are drawn, then discarded. |
| `tutorCard` | none. Target a card in the deck. |
| `regrowCard` | none. Target a card in the graveyard. |
| `putToDeckBottom` | none. Target a card, or leave targets empty to put this card on the bottom. |
| `addMana` | `amount` |
| `manaSink` | `amount`. `opposingPlayer` default **true**, omit when true; `false` sinks the caster. |
| `reshuffleGraveyard` | none |
| `reshuffleHand` | none |
| `recycleCard` | none. Targets are graveyard cards shuffled into the deck. |
| `cloneUnit` | none. Targets: a unit. This permanent becomes a copy of it. |
| `combine` | `effectTemplates`: `[{ "name", "args" }, …]` in order. They share this action's targets. |
| `useEnergy` | `effectTemplate` (inner effect name), `energyUsedForArgs` (which numeric arg the spent energy fills), `energyCost` (omit to spend all), `otherArgs` (the inner effect's other args — do not repeat the filled key). |

`combine` steps and `useEnergy.otherArgs` use the same arg rules. Do not nest `combine` or `useEnergy` inside either.
