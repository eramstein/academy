import { PossessionType, type Possession } from '@/lib/_model';
import { gs } from '@/lib/_state';
import { getActingCharacter } from '../characters';

export interface AddPossessionParameters {
  type: PossessionType;
  name: string;
  description: string;
  count?: number;
  /** Defaults to the player. */
  characterKey?: string;
}

export interface RemovePossessionParameters {
  name: string;
  /** When set, only a possession of this type is removed. */
  type?: PossessionType;
  /** Decrement a stacked `count`. Omit to remove the matching possession entirely. */
  count?: number;
  /** Defaults to the player. */
  characterKey?: string;
}

export function possessionMatches(
  possession: Possession,
  name: string,
  type?: PossessionType
): boolean {
  if (possession.name !== name) return false;
  if (type && possession.type !== type) return false;
  return (possession.count ?? 1) > 0;
}

export function characterOwnsPossession(
  character: { possessions?: Possession[] } | undefined,
  name: string,
  type?: PossessionType
): boolean {
  if (!character || !name) return false;
  return (character.possessions ?? []).some((possession) =>
    possessionMatches(possession, name, type)
  );
}

function resolvePossessionCharacter(characterKey: string) {
  if (characterKey !== 'player' && characterKey !== gs.player.key && !gs.characters[characterKey]) {
    return undefined;
  }
  return getActingCharacter(characterKey);
}

export function addPossession(parameters: AddPossessionParameters): string {
  const { type, name, description, count, characterKey = 'player' } = parameters;

  if (characterKey !== 'player' && characterKey !== gs.player.key && !gs.characters[characterKey]) {
    return `Invalid character key: ${characterKey}.`;
  }
  if (!Object.values(PossessionType).includes(type)) {
    return `Invalid possession type: ${type}.`;
  }
  if (typeof name !== 'string' || !name.trim()) {
    return `Possession name is required.`;
  }
  if (typeof description !== 'string' || !description.trim()) {
    return `Possession description is required.`;
  }
  if (count !== undefined && (typeof count !== 'number' || count < 1)) {
    return `Invalid possession count: ${count}.`;
  }

  const character = getActingCharacter(characterKey);
  if (!character.possessions) {
    character.possessions = [];
  }

  const possession: Possession = {
    type,
    name: name.trim(),
    description: description.trim(),
  };
  if (count !== undefined) {
    possession.count = count;
  }
  character.possessions.push(possession);

  if (character.key === gs.player.key) {
    return `You receive ${possession.name}.`;
  }
  return `${character.name} receives ${possession.name}.`;
}

export function removePossession(parameters: RemovePossessionParameters): string {
  const { name, type, count, characterKey = 'player' } = parameters;

  if (typeof name !== 'string' || !name.trim()) {
    return `Possession name is required.`;
  }
  if (type !== undefined && !Object.values(PossessionType).includes(type)) {
    return `Invalid possession type: ${type}.`;
  }
  if (count !== undefined && (typeof count !== 'number' || count < 1)) {
    return `Invalid possession count: ${count}.`;
  }

  const character = resolvePossessionCharacter(characterKey);
  if (!character) {
    return `Invalid character key: ${characterKey}.`;
  }
  if (!character.possessions) {
    character.possessions = [];
  }

  const possessionName = name.trim();
  const index = character.possessions.findIndex((possession) =>
    possessionMatches(possession, possessionName, type)
  );
  const isPlayer = character.key === gs.player.key;
  if (index === -1) {
    return isPlayer
      ? `You do not have ${possessionName}.`
      : `${character.name} does not have ${possessionName}.`;
  }

  const possession = character.possessions[index];
  const have = possession.count ?? 1;
  if (count !== undefined && have > count) {
    possession.count = have - count;
  } else {
    character.possessions.splice(index, 1);
  }

  if (isPlayer) {
    return `You no longer have ${possessionName}.`;
  }
  return `${character.name} no longer has ${possessionName}.`;
}
