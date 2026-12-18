import {
  BASE_DECK_BLACK,
  BASE_DECK_BLUE,
  BASE_DECK_GREEN,
  BASE_DECK_RED,
  BASIC_LANDS,
} from '@/data/base-deck';
import {
  CardColor,
  type CardTemplate,
  type Character,
  type Deck,
  type DeckBlueprint,
  SchoolName,
} from '../_model';
import { gs } from '../_state';
import { learnFromDeck } from './effects/decks';

const BASE_DECKS_BY_COLOR: Partial<Record<CardColor, DeckBlueprint>> = {
  [CardColor.Red]: BASE_DECK_RED,
  [CardColor.Black]: BASE_DECK_BLACK,
  [CardColor.Green]: BASE_DECK_GREEN,
  [CardColor.Blue]: BASE_DECK_BLUE,
};

const npcDeckModules = import.meta.glob('@/data/sim/npc_decks/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, DeckBlueprint>;

function getNpcDeckByCharacterKey(characterKey: string): DeckBlueprint | undefined {
  const path = Object.keys(npcDeckModules).find((modulePath) =>
    modulePath.endsWith(`/${characterKey}.json`)
  );
  return path ? npcDeckModules[path] : undefined;
}

function normalizeDeckKey(deckKey: string): string {
  return deckKey.replace(/-/g, '_');
}

/** Authored `npc_decks` blueprint, matched by JSON `key` or filename stem. */
export function getNpcDeckBlueprint(deckKey: string): DeckBlueprint | undefined {
  const wanted = normalizeDeckKey(deckKey);
  for (const [modulePath, blueprint] of Object.entries(npcDeckModules)) {
    const fileStem =
      modulePath
        .split(/[/\\]/)
        .pop()
        ?.replace(/\.json$/, '') ?? '';
    if (normalizeDeckKey(fileStem) === wanted || normalizeDeckKey(blueprint.key) === wanted) {
      return blueprint;
    }
  }
  return undefined;
}

/** Battle-ready deck plus ephemeral collection from an authored NPC deck blueprint. */
export function loadNpcBattleDeck(
  deckKey: string
): { deck: Deck; collection: CardTemplate[] } | undefined {
  const blueprint = getNpcDeckBlueprint(deckKey);
  if (!blueprint) return undefined;

  const collection: CardTemplate[] = [];
  const claim = (template: CardTemplate) => {
    const card = makeUniqueId(template);
    collection.push(card);
    return card;
  };
  const cards = blueprint.cards.map(claim);
  const lands = blueprint.lands.map(claim);
  return {
    deck: {
      key: blueprint.key,
      name: blueprint.name,
      cards: cards.map((card) => card.id),
      lands: lands.map((land) => land.id),
    },
    collection,
  };
}

export function redeemBaseDeck(baseDeck: DeckBlueprint, character: Character) {
  const cardsWithIds = baseDeck.cards.map((template) => claimDeckCard(template, character));
  const landsWithIds = baseDeck.lands.map((template) => claimDeckCard(template, character));
  character.decks.push({
    key: baseDeck.key,
    name: baseDeck.name,
    cards: cardsWithIds.map((c) => c.id),
    lands: landsWithIds.map((c) => c.id),
  });
}

/** Reuse an owned copy by name; otherwise mint and add to the collection. */
function claimDeckCard(template: CardTemplate, character: Character): CardTemplate {
  const existing = character.collection.find((card) => card.name === template.name);
  if (existing) {
    return existing;
  }
  const card = makeUniqueId(template);
  character.collection.push(card);
  return card;
}

export function initNpcDecks() {
  // give other students a deck matching their favorite color
  const otherAcademyStudents = Object.values(gs.characters).filter(
    (character) => character.school === SchoolName.Academy && character.key !== gs.player.key
  );
  otherAcademyStudents.forEach((student) => {
    const deck = student.favoriteColors
      .map((color) => BASE_DECKS_BY_COLOR[color])
      .find((baseDeck) => baseDeck !== undefined);
    if (deck) {
      redeemBaseDeck(deck, student);
      learnFromDeck(deck, student.key);
    }
  });
  const otherForeignStudents = Object.values(gs.characters).filter(
    (character) =>
      character.school && character.school !== SchoolName.Academy && character.key !== gs.player.key
  );
  otherForeignStudents.forEach((student) => {
    const deck = getNpcDeckByCharacterKey(student.key);
    if (deck) {
      redeemBaseDeck(deck, student);
    }
  });
}

export function addCardToDeck(deck: Deck, card: CardTemplate) {
  if (!deck.cards.includes(card.id)) {
    deck.cards.push(card.id);
  }
}

export function resolveDeckCards(ids: string[], collection: CardTemplate[]): CardTemplate[] {
  return ids.map((id) => {
    const card = collection.find((c) => c.id === id);
    if (!card) {
      throw new Error(`Card ${id} not found in collection`);
    }
    return card;
  });
}

export function makeUniqueId(cardTemplate: CardTemplate): CardTemplate {
  return { ...cardTemplate, id: `${cardTemplate.id}-${crypto.randomUUID()}` };
}

export function getBasicLands() {
  BASIC_LANDS.forEach((template) => claimDeckCard(template as CardTemplate, gs.player));
}
