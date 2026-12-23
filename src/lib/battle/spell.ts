import { config } from '../_config';
import {
  type ActionDefinition,
  type EffectTargets,
  type SpellCard,
  type TargetDefinition,
} from '../_model';
import { bs, uiState } from '../_state';
import { isPayable } from './cost';
import { DataEffectTemplates } from './effects/effect-templates';
import { onSpellCast } from './listeners';
import { checkTargets } from './target';

export function playSpell(spell: SpellCard, targets: EffectTargets[][]) {
  // check and pay cost
  if (!checkMultipleEffectsTargets(spell, spell.actions, targets)) {
    console.log('failed to check multiple effects targets');
    return;
  }
  if (!isPayable(spell) || paySpellCost(spell) === false) {
    console.log('failed to pay spell cost');
    return;
  }

  if (uiState.isHeadless) {
    resolveSpell(spell, targets);
    return;
  }

  // Do effects after a short time to play the animation
  const aiNextActionBuffer = bs.isPlayersTurn ? 0 : 250;
  const spellDelay = bs.isPlayersTurn ? 0 : 250;
  const animationDuration = bs.isPlayersTurn ? 0 : config.aiActionInterval - spellDelay;
  uiState.battle.playedSpell = spell;
  uiState.battle.playedSpellTargets = targets;
  setTimeout(() => {
    uiState.battle.playedSpell = null;
    uiState.battle.playedSpellTargets = null;
  }, animationDuration);
  setTimeout(
    () => {
      resolveSpell(spell, targets);
    },
    animationDuration + spellDelay - aiNextActionBuffer
  );
}

function resolveSpell(spell: SpellCard, targets: EffectTargets[][]) {
  const player = bs.players[spell.ownerPlayerId];
  onSpellCast(player, spell);
  // Leave hand before effects so zone shuffles cannot swallow the resolving spell.
  player.hand = player.hand.filter((card) => card.instanceId !== spell.instanceId);
  let targetIndex = 0;
  spell.actions.forEach((actionDef) => {
    const effectTargets = actionDef.targets?.length ? (targets[targetIndex++] ?? []) : [];
    DataEffectTemplates[actionDef.effect.name](actionDef.effect.args).fn({
      targets: effectTargets,
      triggerParams: {},
      player,
    });
  });
  (player.playedCards ??= []).push(spell);
  player.graveyard.push(spell);
}

function paySpellCost(spell: SpellCard): boolean {
  const player = bs.players[spell.ownerPlayerId];
  if (spell.cost) {
    if (!player.mana || player.mana < spell.cost) {
      return false;
    }
    player.mana -= spell.cost;
  }
  return true;
}

function checkMultipleTargets(
  spell: SpellCard,
  defs: TargetDefinition[],
  targets: EffectTargets[]
): boolean {
  if (!Array.isArray(targets) || targets.length !== defs.length) return false;
  for (let i = 0; i < defs.length; i++) {
    if (!checkTargets(spell, defs[i], targets[i])) return false;
  }
  return true;
}

// TODO: this only works if all actions without targets are at the end of the spell
function checkMultipleEffectsTargets(
  spell: SpellCard,
  actionDefs: ActionDefinition[],
  targets: EffectTargets[][]
): boolean {
  const actionDefsWithTargets = actionDefs.filter((a) => a.targets);
  if (actionDefsWithTargets.length === 0) {
    return true;
  }
  if (!Array.isArray(targets) || targets.length !== actionDefsWithTargets.length) return false;
  for (let i = 0; i < actionDefsWithTargets.length; i++) {
    if (!checkMultipleTargets(spell, actionDefsWithTargets[i].targets || [], targets[i]))
      return false;
  }
  return true;
}
