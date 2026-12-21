import type { Ante, CardTemplate, Deck, Npc } from '../_model';
import { bs, saveStateToLocalStorage, uiState } from '../_state';
import { gs } from '../_state/main.svelte';
import { getRandomFromArray } from '../_utils/random';
import { initBattle } from '../battle/init';
import { getHumanPlayer } from '../battle/player';
import { setPossibleActions } from './actions';
import { gainCraftingKnowledgeFromPlayedCards } from './cards/battle-knowledge';
import { resolveGuardianBattle } from './guardians';
import { recordLeagueMatchResult } from './league';
import {
  autoPickLegendaryRewards,
  prepareLegendaryQuestsForMatch,
  queueLegendaryRewardChoices,
  resolveLegendaryQuestsAfterMatch,
  sceneWaitingOnLegendaryReward,
  takeLegendaryReward,
} from './legendaries';
import {
  narrateCraftingKnowledgeGain,
  narrateLegendaryQuestSuccess,
  narrateMatchResult,
  narrateText,
} from './narration';
import { applyParkedBattleResume, setSceneEvents } from './scene';

export function pickNpcDeck(npcKey: string): Deck {
  return getRandomFromArray(gs.characters[npcKey].decks);
}

export async function initOngoingBattle(
  foe: Npc,
  deck: Deck,
  requestedFoeDeck?: Deck,
  isLeagueMatch: boolean = false,
  ante?: Ante,
  foeCollection?: CardTemplate[]
) {
  const foeDeck = requestedFoeDeck || pickNpcDeck(foe.key);
  gs.ongoingBattle = {
    opponentKey: foe.key,
    playerDeck: deck,
    opponentDeck: foeDeck,
    isLeagueMatch,
    ...(ante ? { ante } : {}),
    ...(foeCollection ? { opponentCollection: foeCollection } : {}),
  };
  prepareLegendaryQuestsForMatch();
  initBattle(foe.key, deck, foeDeck, foeCollection);
  // Persist before any battle turns so reload does not drop back to a pre-match scene
  // with actions already cleared.
  saveStateToLocalStorage();
}

export async function recordBattleResult(won: boolean) {
  if (!gs.ongoingBattle) {
    return;
  }
  gs.scene.lastMatchWon = won;
  const completedQuests = resolveLegendaryQuestsAfterMatch(
    won,
    bs.players.length > 0 ? (getHumanPlayer().playedCards ?? []) : []
  );
  if (gs.ongoingBattle.isLeagueMatch) {
    recordLeagueMatchResult(won);
  }
  const isGuardian = !!gs.ongoingBattle.guardianPlaceKey;
  // A post-match event node already narrates the result; skip the generic win/loss line.
  const resumesEventNode = !!gs.ongoingBattle.resume;
  if (!isGuardian && !resumesEventNode) {
    await narrateMatchResult(won, gs.ongoingBattle.opponentKey);
  }
  for (const offer of completedQuests) {
    narrateLegendaryQuestSuccess(offer.card, offer.prompt);
  }
  if (bs.players.length > 0) {
    const gain = gainCraftingKnowledgeFromPlayedCards(
      gs.player,
      getHumanPlayer().playedCards ?? []
    );
    if (gain) {
      narrateCraftingKnowledgeGain(gain);
    }
  }
  const awaitingReward = queueLegendaryRewardChoices(completedQuests);
  if (awaitingReward) {
    narrateText('Choose a reward.');
  }
  // Keep ongoingBattle until the victory modal dismisses so Main stays on Battle.
  if (gs.ongoingBattle.resume) {
    gs.scene.pendingEventResume = gs.ongoingBattle.resume;
  }
  if (gs.ongoingBattle.resumeFollowUps?.length) {
    gs.scene.pendingFollowUpEvents = gs.ongoingBattle.resumeFollowUps;
  }
  if (awaitingReward) {
    if (uiState.isHeadless) {
      autoPickLegendaryRewards();
    } else {
      gs.scene.pendingMatchSettlement = true;
      gs.scene.actions = [];
      saveStateToLocalStorage();
      return;
    }
  }
  settleFinishedMatchWorld(won);
}

function settleFinishedMatchWorld(won: boolean) {
  const isGuardian = !!gs.ongoingBattle?.guardianPlaceKey || !!gs.scene.pendingGuardianPlaceKey;
  if (gs.scene.pendingEventResume || gs.scene.pendingFollowUpEvents?.length) {
    saveStateToLocalStorage();
    return;
  }
  if (isGuardian) {
    const result = resolveGuardianBattle(won);
    if (result === 'entered') {
      setSceneEvents();
    } else if (result === 'retry') {
      setPossibleActions();
    }
    saveStateToLocalStorage();
    return;
  }
  setPossibleActions();
  saveStateToLocalStorage();
}

/** After the last legendary reward is chosen, resume parked post-match scene work. */
export function settlePendingMatchAfterLegendaryReward() {
  if (sceneWaitingOnLegendaryReward()) return;
  if (!gs.scene.pendingMatchSettlement) return;
  gs.scene.pendingMatchSettlement = undefined;
  if (gs.ongoingBattle) {
    settleFinishedMatchWorld(gs.scene.lastMatchWon === true);
    return;
  }
  if (gs.scene.pendingEventResume || gs.scene.pendingFollowUpEvents?.length) {
    applyParkedBattleResume();
    return;
  }
  if (gs.scene.pendingGuardianPlaceKey) {
    const result = resolveGuardianBattle(gs.scene.lastMatchWon === true);
    if (result === 'entered') {
      setSceneEvents();
    } else if (result === 'retry') {
      setPossibleActions();
    }
    saveStateToLocalStorage();
    return;
  }
  setPossibleActions();
  saveStateToLocalStorage();
}

export function chooseLegendaryReward(index: number) {
  if (!takeLegendaryReward(index)) return;
  if (sceneWaitingOnLegendaryReward()) {
    gs.scene.actions = [];
    saveStateToLocalStorage();
    return;
  }
  settlePendingMatchAfterLegendaryReward();
}
