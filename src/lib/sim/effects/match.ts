import type { Ante } from '@/lib/_model';
import { gs } from '@/lib/_state';
import { loadNpcBattleDeck } from '../deck';
import { initOngoingBattle, pickNpcDeck } from '../ongoing-battle';
import { resolvePlayerDeck } from '../actions/match';

export interface StartMatchParameters {
  opponentKey: string;
  /** Player deck index or `deck.key`. Defaults to the first player deck. */
  playerDeckKey?: string;
  /** Authored `npc_decks` key or filename stem. Defaults to a random deck from the opponent. */
  opponentDeckKey?: string;
  /** When true, counts as a league match. Event story matches leave this false. */
  isLeagueMatch?: boolean;
  /** Stakes held for the match (gold and/or card ids). Stored on `gs.ongoingBattle`. */
  ante?: Ante;
}

/** Begin a battle from an event option. Pair with `nextNode` to resume after the fight. */
export function startMatch(parameters: StartMatchParameters): string {
  const { opponentKey, playerDeckKey, opponentDeckKey, isLeagueMatch = false, ante } = parameters;
  const foe = gs.characters[opponentKey];
  if (!foe) {
    return `Invalid opponent key: ${opponentKey}.`;
  }
  const playerDeck = playerDeckKey ? resolvePlayerDeck(playerDeckKey) : gs.player.decks[0];
  if (!playerDeck) {
    return 'Missing player deck.';
  }
  if (opponentDeckKey) {
    const loaded = loadNpcBattleDeck(opponentDeckKey);
    if (!loaded) {
      return `Invalid opponent deck key: ${opponentDeckKey}.`;
    }
    initOngoingBattle(foe, playerDeck, loaded.deck, isLeagueMatch, ante, loaded.collection);
    return `You have started a match with ${foe.name}.`;
  }
  const opponentDeck = pickNpcDeck(opponentKey);
  if (!opponentDeck) {
    return `Missing deck for ${foe.name}.`;
  }
  initOngoingBattle(foe, playerDeck, opponentDeck, isLeagueMatch, ante);
  return `You have started a match with ${foe.name}.`;
}
