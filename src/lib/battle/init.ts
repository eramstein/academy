import { config } from '../_config';
import {
  AiTurnStrategy,
  type BattleState,
  type Card,
  type CardTemplate,
  type Deck,
  type Land,
} from '../_model';
import { bs, gs, uiState } from '../_state';
import { resolveDeckCards } from '../sim/deck';
import { playAiTurn } from './ai/ai';
import { drawCard, shuffleDeck } from './deck';
import { initColorsFromLands } from './land';
import { applyLegendaryChallengeSpells } from './legendary-challenge';
import { dismissLegendaryQuestIntro } from '../sim/legendaries';

export const defaultBattleState: BattleState = {
  turn: 0,
  isPlayersTurn: true,
  playerIdWon: null,
  players: [],
  units: [],
  aiState: {
    strategy: AiTurnStrategy.Normal,
    goals: [],
    dismissedCards: {},
  },
};

export const initBattle = (
  foeKey: string = 'administrator',
  playerDeck: Deck,
  foeDeck: Deck,
  foeCollectionOverride?: CardTemplate[],
  foeDisplayName?: string
) => {
  const playerCollection = gs.player.collection;
  const foeCollection = foeCollectionOverride ?? gs.characters[foeKey].collection;

  bs.turn = 1;
  bs.isPlayersTurn = Math.random() > 0.5;
  bs.players = [
    {
      id: 0,
      name: gs.player.key,
      isPlayer: true,
      mana: config.initialMana,
      maxMana: config.initialMana,
      life: config.initialLife,
      hand: [],
      deck: shuffleDeck(loadDeckCards(playerDeck, playerCollection, 0)),
      graveyard: [],
      playedCards: [],
      colors: {},
      lands: loadDeckLands(playerDeck, playerCollection, 0),
      abilityUsed: false,
    },
    {
      id: 1,
      name: foeDisplayName ?? foeKey,
      isPlayer: false,
      mana: config.initialMana,
      maxMana: config.initialMana,
      life: config.initialLife,
      hand: [],
      deck: shuffleDeck(loadDeckCards(foeDeck, foeCollection, 1)),
      graveyard: [],
      playedCards: [],
      colors: {},
      lands: loadDeckLands(foeDeck, foeCollection, 1),
      abilityUsed: false,
    },
  ];
  for (let i = 0; i < config.initialHandSize; i++) {
    drawCard(bs.players[0]);
    drawCard(bs.players[1]);
  }
  // starting player draws
  if (bs.isPlayersTurn) {
    drawCard(bs.players[0]);
  } else {
    drawCard(bs.players[1]);
  }
  bs.players[0].hand.sort((a, b) => a.cost - b.cost);
  initColorsFromLands(bs.players[0]);
  initColorsFromLands(bs.players[1]);
  if (!bs.isPlayersTurn && !uiState.battle.legendaryQuestIntro) {
    applyLegendaryChallengeSpells();
    playAiTurn();
  }
};

/** Close the match-start quest popup and let the opponent act if they go first. */
export function resumeBattleAfterLegendaryIntro() {
  dismissLegendaryQuestIntro();
  if (!bs.isPlayersTurn && bs.playerIdWon === null && !uiState.isHeadless) {
    applyLegendaryChallengeSpells();
    playAiTurn();
  }
}

function loadDeckCards(
  deck: Deck,
  collection: CardTemplate[],
  ownerPlayerId: number
): Card[] {
  return resolveDeckCards(deck.cards, collection).map((card) => {
    const behavior = ownerPlayerId === 0 ? gs.legendaryCards?.[card.name] : undefined;
    const activeQuests = behavior?.activeQuests ?? [];
    return {
      ...card,
      ownerPlayerId,
      instanceId: crypto.randomUUID(),
      ...(activeQuests.length
        ? {
            legendary: {
              quests: activeQuests.map((offer) => offer.quest),
              rewards: activeQuests.flatMap((offer) => offer.rewards),
            },
          }
        : {}),
    } as Card;
  });
}

function loadDeckLands(
  deck: Deck,
  collection: CardTemplate[],
  ownerPlayerId: number
): Land[] {
  return resolveDeckCards(deck.lands, collection).map(
    (land, index) =>
      ({
        ...land,
        ownerPlayerId,
        instanceId: crypto.randomUUID(),
        position: index,
        isRuined: false,
      }) as Land
  );
}
