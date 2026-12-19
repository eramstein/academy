import type {
  CardTemplate,
  LegendaryCardBehavior,
  LegendaryQuest,
  LegendaryQuestOffer,
  OngoingBattleLegendaryQuest,
} from '../_model';
import { gs, uiState } from '../_state';
import { makeUniqueId, resolveDeckCards } from './deck';
import { eventTriggerMatches, type EventTrigger } from './events';
import { addStoryTag } from './effects/story-tags';

const legendaryModules = import.meta.glob('@/data/sim/legendaries/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, LegendaryCardBehavior>;

/** Authored catalog keyed by card name. */
let catalog: Record<string, LegendaryCardBehavior> = {};

function fileStem(modulePath: string): string {
  return (
    modulePath
      .split(/[/\\]/)
      .pop()
      ?.replace(/\.json$/, '') ?? ''
  );
}

function questTriggers(offer: LegendaryQuestOffer): EventTrigger[] {
  if (offer.triggers?.length) return offer.triggers;
  if (offer.trigger) return [offer.trigger];
  return [];
}

/** Accept a root-level `playCards` list as a deckbuilding constraint. */
function normalizeQuest(
  quest: LegendaryQuest & { playCards?: string[]; includeCards?: string[] }
): LegendaryQuest {
  if (quest.deckbuilding || quest.challenge) return quest;
  if (quest.playCards || quest.includeCards) {
    return {
      deckbuilding: {
        playCards: quest.playCards,
        includeCards: quest.includeCards,
      },
    };
  }
  return quest;
}

function normalizeBehavior(raw: LegendaryCardBehavior): LegendaryCardBehavior {
  return {
    ...raw,
    possibleQuests: (raw.possibleQuests ?? []).map((offer) => ({
      ...offer,
      quest: normalizeQuest(offer.quest ?? {}),
    })),
    initialCard: raw.initialCard,
  };
}

function catalogFromModules(): Record<string, LegendaryCardBehavior> {
  const next: Record<string, LegendaryCardBehavior> = {};
  for (const [modulePath, behavior] of Object.entries(legendaryModules)) {
    const normalized = normalizeBehavior(behavior);
    const name = normalized.initialCard?.name || fileStem(modulePath);
    next[name] = normalized;
  }
  return next;
}

async function readLegendaryCatalogSource(): Promise<Record<string, LegendaryCardBehavior>> {
  try {
    const response = await fetch('/api/legendaries', { cache: 'no-store' });
    if (response.ok) {
      const list = (await response.json()) as LegendaryCardBehavior[];
      const next: Record<string, LegendaryCardBehavior> = {};
      for (const behavior of list) {
        const normalized = normalizeBehavior(behavior);
        const name = normalized.initialCard?.name;
        if (name) next[name] = normalized;
      }
      return next;
    }
  } catch {
    // Static builds have no API; use the bundled catalog.
  }
  return catalogFromModules();
}

export async function loadLegendaryCatalog() {
  catalog = await readLegendaryCatalogSource();
}

export function getLegendaryCatalog(): Record<string, LegendaryCardBehavior> {
  return catalog;
}

function findCatalogEntry(
  cardName: string
): { key: string; behavior: LegendaryCardBehavior } | undefined {
  if (catalog[cardName]) {
    return { key: cardName, behavior: catalog[cardName] };
  }
  const lower = cardName.toLowerCase();
  for (const [key, behavior] of Object.entries(catalog)) {
    if (
      key.toLowerCase() === lower ||
      behavior.initialCard?.id?.toLowerCase() === lower ||
      behavior.initialCard?.name?.toLowerCase() === lower
    ) {
      return { key, behavior };
    }
  }
  return undefined;
}

function ensureLegendaryCards() {
  if (!gs.legendaryCards) {
    gs.legendaryCards = {};
  }
}

/**
 * Unlock a legendary: store its behavior on the game state and add the card
 * to the player's collection.
 */
export function activateLegendary(cardName: string): string {
  ensureLegendaryCards();
  const found = findCatalogEntry(cardName);
  if (!found) {
    return `Unknown legendary card: ${cardName}.`;
  }
  const { key, behavior } = found;
  if (!gs.legendaryCards[key]) {
    gs.legendaryCards[key] = structuredClone(behavior);
  }
  const alreadyOwned = gs.player.collection.some((card) => card.name === behavior.initialCard.name);
  if (!alreadyOwned) {
    gs.player.collection.push(makeUniqueId(behavior.initialCard));
  }
  checkLegendaryQuestTriggers();
  return `${behavior.initialCard.name} joins your collection.`;
}

function offerIsActive(behavior: LegendaryCardBehavior, offer: LegendaryQuestOffer): boolean {
  return (behavior.activeQuests ?? []).some((active) => active.prompt === offer.prompt);
}

function triggersMatch(offer: LegendaryQuestOffer, cardName: string): boolean {
  const triggers = questTriggers(offer);
  return triggers.length > 0 && triggers.every((trigger) => eventTriggerMatches(trigger, cardName));
}

/**
 * For each activated legendary, create quests whose event triggers match.
 * Catalog entries that are not in `gs.legendaryCards` are ignored.
 */
export function checkLegendaryQuestTriggers() {
  ensureLegendaryCards();
  for (const [cardName, behavior] of Object.entries(gs.legendaryCards)) {
    const active = [...(behavior.activeQuests ?? [])];
    for (const offer of behavior.possibleQuests ?? []) {
      if (offerIsActive(behavior, offer)) continue;
      if (!triggersMatch(offer, cardName)) continue;
      active.push({
        prompt: offer.prompt,
        quest: offer.quest,
        rewards: offer.rewards,
      });
    }
    behavior.activeQuests = active;
  }
}

function playerDeckCards(): CardTemplate[] {
  const battle = gs.ongoingBattle;
  if (!battle) return [];
  return resolveDeckCards(battle.playerDeck.cards, gs.player.collection);
}

/** Quests for activated legendaries that are in the current player deck. */
export function collectDeckLegendaryQuests(): OngoingBattleLegendaryQuest[] {
  ensureLegendaryCards();
  const quests: OngoingBattleLegendaryQuest[] = [];
  for (const card of playerDeckCards()) {
    const behavior = gs.legendaryCards[card.name];
    if (!behavior?.activeQuests?.length) continue;
    for (const offer of behavior.activeQuests) {
      quests.push({
        cardName: card.name,
        card,
        prompt: offer.prompt,
        quest: offer.quest,
        rewards: offer.rewards,
      });
    }
  }
  return quests;
}

export function prepareLegendaryQuestsForMatch() {
  if (!gs.ongoingBattle) return;
  const quests = collectDeckLegendaryQuests();
  gs.ongoingBattle.legendaryQuests = quests;
  uiState.battle.legendaryQuestIntro = quests.length > 0;
}

function namesOf(cards: { name: string }[] | undefined): Set<string> {
  return new Set((cards ?? []).map((card) => card.name));
}

export function legendaryQuestConstraintsMet(
  quest: LegendaryQuest,
  deckCards: CardTemplate[],
  playedCards: { name: string }[]
): boolean {
  const rules = quest.deckbuilding;
  if (!rules) return true;
  if (rules.minDeckSize != null && deckCards.length < rules.minDeckSize) {
    return false;
  }
  const deckNames = namesOf(deckCards);
  for (const name of rules.includeCards ?? []) {
    if (!deckNames.has(name)) return false;
  }
  const playedNames = namesOf(playedCards);
  for (const name of rules.playCards ?? []) {
    if (!playedNames.has(name)) return false;
  }
  return true;
}

function grantLegendaryRewards(rewards: LegendaryQuestOffer['rewards']) {
  for (const reward of rewards ?? []) {
    if (reward.storyTag) {
      addStoryTag({ tag: reward.storyTag.tag, amount: reward.storyTag.count });
    }
  }
}

function consumeCompletedQuest(cardName: string, prompt: string) {
  const behavior = gs.legendaryCards[cardName];
  if (!behavior) return;
  behavior.activeQuests = (behavior.activeQuests ?? []).filter((offer) => offer.prompt !== prompt);
  behavior.possibleQuests = (behavior.possibleQuests ?? []).filter(
    (offer) => offer.prompt !== prompt
  );
}

/**
 * After a won match, grant rewards for quests whose constraints were met,
 * then drop those quests from the legendary's data.
 * Failed or lost quests stay active for a later match.
 */
export function resolveLegendaryQuestsAfterMatch(
  won: boolean,
  playedCards: { name: string }[]
): OngoingBattleLegendaryQuest[] {
  const battle = gs.ongoingBattle;
  const quests = battle?.legendaryQuests ?? [];
  if (!won || quests.length === 0) return [];
  const deckCards = playerDeckCards();
  const completed: OngoingBattleLegendaryQuest[] = [];
  for (const offer of quests) {
    if (!legendaryQuestConstraintsMet(offer.quest, deckCards, playedCards)) continue;
    grantLegendaryRewards(offer.rewards);
    consumeCompletedQuest(offer.cardName, offer.prompt);
    completed.push(offer);
  }
  if (battle) {
    battle.legendaryQuests = quests.filter(
      (offer) =>
        !completed.some(
          (done) => done.cardName === offer.cardName && done.prompt === offer.prompt
        )
    );
  }
  return completed;
}

export function dismissLegendaryQuestIntro() {
  uiState.battle.legendaryQuestIntro = false;
}
