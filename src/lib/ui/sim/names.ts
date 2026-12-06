import { gs } from '@/lib/_state/main.svelte';

export function characterName(characterKey: string): string {
  if (characterKey === gs.player.key) return gs.player.name;
  return gs.characters[characterKey]?.name ?? characterKey;
}

export function placeName(placeKey: string): string {
  return gs.places[placeKey]?.name ?? placeKey;
}
