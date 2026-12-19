import { bs, gs } from '../_state';
import { DataEffectTemplates } from './effects/effect-templates';
import { getAiPlayer } from './player';

/** Extra opponent spells authored on active legendary quests for this turn. */
export function applyLegendaryChallengeSpells() {
  if (bs.isPlayersTurn || bs.playerIdWon !== null) return;
  const quests = gs.ongoingBattle?.legendaryQuests ?? [];
  const player = getAiPlayer();
  for (const offer of quests) {
    const spell = offer.quest.challenge?.spell;
    if (!spell || spell.onTurn !== bs.turn) continue;
    for (const actionDef of spell.actions ?? []) {
      const template = DataEffectTemplates[actionDef.effect.name];
      if (!template) continue;
      template(actionDef.effect.args).fn({
        targets: [],
        triggerParams: {},
        player,
      });
    }
  }
}
