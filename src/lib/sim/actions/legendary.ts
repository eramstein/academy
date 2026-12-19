import { activateLegendary as activateLegendaryCard } from '../legendaries';

export interface ActivateLegendaryParameters {
  cardName: string;
}

/** Unlock a legendary card into the player's collection and game state. */
export function activateLegendary(parameters: ActivateLegendaryParameters): string {
  const cardName = parameters?.cardName;
  if (typeof cardName !== 'string' || !cardName.trim()) {
    return 'Missing legendary card name.';
  }
  return activateLegendaryCard(cardName.trim());
}
