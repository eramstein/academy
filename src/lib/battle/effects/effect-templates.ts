import { CardType, CounterType, isUnitCard, StatusType } from '@/lib/_model';
import type {
  Card,
  EffectArgs,
  Land,
  Position,
  TargetDefinition,
  UnitCard,
  UnitCardTemplate,
  UnitDeployed,
  UnitEndOfTurnEffects,
  UnitKeywords,
  UnitStatuses,
} from '@/lib/_model/model-battle';
import { bs } from '@/lib/_state';
import { getRandomFromArray } from '@/lib/_utils/random';
import {
  addCounters,
  addMana,
  addStaticKeyword,
  applyTemporaryEffect,
  applyUnitStatus,
  bounceUnit,
  clearUnitStaticAbilities,
  controlUnit,
  damagePlayer,
  damageUnit,
  destroyUnit,
  discard,
  drawCard,
  getClosestEnnemyInRow,
  getEmptyCells,
  getOpposingPlayer,
  getRandomEmptyAlliedCells,
  healUnit,
  incrementColor,
  makeUnit,
  putToDeckBottom,
  refreshUnit,
  removeCounters,
  removeUnitStatus,
  shuffleDeck,
  summonUnit,
  tutorCard,
  untapPlayer,
} from '@/lib/battle';
import { fightUnit } from '../combat';
import { getAllGraveyardsUnits, reanimate, recycleCard, regrowCard } from '../graveyard';
import { damageLand, fortifyLand } from '../land';
import { forceMoveUnit } from '../move';
import { soundManager } from '../sound';
import { type DynamicValueConfig, resolveDynamicValue } from './dynamic-values';
import {
  affectedPhrase,
  countedCards,
  describeAmount,
  describeTemporaryBonus,
  getsClause,
  isPluralTarget,
  joinList,
  magnitudeLabel,
  sentence,
  statFragment,
  targetNoun,
  words,
} from './effect-labels';
import { DataEffectPrimers } from './effect-primers';
import { getUnitFromTriggerParam, getUnitsInRange, type UnitFilterArgs } from './unit-filters';

export const DataEffectTemplates: Record<
  string,
  (args: any) => { fn: (p: EffectArgs) => void; label: (targets: TargetDefinition[]) => string }
> = {
  ...DataEffectPrimers,
  reanimate: () => ({
    fn: ({ unit, player, targets }) => {
      const playerId = player?.id ?? unit?.ownerPlayerId;
      const isPlayer = playerId === 0;
      const reanimatedUnit = (targets[0]?.[0] ||
        getRandomFromArray(getAllGraveyardsUnits())) as UnitCard;
      const position = (targets[1]?.[0] || getRandomFromArray(getEmptyCells(isPlayer))) as Position;
      if (reanimatedUnit && position && isUnitCard(reanimatedUnit)) {
        reanimate(reanimatedUnit, position);
      }
    },
    label: (targets: TargetDefinition[]) => {
      const unit = targets[0] ? targetNoun(targets[0]) : 'a random graveyard unit';
      const cell = targets[1] ? targetNoun(targets[1]) : 'a random empty cell';
      return sentence(`Reanimate ${unit} onto ${cell}`);
    },
  }),
  damagePlayer: ({
    damage,
    opposingPlayer = true,
  }: {
    damage: number;
    opposingPlayer?: boolean;
  }) => ({
    fn: ({ unit, player }) => {
      const targetPlayer = opposingPlayer
        ? getOpposingPlayer(player?.id ?? unit?.ownerPlayerId ?? 1)
        : player;
      console.log('damagePlayer', opposingPlayer, targetPlayer);
      damagePlayer(targetPlayer, damage);
    },
    label: () => {
      const described = describeAmount(damage);
      const amount = magnitudeLabel(described);
      const who = opposingPlayer ? 'your opponent' : 'yourself';
      if (described.number !== undefined && described.number < 0) {
        return sentence(
          opposingPlayer ? `Heal your opponent for ${amount}` : `Heal yourself for ${amount}`
        );
      }
      if (described.equalTo) {
        return sentence(`Deal damage ${described.equalTo} to ${who}`);
      }
      return sentence(`Deal ${amount} damage to ${who}`);
    },
  }),
  damageLand: ({ damage }: { damage: number }) => ({
    fn: ({ targets }) => {
      targets.forEach((t) => {
        t.forEach((l) => {
          damageLand(l as unknown as Land, damage);
        });
      });
    },
    label: (targets: TargetDefinition[]) => {
      const land = targets[0] ? targetNoun(targets[0]) : 'target land';
      const described = describeAmount(damage);
      if (described.equalTo) {
        return sentence(`Deal damage ${described.equalTo} to ${land}`);
      }
      return sentence(`Deal ${magnitudeLabel(described)} damage to ${land}`);
    },
  }),
  damageUnit: ({
    damage,
    range,
    fromTriggerParam,
    dynamicValue,
    randomTargets,
  }: {
    damage: number;
    range?: UnitFilterArgs;
    fromTriggerParam?: string;
    dynamicValue?: DynamicValueConfig;
    randomTargets?: number;
  }) => ({
    fn: ({ targets, unit, land, player, triggerParams }) => {
      const value = dynamicValue
        ? resolveDynamicValue(dynamicValue, { unit, player }) * damage
        : damage;
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      let unitsInRange = [];
      if (fromTriggerParam) {
        unitsInRange = getUnitFromTriggerParam(triggerParams, fromTriggerParam);
      } else {
        unitsInRange = getUnitsInRange(targets as UnitDeployed[][], range, sourcePermanent, player);
      }
      if (randomTargets) {
        const randomUnits = [];
        for (let i = 0; i < randomTargets; i++) {
          randomUnits.push(getRandomFromArray(unitsInRange));
        }
        unitsInRange = randomUnits;
      }
      unitsInRange.forEach((u) => {
        damageUnit(u, value);
      });
      soundManager.playDamageSound();
    },
    label: (targets: TargetDefinition[]) => {
      const described = describeAmount(damage, dynamicValue);
      const amount = magnitudeLabel(described);
      const affected = affectedPhrase(targets, { fromTriggerParam, range, randomTargets });
      const dealt = described.number !== undefined ? String(described.number) : amount;
      if (affected.self) {
        if (described.equalTo) {
          return sentence(`This unit takes damage ${described.equalTo}`);
        }
        return sentence(`This unit takes ${dealt} damage`);
      }
      if (described.equalTo) {
        return sentence(
          affected.phrase
            ? `Deal damage ${described.equalTo} to ${affected.phrase}`
            : `Deal damage ${described.equalTo}`
        );
      }
      return sentence(
        affected.phrase ? `Deal ${dealt} damage to ${affected.phrase}` : `Deal ${dealt} damage`
      );
    },
  }),
  healUnit: ({ health, range }: { health: number; range?: UnitFilterArgs }) => ({
    fn: ({ targets, unit, land, player }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = getUnitsInRange(
        targets as UnitDeployed[][],
        range,
        sourcePermanent,
        player
      );
      unitsInRange.forEach((u) => {
        healUnit(u, health);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const described = describeAmount(health);
      const amount = magnitudeLabel(described);
      const affected = affectedPhrase(targets, { range });
      const healthText = described.equalTo ? `health ${described.equalTo}` : `${amount} health`;
      if (affected.self) {
        return sentence(`Restore ${healthText} to this unit`);
      }
      return sentence(
        affected.phrase ? `Restore ${healthText} to ${affected.phrase}` : `Restore ${healthText}`
      );
    },
  }),
  addCounters: ({
    counterType = CounterType.Growth,
    counterValue = 1,
    range,
    fromTriggerParam,
    dynamicValue,
    valueIsMultiplier = false,
    randomTargets,
  }: {
    counterType: CounterType;
    counterValue: number;
    range?: UnitFilterArgs;
    fromTriggerParam?: string;
    dynamicValue?: DynamicValueConfig;
    valueIsMultiplier?: boolean;
    randomTargets?: number;
  }) => ({
    fn: ({ unit, land, targets, player, triggerParams }) => {
      const value = dynamicValue
        ? resolveDynamicValue(dynamicValue, { unit, player }) * counterValue
        : counterValue;
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      let unitsInRange = fromTriggerParam
        ? getUnitFromTriggerParam(triggerParams, fromTriggerParam)
        : getUnitsInRange(targets as UnitDeployed[][], range, sourcePermanent, player);
      if (randomTargets) {
        const randomUnits = [];
        for (let i = 0; i < randomTargets; i++) {
          if (unitsInRange.length === 0) {
            break;
          }
          randomUnits.push(getRandomFromArray(unitsInRange));
        }
        unitsInRange = randomUnits;
      }
      unitsInRange.forEach((u: UnitDeployed) => {
        const count = valueIsMultiplier ? (value - 1) * (u.counters[counterType] ?? 0) : value;
        addCounters(u, counterType, count);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const described = describeAmount(counterValue, dynamicValue);
      const affected = affectedPhrase(targets, { fromTriggerParam, range, randomTargets });
      const counter = `${counterType} counter`;
      if (valueIsMultiplier) {
        const factor = described.equalTo
          ? described.equalTo.replace(/^equal to /, '')
          : String(described.number ?? counterValue);
        const body = affected.self
          ? `Multiply this unit's ${counter}s by ${factor}`
          : affected.phrase
            ? `Multiply ${counter}s on ${affected.phrase} by ${factor}`
            : `Multiply ${counter}s by ${factor}`;
        return sentence(body);
      }
      const plural = described.equalTo || described.number !== 1;
      const counters = `${counter}${plural ? 's' : ''}`;
      const amount = described.equalTo
        ? `${counters} ${described.equalTo}`
        : `${described.number ?? counterValue} ${counters}`;
      if (affected.self) {
        return sentence(`This unit gets ${amount}`);
      }
      return sentence(affected.phrase ? `Add ${amount} to ${affected.phrase}` : `Add ${amount}`);
    },
  }),
  staticStats: ({
    power,
    maxHealth,
    retaliate,
    range,
    dynamicValue,
    fromTriggerParam,
  }: {
    power?: number;
    maxHealth?: number;
    retaliate?: number;
    range?: UnitFilterArgs;
    dynamicValue?: DynamicValueConfig;
    fromTriggerParam?: string;
  }) => ({
    fn: ({ unit, land, targets, player, triggerParams }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const scale = dynamicValue ? resolveDynamicValue(dynamicValue, { unit, player }) : 1;
      const effectivePower = dynamicValue ? scale * (power ?? 0) : power;
      const effectiveMaxHealth = dynamicValue ? scale * (maxHealth ?? 0) : maxHealth;
      const effectiveRetaliate = dynamicValue ? scale * (retaliate ?? 0) : retaliate;
      const unitsInRange = fromTriggerParam
        ? getUnitFromTriggerParam(triggerParams, fromTriggerParam)
        : getUnitsInRange(targets as UnitDeployed[][], range, sourcePermanent, player);
      unitsInRange.forEach((u) => {
        if (effectivePower) {
          u.power += effectivePower;
        }
        if (effectiveMaxHealth) {
          u.maxHealth += effectiveMaxHealth;
          u.health += effectiveMaxHealth;
        }
        if (effectiveRetaliate) {
          u.retaliate += effectiveRetaliate;
        }
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { fromTriggerParam, range });
      const parts = [
        statFragment('power', power, dynamicValue),
        statFragment('health', maxHealth, dynamicValue),
        statFragment('retaliate', retaliate, dynamicValue),
      ].filter((part): part is string => !!part);
      const change = parts.length > 0 ? joinList(parts) : 'no stats';
      return sentence(getsClause(affected.phrase, change, affected.self));
    },
  }),
  staticKeyword: ({
    abilityName,
    keyword,
    keyWordValue,
    range,
    reset = true,
    fromTriggerParam,
  }: {
    abilityName: string;
    keyword: keyof UnitKeywords;
    keyWordValue?: number;
    range?: UnitFilterArgs;
    reset?: boolean;
    fromTriggerParam?: string;
  }) => ({
    fn: ({ unit, land, targets, player, triggerParams }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = fromTriggerParam
        ? getUnitFromTriggerParam(triggerParams, fromTriggerParam)
        : getUnitsInRange(targets as UnitDeployed[][], range, sourcePermanent, player);
      const keywordDef = { key: keyword, value: keyWordValue ?? true };
      // Death triggers must stick: the source is removed right after On Death.
      const permanent = Boolean(unit?.isDying);
      if ((unit || land) && reset && !permanent) {
        clearUnitStaticAbilities(sourcePermanent, abilityName);
      }
      unitsInRange.forEach((u) => {
        addStaticKeyword(u, keywordDef, permanent, abilityName, sourcePermanent);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { fromTriggerParam, range });
      const name = words(keyword);
      const keywordText =
        typeof keyWordValue === 'number'
          ? `${keyWordValue > 0 ? '+' : ''}${keyWordValue} ${name}`
          : name;
      if (affected.self) {
        return sentence(`This unit gets ${keywordText}`);
      }
      return sentence(
        affected.phrase ? `Give ${keywordText} to ${affected.phrase}` : `Give ${keywordText}`
      );
    },
  }),
  temporaryEffect: ({
    effect,
    range,
    dynamicValue,
    dynamicEffectType,
  }: {
    effect: UnitEndOfTurnEffects;
    range?: UnitFilterArgs;
    dynamicValue?: DynamicValueConfig;
    dynamicEffectType?: keyof UnitEndOfTurnEffects;
  }) => ({
    fn: ({ unit, land, targets, player }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = getUnitsInRange(
        targets as UnitDeployed[][],
        range,
        sourcePermanent,
        player
      );
      unitsInRange.forEach((u) => {
        if (dynamicValue && dynamicEffectType) {
          Object.assign(effect, {
            [dynamicEffectType]: resolveDynamicValue(dynamicValue, { unit: u }),
          });
        }
        applyTemporaryEffect(u, effect);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { range });
      const bonus = describeTemporaryBonus(effect, dynamicValue, dynamicEffectType);
      return sentence(`${getsClause(affected.phrase, bonus, affected.self)} until end of turn`);
    },
  }),
  untapPlayer: () => ({
    fn: ({ player }) => {
      untapPlayer(player);
    },
    label: () => `This player may use their color ability again.`,
  }),
  incrementColor: ({ color }) => ({
    fn: ({ player }) => {
      incrementColor(player, color, 1);
    },
    label: () => sentence(`Add 1 ${color} mana`),
  }),
  applyUnitStatus: ({
    statusType,
    duration,
    range,
    fromTriggerParam,
  }: {
    statusType: StatusType;
    duration: number;
    range?: UnitFilterArgs;
    fromTriggerParam?: string;
  }) => ({
    fn: ({ targets, player, unit, land, triggerParams }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = fromTriggerParam
        ? getUnitFromTriggerParam(triggerParams, fromTriggerParam)
        : getUnitsInRange(targets as UnitDeployed[][], range, sourcePermanent, player);
      unitsInRange.forEach((u) => {
        if (u.statuses) {
          applyUnitStatus(u, statusType, duration);
        }
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { fromTriggerParam, range });
      const turns = `${duration} turn${Number(duration) === 1 ? '' : 's'}`;
      if (affected.self) {
        return sentence(`Apply ${statusType} to this unit for ${turns}`);
      }
      return sentence(
        affected.phrase
          ? `Apply ${statusType} to ${affected.phrase} for ${turns}`
          : `Apply ${statusType} for ${turns}`
      );
    },
  }),
  removeUnitStatus: ({
    statusType,
    duration,
    range,
    fromTriggerParam,
  }: {
    statusType?: keyof UnitStatuses;
    duration?: number;
    range?: UnitFilterArgs;
    fromTriggerParam?: string;
  } = {}) => ({
    fn: ({ targets, player, unit, land, triggerParams }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = fromTriggerParam
        ? getUnitFromTriggerParam(triggerParams, fromTriggerParam)
        : getUnitsInRange(targets as UnitDeployed[][], range, sourcePermanent, player);
      unitsInRange.forEach((u) => {
        if (u.statuses) {
          removeUnitStatus(u, statusType, duration);
        }
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { fromTriggerParam, range });
      const who = affected.self ? 'this unit' : (affected.phrase ?? 'each unit');
      const statusName = statusType ?? 'all statuses';
      if (duration == null) {
        return sentence(`Remove ${statusName} from ${who}`);
      }
      const turns = `${duration} turn${Number(duration) === 1 ? '' : 's'}`;
      if (statusType) {
        return sentence(`Remove ${turns} of ${statusType} from ${who}`);
      }
      return sentence(`Reduce all statuses on ${who} by ${turns}`);
    },
  }),
  summon: ({
    summonedUnit,
    isRespawn,
    randomPositions,
  }: {
    summonedUnit?: UnitCardTemplate;
    isRespawn?: boolean;
    randomPositions?: number;
  }) => ({
    fn: ({ targets, player, unit }) => {
      const unitTemplate = summonedUnit as UnitCardTemplate;
      const createdUnit = makeUnit(player.id, unitTemplate);
      if (isRespawn && unit) {
        summonUnit(createdUnit, unit.position);
      } else {
        if (randomPositions) {
          const cells = getRandomEmptyAlliedCells(player.isPlayer, randomPositions);
          cells.forEach((cell) => {
            createdUnit.instanceId = crypto.randomUUID();
            summonUnit(createdUnit, cell);
          });
        } else {
          (targets[0] as Position[]).forEach((cell: Position) => {
            createdUnit.instanceId = crypto.randomUUID();
            summonUnit(createdUnit, cell);
          });
        }
      }
    },
    label: (targets: TargetDefinition[]) => {
      const name = summonedUnit?.name ?? 'a unit';
      if (isRespawn) {
        return sentence(`Summon ${name} at this unit's position`);
      }
      const count = typeof randomPositions === 'number' ? randomPositions : randomPositions ? 1 : 0;
      if (count > 0) {
        const cells = count === 1 ? 'a random allied cell' : `${count} random allied cells`;
        return sentence(`Summon ${name} onto ${cells}`);
      }
      const cell = targets[0] ? targetNoun(targets[0]) : 'target cell';
      return sentence(`Summon ${name} onto ${cell}`);
    },
  }),
  darkRitual: ({ effect = 'damage' }: { effect: 'damage' | 'heal' }) => ({
    fn: ({ targets }) => {
      const sacrificedUnit = targets[0][0] as UnitDeployed;
      const targetUnit = targets[1][0] as UnitDeployed;
      const sacrificedHealth = sacrificedUnit.health;
      if (effect === 'damage') {
        damageUnit(targetUnit, sacrificedHealth);
      } else {
        healUnit(targetUnit, sacrificedHealth);
      }
      destroyUnit(sacrificedUnit);
    },
    label: (targets: TargetDefinition[]) => {
      const sacrifice = targets[0] ? targetNoun(targets[0]) : 'a unit';
      const other = targets[1] ? targetNoun(targets[1]) : 'another unit';
      if (effect === 'heal') {
        return sentence(`Sacrifice ${sacrifice} and restore its health to ${other}`);
      }
      return sentence(`Sacrifice ${sacrifice} and deal its health as damage to ${other}`);
    },
  }),
  transferCounters: ({ counterType = CounterType.Growth }: { counterType: CounterType }) => ({
    fn: ({ targets, unit }) => {
      const targetUnit =
        targets[0].length > 0 && targets[0][0] ? (targets[0][0] as UnitDeployed) : unit;
      if (!targetUnit) {
        return;
      }
      let movedCounters = 0;
      bs.units.forEach((u) => {
        if (u.instanceId === targetUnit.instanceId) {
          return;
        }
        const counters = u.counters[counterType] || 0;
        removeCounters(u, counterType, counters);
        movedCounters += counters;
      });
      if (movedCounters > 0) {
        addCounters(targetUnit, counterType, movedCounters);
      }
    },
    label: (targets: TargetDefinition[]) => {
      const dest = targets[0] ? targetNoun(targets[0]) : 'this unit';
      return sentence(`Move all ${counterType} counters from other units onto ${dest}`);
    },
  }),
  transformCounters: ({
    fromCounterType = CounterType.Growth,
    toCounterType = CounterType.Growth,
    range,
  }: {
    fromCounterType: CounterType;
    toCounterType: CounterType;
    range?: UnitFilterArgs;
  }) => ({
    fn: ({ targets, unit, land, player }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = getUnitsInRange(
        targets as UnitDeployed[][],
        range,
        sourcePermanent,
        player
      );
      unitsInRange.forEach((u) => {
        const fromCounters = u.counters[fromCounterType] || 0;
        removeCounters(u, fromCounterType, fromCounters);
        addCounters(u, toCounterType, fromCounters);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { range });
      const where = affected.self ? 'this unit' : (affected.phrase ?? 'each unit');
      return sentence(
        `Convert all ${fromCounterType} counters on ${where} into ${toCounterType} counters`
      );
    },
  }),
  drawCard: ({ cardCount = 1 }) => ({
    fn: ({ player }) => {
      for (let i = 0; i < cardCount; i++) {
        drawCard(player);
      }
    },
    label: () => sentence(`Draw ${countedCards(cardCount)}`),
  }),
  destroyUnit: ({ range }: { range?: UnitFilterArgs }) => ({
    fn: ({ targets, unit, land, player }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = getUnitsInRange(
        targets as UnitDeployed[][],
        range,
        sourcePermanent,
        player
      );
      unitsInRange.forEach((u) => {
        destroyUnit(u);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { range });
      if (affected.self) {
        return sentence('Destroy this unit');
      }
      return sentence(affected.phrase ? `Destroy ${affected.phrase}` : 'Destroy each unit');
    },
  }),
  bounceUnit: ({ range }: { range?: UnitFilterArgs }) => ({
    fn: ({ targets, unit, land, player }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = getUnitsInRange(
        targets as UnitDeployed[][],
        range,
        sourcePermanent,
        player
      );
      unitsInRange
        .filter((u) => !u.isDying)
        .forEach((u) => {
          bounceUnit(u);
        });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { range });
      if (affected.self) {
        return sentence("Return this unit to its owner's hand");
      }
      const owners = isPluralTarget(affected.phrase) ? "their owners' hands" : "its owner's hand";
      return sentence(`Return ${affected.phrase ?? 'each unit'} to ${owners}`);
    },
  }),
  fortifyLand: ({ amount }: { amount: number }) => ({
    fn: ({ targets, unit, land }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const row =
        sourcePermanent?.type === CardType.Unit ? (sourcePermanent?.position as Position).row : 0;
      const targetLand =
        targets[0] && targets[0].length > 0
          ? (targets[0][0] as Land)
          : (bs.players[sourcePermanent.ownerPlayerId].lands[row] as Land);
      fortifyLand(targetLand, amount);
    },
    label: (targets: TargetDefinition[]) => {
      const land = targets[0] ? targetNoun(targets[0]) : 'this land';
      return sentence(`Fortify ${land} by ${amount}`);
    },
  }),
  refreshUnit: ({ range }: { range?: UnitFilterArgs }) => ({
    fn: ({ targets, unit, land, player }) => {
      const sourcePermanent = unit ?? (land as UnitDeployed | Land);
      const unitsInRange = getUnitsInRange(
        targets as UnitDeployed[][],
        range,
        sourcePermanent,
        player
      );
      unitsInRange.forEach((u) => {
        refreshUnit(u);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const affected = affectedPhrase(targets, { range });
      if (affected.self) {
        return sentence('Refresh this unit');
      }
      return sentence(affected.phrase ? `Refresh ${affected.phrase}` : 'Refresh each unit');
    },
  }),
  forceMoveUnit: () => ({
    fn: ({ targets }) => {
      const unit = targets[0][0] as UnitDeployed;
      const position = targets[1][0] as Position;
      forceMoveUnit(unit, position);
    },
    label: (targets: TargetDefinition[]) => {
      const unit = targets[0] ? targetNoun(targets[0]) : 'target unit';
      const cell = targets[1] ? targetNoun(targets[1]) : 'target cell';
      return sentence(`Move ${unit} to ${cell}`);
    },
  }),
  controlUnit: () => ({
    fn: ({ targets }) => {
      const unit = targets[0][0] as UnitDeployed;
      const position = targets[1][0] as Position;
      controlUnit(unit, position);
    },
    label: (targets: TargetDefinition[]) => {
      const unit = targets[0] ? targetNoun(targets[0]) : 'target unit';
      const cell = targets[1] ? targetNoun(targets[1]) : 'target cell';
      return sentence(`Take control of ${unit} and move it to ${cell}`);
    },
  }),
  swapUnits: () => ({
    fn: ({ targets }) => {
      const unit1 = targets[0][0] as UnitDeployed;
      const unit2 = targets[0][1] as UnitDeployed;
      if (!unit1 || !unit2 || unit1.ownerPlayerId !== unit2.ownerPlayerId) {
        return;
      }
      const position1 = unit1.position;
      unit1.position = unit2.position;
      unit2.position = position1;
    },
    label: () => `Swap the positions of two units on the same side.`,
  }),
  fight: ({
    mutual = true,
    sameSidePossible = false,
    targetInFront = false,
  }: {
    mutual?: boolean;
    sameSidePossible?: boolean;
    targetInFront?: boolean;
  }) => ({
    fn: ({ unit, targets }) => {
      const unit1 = (targets[0][1] ? targets[0][0] : unit) as UnitDeployed;
      const unit2 = targetInFront
        ? getClosestEnnemyInRow(unit1)
        : ((targets[0][1] ?? targets[0][0]) as UnitDeployed);
      if (!unit1 || !unit2) {
        return;
      }
      if (!sameSidePossible && unit1.ownerPlayerId === unit2.ownerPlayerId) {
        return;
      }
      fightUnit(unit1, unit2);
      if (mutual) {
        fightUnit(unit2, unit1);
      }
    },
    label: (targets: TargetDefinition[]) => {
      const sideNote = sameSidePossible ? ' Units on the same side can be chosen.' : '';
      if (targetInFront) {
        return mutual
          ? `This unit fights the closest enemy in front.${sideNote}`
          : `This unit attacks the closest enemy in front. That unit does not fight back.${sideNote}`;
      }
      const twoTargets = (targets[0]?.count ?? 0) > 1;
      if (twoTargets) {
        return mutual
          ? `Two target units fight each other.${sideNote}`
          : `The first target unit attacks the second. The second does not fight back.${sideNote}`;
      }
      return mutual
        ? `This unit fights target unit.${sideNote}`
        : `This unit attacks target unit. That unit does not fight back.${sideNote}`;
    },
  }),
  cycleCards: () => ({
    fn: ({ targets }) => {
      const cards = targets[0] as Card[];
      const player = bs.players[cards[0].ownerPlayerId];
      cards.forEach((c) => {
        drawCard(player);
        discard(c.instanceId, player.id);
      });
    },
    label: (targets: TargetDefinition[]) => {
      const count = targets[0]?.count;
      const n = !count || count < 1 ? 1 : count;
      const chosen = n === 1 ? 'a card' : `${n} cards`;
      const drawn = n === 1 ? 'a card' : `${n} cards`;
      const pronoun = n === 1 ? 'it' : 'them';
      return sentence(`Cycle ${chosen}: draw ${drawn}, then discard ${pronoun}`);
    },
  }),
  tutorCard: () => ({
    fn: ({ targets, player }) => {
      const card = targets[0][0] as Card;
      tutorCard(card.instanceId, player);
    },
    label: (targets: TargetDefinition[]) => {
      const card = targets[0] ? targetNoun(targets[0]) : 'a card from your deck';
      return sentence(`Put ${card} into your hand`);
    },
  }),
  regrowCard: () => ({
    fn: ({ targets, player }) => {
      const card = targets[0][0] as Card;
      regrowCard(card.instanceId, player);
    },
    label: (targets: TargetDefinition[]) => {
      const card = targets[0] ? targetNoun(targets[0]) : 'a card from your graveyard';
      return sentence(`Put ${card} into your hand`);
    },
  }),
  putToDeckBottom: () => ({
    fn: ({ targets, player, unit }) => {
      const target = targets[0][0] as Card;
      const card = target ? target : (unit as Card);
      putToDeckBottom(card, player);
    },
    label: (targets: TargetDefinition[]) => {
      const card = targets[0] ? targetNoun(targets[0]) : 'this card';
      return sentence(`Put ${card} on the bottom of your deck`);
    },
  }),
  addMana: ({ amount }: { amount: number }) => ({
    fn: ({ player }) => {
      addMana(player, amount);
    },
    label: () => sentence(`Add ${amount} mana`),
  }),
  manaSink: ({ amount, opposingPlayer = true }: { amount: number; opposingPlayer?: boolean }) => ({
    fn: ({ unit, player }) => {
      const targetPlayer = opposingPlayer
        ? getOpposingPlayer(player?.id ?? unit?.ownerPlayerId ?? 1)
        : player;
      if (!targetPlayer) {
        return;
      }
      targetPlayer.manaSink += amount;
    },
    label: () => {
      const described = describeAmount(amount);
      const mag = magnitudeLabel(described);
      const who = opposingPlayer ? "your opponent's" : 'your';
      if (described.equalTo) {
        return sentence(`Reduce ${who} mana next turn ${described.equalTo}`);
      }
      return sentence(`Reduce ${who} mana next turn by ${mag}`);
    },
  }),
  reshuffleGraveyard: () => ({
    fn: ({ player }) => {
      player.deck.push(...player.graveyard);
      player.deck = shuffleDeck(player.deck);
      player.graveyard = [];
    },
    label: () => `Shuffle your graveyard into your deck.`,
  }),
  reshuffleHand: () => ({
    fn: ({ player }) => {
      player.deck.push(...player.hand);
      player.deck = shuffleDeck(player.deck);
      player.hand = [];
    },
    label: () => `Shuffle your hand into your deck.`,
  }),
  recycleCard: () => ({
    fn: ({ targets, player }) => {
      const cards = targets[0] as Card[];
      cards.forEach((c) => {
        recycleCard(c.instanceId, player);
      });
    },
    label: (targets: TargetDefinition[]) =>
      sentence(`Shuffle ${countedCards(targets[0]?.count)} from your graveyard into your deck`),
  }),
  cloneUnit: () => ({
    fn: ({ targets, unit }) => {
      const targetUnit = targets[0]?.[0] as UnitDeployed | undefined;
      if (!unit || !targetUnit) return;
      const { instanceId, ownerPlayerId, position } = unit;
      Object.assign(unit, {
        ...targetUnit,
        instanceId,
        ownerPlayerId,
        position,
        health: targetUnit.maxHealth,
        counters: {},
        statuses: {},
      });
    },
    label: () => {
      return sentence(`Clone a unit`);
    },
  }),
};
