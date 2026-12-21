import { NarrationType } from '../_model';
import type {
  CardTemplate,
  LegendaryCardBehavior,
  LegendaryQuest,
  LegendaryQuestOffer,
  LegendaryReward,
  OngoingBattleLegendaryQuest,
  PendingLegendaryRewardOffer,
} from '../_model';
import { gs, uiState } from '../_state';
import { makeUniqueId, resolveDeckCards } from './deck';
import { eventTriggerMatches, type EventTrigger } from './events';
import { addStoryTag } from './effects/story-tags';
import { narrate, narrateText } from './narration';

const REWARD_CHOICE_COUNT = 3;

type LegacyQuestOffer = LegendaryQuestOffer & { rewards?: LegendaryReward[] };
type LegacyBehavior = LegendaryCardBehavior & {
  possibleQuests?: LegacyQuestOffer[];
  activeQuests?: LegacyQuestOffer[];
  possibleRewards?: LegendaryReward[];
};

const legendaryModules = import.meta.glob('@/data/sim/legendaries/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, LegacyBehavior>;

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

function normalizeReward(reward: LegendaryReward): LegendaryReward {
  const next: LegendaryReward = { ...reward };
  if (next.storyTag) {
    const tag = next.storyTag.tag;
    const label = next.storyTag.label?.trim() || tag;
    next.storyTag = { ...next.storyTag, tag, label };
  }
  if (typeof next.gold === 'number' && next.gold === 0) {
    delete next.gold;
  }
  if (next.card && !next.card.name?.trim()) {
    delete next.card;
  }
  if (next.upgradeTo && !next.upgradeTo.name?.trim()) {
    delete next.upgradeTo;
  }
  return next;
}

function stripQuestRewards(offer: LegacyQuestOffer): LegendaryQuestOffer {
  return {
    prompt: offer.prompt,
    trigger: offer.trigger,
    triggers: offer.triggers,
    quest: normalizeQuest(offer.quest ?? {}),
  };
}

function collectLegacyRewards(raw: LegacyBehavior): LegendaryReward[] {
  return [...(raw.possibleQuests ?? []), ...(raw.activeQuests ?? [])].flatMap(
    (offer) => offer.rewards ?? []
  );
}

function normalizeBehavior(raw: LegacyBehavior): LegendaryCardBehavior {
  const authored = raw.possibleRewards ?? [];
  const possibleRewards = (authored.length ? authored : collectLegacyRewards(raw)).map(
    normalizeReward
  );
  return {
    ...raw,
    possibleQuests: (raw.possibleQuests ?? []).map(stripQuestRewards),
    possibleRewards,
    initialCard: raw.initialCard,
    activeQuests: raw.activeQuests?.map(stripQuestRewards),
  };
}

/** Repair saved legendaries that still keep rewards on each quest. */
export function migrateLegendaryCardBehaviors() {
  ensureLegendaryCards();
  for (const [cardName, behavior] of Object.entries(gs.legendaryCards)) {
    const normalized = normalizeBehavior(behavior);
    const catalogEntry = catalog[cardName] ?? findCatalogEntry(cardName)?.behavior;
    if (catalogEntry?.possibleRewards?.length) {
      normalized.possibleRewards = structuredClone(catalogEntry.possibleRewards);
    }
    gs.legendaryCards[cardName] = normalized;
  }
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
 * Find an activated legendary by catalog key or by the card's current name
 * after an `upgradeTo` reward.
 */
export function getLegendaryEntryForCardName(
  cardName: string
): { key: string; behavior: LegendaryCardBehavior } | undefined {
  ensureLegendaryCards();
  if (gs.legendaryCards[cardName]) {
    return { key: cardName, behavior: gs.legendaryCards[cardName] };
  }
  const lower = cardName.toLowerCase();
  for (const [key, behavior] of Object.entries(gs.legendaryCards)) {
    if (
      key.toLowerCase() === lower ||
      behavior.initialCard?.name?.toLowerCase() === lower
    ) {
      return { key, behavior };
    }
  }
  return undefined;
}

export function getLegendaryBehaviorForCardName(
  cardName: string
): LegendaryCardBehavior | undefined {
  return getLegendaryEntryForCardName(cardName)?.behavior;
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
  const live = gs.legendaryCards[key];
  const currentTemplate = live.initialCard ?? behavior.initialCard;
  const ownedNames = new Set(
    [behavior.initialCard.name, currentTemplate.name].filter((name) => !!name)
  );
  const alreadyOwned = gs.player.collection.some((card) => ownedNames.has(card.name));
  if (!alreadyOwned) {
    gs.player.collection.push(makeUniqueId(currentTemplate));
  }
  checkLegendaryQuestTriggers();
  return `${currentTemplate.name} joins your collection.`;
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
    const behavior = getLegendaryBehaviorForCardName(card.name);
    if (!behavior?.activeQuests?.length) continue;
    for (const offer of behavior.activeQuests) {
      quests.push({
        cardName: card.name,
        card,
        prompt: offer.prompt,
        quest: offer.quest,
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

export function legendaryRewardLabel(reward: LegendaryReward): string {
  const parts: string[] = [];
  const tagLabel = reward.storyTag?.label?.trim() || reward.storyTag?.tag;
  if (tagLabel) parts.push(tagLabel);
  if (typeof reward.gold === 'number' && reward.gold !== 0) {
    parts.push(`${reward.gold} gold`);
  }
  if (reward.card?.name) parts.push(reward.card.name);
  if (reward.upgradeTo?.name) parts.push(`Becomes ${reward.upgradeTo.name}`);
  return parts.join(' · ') || 'Reward';
}

export function sceneWaitingOnLegendaryReward(): boolean {
  return (gs.scene.pendingLegendaryRewards?.length ?? 0) > 0;
}

function pickRewardChoices(rewards: LegendaryReward[]): LegendaryReward[] {
  const pool = [...rewards];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(REWARD_CHOICE_COUNT, pool.length));
}

/** Svelte state proxies cannot go through structuredClone. */
function cloneCardTemplate(template: CardTemplate): CardTemplate {
  return JSON.parse(JSON.stringify(template)) as CardTemplate;
}

function upgradeLegendaryCard(cardName: string, template: CardTemplate): CardTemplate | undefined {
  const found = getLegendaryEntryForCardName(cardName);
  if (!found) return undefined;
  const { key, behavior } = found;
  const previousNames = new Set(
    [key, cardName, behavior.initialCard?.name].filter((name): name is string => !!name?.trim())
  );
  const upgradedTemplate = cloneCardTemplate(template);
  let upgradedCard: CardTemplate | undefined;
  for (let i = 0; i < gs.player.collection.length; i++) {
    const card = gs.player.collection[i];
    if (!previousNames.has(card.name)) continue;
    const next = { ...upgradedTemplate, id: card.id };
    gs.player.collection[i] = next;
    upgradedCard = next;
  }
  behavior.initialCard = cloneCardTemplate(upgradedTemplate);
  return upgradedCard ?? { ...upgradedTemplate, id: upgradedTemplate.id };
}

function grantLegendaryReward(
  reward: LegendaryReward,
  legendaryCardName: string
): { grantedCard?: CardTemplate; upgradedCard?: CardTemplate } {
  if (reward.storyTag) {
    addStoryTag({ tag: reward.storyTag.tag, amount: reward.storyTag.count });
  }
  if (typeof reward.gold === 'number' && reward.gold !== 0) {
    gs.player.gold += reward.gold;
  }
  const upgradedCard = reward.upgradeTo
    ? upgradeLegendaryCard(legendaryCardName, reward.upgradeTo)
    : undefined;
  if (!reward.card) return { upgradedCard };
  const card = makeUniqueId(reward.card);
  gs.player.collection.push(card);
  return { grantedCard: card, upgradedCard };
}

function narrateGrantedLegendaryReward(
  reward: LegendaryReward,
  previousName: string,
  granted?: { grantedCard?: CardTemplate; upgradedCard?: CardTemplate }
) {
  const grantedCard = granted?.grantedCard;
  const upgradedCard = granted?.upgradedCard;
  const gold = typeof reward.gold === 'number' && reward.gold !== 0 ? reward.gold : undefined;
  if (upgradedCard) {
    const text =
      previousName === upgradedCard.name
        ? `${upgradedCard.name} takes on a new form.`
        : `${previousName} becomes ${upgradedCard.name}.`;
    narrate({
      id: crypto.randomUUID(),
      text,
      type: NarrationType.Text,
      cardTemplates: [upgradedCard],
      ...(gold != null && !grantedCard ? { gold } : {}),
    });
  }
  if (grantedCard) {
    narrate({
      id: crypto.randomUUID(),
      text: `${grantedCard.name} joins your collection.`,
      type: NarrationType.Text,
      cardTemplates: [grantedCard],
      ...(gold != null ? { gold } : {}),
    });
  } else if (gold != null && !upgradedCard) {
    narrate({
      id: crypto.randomUUID(),
      text: gold > 0 ? `You gain ${gold} gold.` : `You spend ${Math.abs(gold)} gold.`,
      type: NarrationType.Text,
      gold,
    });
  }
  if (reward.storyTag || (!grantedCard && !upgradedCard && gold == null)) {
    narrateText(`You accept ${legendaryRewardLabel(reward)}.`);
  }
}

/**
 * Sample up to three rewards per completed quest. Returns true when the player
 * still needs to choose.
 */
export function queueLegendaryRewardChoices(completed: OngoingBattleLegendaryQuest[]): boolean {
  const offers: PendingLegendaryRewardOffer[] = [];
  for (const quest of completed) {
    const behavior = getLegendaryBehaviorForCardName(quest.cardName);
    const choices = pickRewardChoices(behavior?.possibleRewards ?? []);
    if (choices.length === 0) continue;
    offers.push({
      cardName: quest.cardName,
      card: quest.card,
      prompt: quest.prompt,
      choices,
    });
  }
  if (offers.length === 0) {
    gs.scene.pendingLegendaryRewards = undefined;
    return false;
  }
  gs.scene.pendingLegendaryRewards = offers;
  gs.scene.actions = [];
  return true;
}

/** Grant the chosen reward from the current offer. Returns false if the pick is invalid. */
export function takeLegendaryReward(index: number): boolean {
  const pending = gs.scene.pendingLegendaryRewards ?? [];
  const offer = pending[0];
  const reward = offer?.choices[index];
  if (!offer || !reward) return false;
  const granted = grantLegendaryReward(reward, offer.cardName);
  narrateGrantedLegendaryReward(reward, offer.cardName, granted);
  const rest = pending.slice(1);
  gs.scene.pendingLegendaryRewards = rest.length ? rest : undefined;
  return true;
}

/** Headless / fast-forward: take the first offered reward for each pending quest. */
export function autoPickLegendaryRewards() {
  while (sceneWaitingOnLegendaryReward()) {
    if (!takeLegendaryReward(0)) break;
  }
}

function consumeCompletedQuest(cardName: string, prompt: string) {
  const behavior = getLegendaryBehaviorForCardName(cardName);
  if (!behavior) return;
  behavior.activeQuests = (behavior.activeQuests ?? []).filter((offer) => offer.prompt !== prompt);
  behavior.possibleQuests = (behavior.possibleQuests ?? []).filter(
    (offer) => offer.prompt !== prompt
  );
}

/**
 * After a won match, complete quests whose constraints were met and drop them
 * from the legendary's data. Rewards are chosen separately from `possibleRewards`.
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
    consumeCompletedQuest(offer.cardName, offer.prompt);
    completed.push(offer);
  }
  if (battle) {
    battle.legendaryQuests = quests.filter(
      (offer) =>
        !completed.some((done) => done.cardName === offer.cardName && done.prompt === offer.prompt)
    );
  }
  return completed;
}

export function dismissLegendaryQuestIntro() {
  uiState.battle.legendaryQuestIntro = false;
}
