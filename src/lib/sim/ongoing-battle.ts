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

let recordingBattleResult: Promise<void> = Promise.resolve();

/** Resolves when the latest `recordBattleResult` call has finished. */
export function whenBattleResultRecorded(): Promise<void> {
  return recordingBattleResult;
}

export function recordBattleResult(won: boolean): Promise<void> {
  recordingBattleResult = recordFinishedMatch(won);
  return recordingBattleResult;
}

async function recordFinishedMatch(won: boolean) {
  const battle = gs.ongoingBattle;
  if (!battle) {
    return;
  }
  const hadBattlePlayers = bs.players.length > 0;
  const playedCards = hadBattlePlayers ? [...(getHumanPlayer().playedCards ?? [])] : [];
  gs.scene.lastMatchWon = won;
  const completedQuests = resolveLegendaryQuestsAfterMatch(won, playedCards);
  if (battle.isLeagueMatch) {
    recordLeagueMatchResult(won);
  }
  const isGuardian = !!battle.guardianPlaceKey;
  // A post-match event node already narrates the result; skip the generic win/loss line.
  const resumesEventNode = !!battle.resume;
  if (!isGuardian && !resumesEventNode) {
    await narrateMatchResult(won, battle.opponentKey);
  }
  for (const offer of completedQuests) {
    narrateLegendaryQuestSuccess(offer.card, offer.prompt);
  }
  if (hadBattlePlayers) {
    const gain = gainCraftingKnowledgeFromPlayedCards(gs.player, playedCards);
    if (gain) {
      narrateCraftingKnowledgeGain(gain);
    }
  }
  const awaitingReward = queueLegendaryRewardChoices(completedQuests);
  if (awaitingReward) {
    narrateText('Choose a reward.');
  }
  // Keep ongoingBattle until the victory modal dismisses so Main stays on Battle.
  if (battle.resume) {
    gs.scene.pendingEventResume = battle.resume;
  }
  if (battle.resumeFollowUps?.length) {
    gs.scene.pendingFollowUpEvents = battle.resumeFollowUps;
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
