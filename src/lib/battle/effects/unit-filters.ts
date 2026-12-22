import {
  CardType,
  isDeployedUnit,
  isPosition,
  type CardColor,
  type Land,
  type Player,
  type Position,
  type UnitDeployed,
  type UnitKeywords,
  type UnitStatuses,
} from '@/lib/_model';
import { UnitType } from '@/lib/_model/enums-battle';
import { bs } from '@/lib/_state';
import { getAdjacentUnits, getClosestEnnemyInRow } from '../unit';

export interface UnitFilterArgs {
  // references
  unit?: UnitDeployed;
  land?: Land;
  position?: Position;
  player?: Player;
  all?: boolean;
  // relative to the references
  self?: boolean;
  addSelf?: boolean;
  excludeSelf?: boolean;
  sameRow?: boolean;
  sameColumn?: boolean;
  allies?: boolean;
  ennemies?: boolean;
  adjacent?: boolean;
  inFrontOf?: boolean;
  // absolute
  unitType?: UnitType;
  hasKeyword?: keyof UnitKeywords;
  hasStatus?: keyof UnitStatuses | 'any';
  color?: CardColor;
}

export function filterUnits(filterArgs: UnitFilterArgs): UnitDeployed[] {
  // `all` means the whole board is eligible. Other flags still narrow that set,
  // and excludeSelf still removes the reference unit.
  if (filterArgs.self && filterArgs.unit) {
    return [filterArgs.unit];
  }
  const relativeToPlayerId =
    filterArgs.player?.id ?? filterArgs.unit?.ownerPlayerId ?? filterArgs.land?.ownerPlayerId;
  const relativeToPosition = filterArgs.position ??
    filterArgs.unit?.position ?? { row: filterArgs.land?.position ?? 0, column: 0 };
  const closestEnnemyInRow =
    filterArgs.inFrontOf && filterArgs.unit ? getClosestEnnemyInRow(filterArgs.unit) : undefined;
  let validUnits = bs.units.filter((u) => {
    let valid = true;
    if (filterArgs.sameRow && u.position.row !== relativeToPosition?.row) {
      valid = false;
    }
    if (filterArgs.inFrontOf && closestEnnemyInRow?.instanceId !== u.instanceId) {
      valid = false;
    }
    if (filterArgs.sameColumn && u.position.column !== relativeToPosition?.column) {
      valid = false;
    }
    if (filterArgs.allies && u.ownerPlayerId !== relativeToPlayerId) {
      valid = false;
    }
    if (filterArgs.ennemies && u.ownerPlayerId === relativeToPlayerId) {
      valid = false;
    }
    if (
      filterArgs.adjacent &&
      filterArgs.unit &&
      !getAdjacentUnits(u.position).includes(filterArgs.unit)
    ) {
      valid = false;
    }
    if (
      filterArgs.adjacent &&
      filterArgs.position &&
      !getAdjacentUnits(filterArgs.position).includes(u)
    ) {
      valid = false;
    }
    if (filterArgs.unitType && !u.unitTypes?.includes(filterArgs.unitType)) {
      valid = false;
    }
    if (
      filterArgs.color &&
      !u.colors?.some((entry) => entry.color === filterArgs.color && entry.count > 0)
    ) {
      valid = false;
    }
    if (filterArgs.hasKeyword && !u.keywords?.[filterArgs.hasKeyword]) {
      valid = false;
    }
    if (filterArgs.hasStatus === 'any') {
      const statuses = u.statuses;
      if (!statuses || !Object.values(statuses).some(Boolean)) {
        valid = false;
      }
    } else if (filterArgs.hasStatus && !u.statuses?.[filterArgs.hasStatus]) {
      valid = false;
    }
    return valid;
  });
  if (filterArgs.addSelf && filterArgs.unit) {
    validUnits.push(filterArgs.unit);
  }
  if (filterArgs.excludeSelf && filterArgs.unit) {
    validUnits = validUnits.filter((u) => u.instanceId !== filterArgs.unit!.instanceId);
  }
  return validUnits;
}

export type UnitPhraseOptions = {
  /** Chosen target the filter is measured from, e.g. "target unit". */
  anchor?: string;
  /**
   * each — every matching unit.
   * one — a single matching unit, for trigger text.
   * random — one random matching unit.
   * A number — that many random matching units.
   */
  pick?: 'each' | 'one' | 'random' | number;
  /** addSelf on an effect includes both; on a trigger it matches either. */
  includeSelf?: 'and' | 'or';
};

const PLURAL_TYPES: Record<string, string> = {
  elf: 'elves',
  dwarf: 'dwarves',
  undead: 'undead',
};

function readableName(key: string): string {
  return key.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
}

function pluralize(word: string): string {
  const lower = word.toLowerCase();
  if (PLURAL_TYPES[lower]) {
    return PLURAL_TYPES[lower];
  }
  if (lower.endsWith('s')) {
    return lower;
  }
  return `${lower}s`;
}

function indefinite(noun: string): string {
  // "unit" starts with a vowel letter but takes "a".
  if (/^uni/i.test(noun)) {
    return 'a';
  }
  return /^[aeiou]/i.test(noun) ? 'an' : 'a';
}

function hasNarrowing(filter: UnitFilterArgs): boolean {
  return !!(
    filter.sameRow ||
    filter.sameColumn ||
    filter.allies ||
    filter.ennemies ||
    filter.adjacent ||
    filter.inFrontOf ||
    filter.unitType ||
    filter.hasKeyword ||
    filter.hasStatus ||
    filter.color
  );
}

function traitPhrase(filter: UnitFilterArgs): string {
  const traits: string[] = [];
  if (filter.hasKeyword) {
    traits.push(`with ${readableName(String(filter.hasKeyword))}`);
  }
  if (filter.hasStatus === 'any') {
    traits.push('with a status');
  } else if (filter.hasStatus) {
    traits.push(`with ${readableName(String(filter.hasStatus))}`);
  }
  return traits.join(' and ');
}

function placePhrase(filter: UnitFilterArgs, anchor?: string): string {
  const asAnchor = anchor ? ` as ${anchor}` : '';
  if (filter.sameRow && filter.sameColumn) {
    return `in the same row and column${asAnchor}`;
  }
  if (filter.sameRow) {
    return `in the same row${asAnchor}`;
  }
  if (filter.sameColumn) {
    return `in the same column${asAnchor}`;
  }
  if (filter.adjacent && anchor) {
    return `adjacent to ${anchor}`;
  }
  return '';
}

function quantify(noun: string, pick: UnitPhraseOptions['pick'], other: boolean): string {
  if (pick === 'one') {
    if (other) {
      return `another ${noun.replace(/^other\s+/, '')}`;
    }
    return `${indefinite(noun)} ${noun}`;
  }
  if (pick === 'random') {
    if (other) {
      return `another random ${noun.replace(/^other\s+/, '')}`;
    }
    return `a random ${noun}`;
  }
  if (typeof pick === 'number') {
    if (other) {
      return `${pick} other random ${noun.replace(/^other\s+/, '')}`;
    }
    return `${pick} random ${noun}`;
  }
  return `each ${noun}`;
}

function includeReference(
  phrase: string,
  filter: UnitFilterArgs,
  options: UnitPhraseOptions
): string {
  const alreadyIncluded =
    !filter.excludeSelf &&
    !filter.adjacent &&
    !filter.ennemies &&
    !filter.inFrontOf &&
    (filter.all || filter.allies || !hasNarrowing(filter));
  if (alreadyIncluded) {
    return phrase;
  }
  const glue = options.includeSelf === 'or' ? 'or' : 'and';
  const ref = options.anchor ?? 'this unit';
  const rest = options.anchor ? phrase.split(options.anchor).join('it') : phrase;
  return `${ref} ${glue} ${rest}`;
}

/** Noun phrase for the units a filter selects, e.g. "each adjacent allied beast". */
export function describeUnits(
  filter: UnitFilterArgs,
  options: UnitPhraseOptions = {}
): string {
  if (filter.self) {
    return 'this unit';
  }
  if (filter.addSelf) {
    return includeReference(describeUnits({ ...filter, addSelf: false }, options), filter, options);
  }

  const pick = options.pick ?? 'each';
  const anchor = options.anchor;
  const trait = traitPhrase(filter);
  const plural = typeof pick === 'number';

  if (filter.inFrontOf && !filter.adjacent && !filter.sameRow && !filter.sameColumn) {
    const type = filter.unitType ? String(filter.unitType).toLowerCase() : '';
    const kind = type ? `enemy ${type}` : 'enemy';
    const of = anchor ? ` of ${anchor}` : '';
    const phrase = `the closest ${kind} in front${of}`;
    return trait ? `${phrase} ${trait}` : phrase;
  }

  if (!hasNarrowing(filter)) {
    const noun = plural ? 'units' : 'unit';
    const described = filter.excludeSelf ? `other ${noun}` : noun;
    return quantify(described, pick, !!filter.excludeSelf && !plural);
  }

  const side = filter.allies ? 'allied' : filter.ennemies ? 'enemy' : '';
  const type = filter.unitType ? String(filter.unitType).toLowerCase() : '';
  const head = type || (side === 'enemy' ? 'enemy' : 'unit');
  const sideWord = side === 'enemy' && head === 'enemy' ? '' : side;
  const adjectives = [
    filter.excludeSelf ? 'other' : '',
    filter.adjacent && !anchor ? 'adjacent' : '',
    sideWord,
    filter.color ? String(filter.color) : '',
  ].filter((part) => part.length > 0);
  const noun = [...adjectives, plural ? pluralize(head) : head].join(' ');
  const place = placePhrase(filter, anchor);
  const described = [quantify(noun, pick, !!filter.excludeSelf && !plural), trait, place]
    .filter((part) => part.length > 0)
    .join(' ');
  return described;
}

/**
 * A sentence for when an ability's trigger range is narrower than the trigger name.
 * Self ranges stay empty: "On Death" already means this unit.
 */
export function getRangeLabel(filterArgs: UnitFilterArgs, triggerType?: string): string {
  if (!filterArgs || filterArgs.self) {
    return '';
  }
  const who = describeUnits(filterArgs, { pick: 'one', includeSelf: 'or' });
  const event = triggerEvent(triggerType);
  if (!event) {
    return `When ${who} causes this.`;
  }
  return `When ${who} ${event}.`;
}

function triggerEvent(triggerType: string | undefined): string | undefined {
  const key = (triggerType ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
  const events: Record<string, string> = {
    'on death': 'dies',
    'on deploy': 'is deployed',
    'after moving': 'moves',
    'before moving': 'is about to move',
    'after combat': 'attacks',
    'before damage': 'is about to take damage',
    'on reach': 'reaches the opposing side',
    'on turn start': 'starts a turn',
    'on card drawn': 'draws a card',
    'on land destroyed': 'is destroyed',
    static: 'is on the board',
    activated: 'is activated',
  };
  return events[key];
}

// helper function to loop units.
// if there are targets, we assume the first one is the units to loop on
// else, only use the range (e.g. all ennemies)
export function getUnitsInRange(
  targets: UnitDeployed[][] | Position[][] | undefined, // assumption: 1st one is units
  range: UnitFilterArgs | undefined,
  sourcePermanent: UnitDeployed | Land,
  player: Player
): UnitDeployed[] {
  let unitsInRange: UnitDeployed[] = [];
  if (targets && targets[0]?.length) {
    const unitsToLoop = targets.filter(isDeployedUnit);
    const positionsToLoop = targets.filter(isPosition);
    unitsToLoop.flat().forEach((u) => {
      unitsInRange = [...unitsInRange, ...(range ? filterUnits({ unit: u, ...range }) : [u])];
    });
    positionsToLoop.flat().forEach((p) => {
      unitsInRange = [...unitsInRange, ...(range ? filterUnits({ position: p, ...range }) : [])];
    });
  } else if (range) {
    const params = { player, ...range };
    if (sourcePermanent?.type === CardType.Unit) {
      params.unit = sourcePermanent as UnitDeployed;
    } else if (sourcePermanent?.type === CardType.Land) {
      params.land = sourcePermanent as Land;
    }
    unitsInRange = filterUnits(params);
  } else if (sourcePermanent && sourcePermanent.type === CardType.Unit) {
    unitsInRange = [sourcePermanent as UnitDeployed];
  }
  return unitsInRange;
}

export function getUnitFromTriggerParam(triggerParams: any, triggerParam: string): UnitDeployed[] {
  if (triggerParams[triggerParam]?.type === CardType.Unit) {
    return [triggerParams[triggerParam]] as UnitDeployed[];
  }
  return [];
}
