import type { TargetDefinition, UnitEndOfTurnEffects } from '@/lib/_model/model-battle';
import { getTargetLabel } from '../target';
import { describeUnits, type UnitFilterArgs } from './unit-filters';

export type Amount = number | string | undefined;

export function words(key: string): string {
  return key.replace(/([A-Z])/g, ' $1').toLowerCase();
}

export function joinList(parts: string[]): string {
  if (parts.length <= 1) {
    return parts[0] ?? '';
  }
  if (parts.length === 2) {
    return `${parts[0]} and ${parts[1]}`;
  }
  return `${parts.slice(0, -1).join(', ')}, and ${parts[parts.length - 1]}`;
}

export function sentence(text: string): string {
  const body = text.trim().replace(/\s+/g, ' ');
  return /[.!?]$/.test(body) ? body : `${body}.`;
}

export function targetNoun(target: TargetDefinition | undefined): string {
  if (!target) {
    return '';
  }
  return getTargetLabel(target)
    .replace(/^to\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function triggerUnitName(param: string): string {
  switch (param) {
    case 'defender':
      return 'the defending unit';
    case 'attacker':
      return 'the attacking unit';
    case 'mover':
      return 'the moving unit';
    case 'unit':
      return 'that unit';
    default:
      return `the ${words(param)}`;
  }
}

export function countedCards(count: number | string | undefined): string {
  const n = typeof count === 'number' ? count : Number(count);
  if (!n || n < 1 || Number.isNaN(n)) {
    return 'a card';
  }
  return n === 1 ? '1 card' : `${n} cards`;
}

function scaleDynamicLabel(label: string, multiplier: number): string {
  if (!multiplier || multiplier === 1) {
    return label;
  }
  if (multiplier === 2) {
    return `twice ${label}`;
  }
  return `${multiplier} times ${label}`;
}

function pluralType(type: string): string {
  const lower = type.toLowerCase();
  if (lower === 'elf') return 'elves';
  if (lower === 'dwarf') return 'dwarves';
  if (lower === 'undead') return 'undead';
  if (lower.endsWith('s')) return lower;
  return `${lower}s`;
}

function dynamicValueLabel(dynamicValue: unknown): string | undefined {
  let value: string | undefined;
  let unitType: string | undefined;
  let adjacent = false;
  if (typeof dynamicValue === 'string' && dynamicValue) {
    value = dynamicValue;
  } else if (
    dynamicValue &&
    typeof dynamicValue === 'object' &&
    'value' in dynamicValue &&
    typeof (dynamicValue as { value: unknown }).value === 'string'
  ) {
    value = (dynamicValue as { value: string }).value;
    const args = (dynamicValue as { args?: { unitType?: unknown; adjacent?: unknown } }).args;
    if (typeof args?.unitType === 'string' && args.unitType) {
      unitType = args.unitType;
    }
    if (args?.adjacent === true) {
      adjacent = true;
    }
  }
  if (!value) {
    return undefined;
  }
  value = value.replaceAll('ennemies', 'enemies').replaceAll('ennemy', 'enemy');
  if (value === 'max health' || value === 'retaliate') {
    return `its ${value}`;
  }
  let counted = value;
  if (unitType) {
    const type = pluralType(unitType);
    if (value === 'allied units') {
      counted = `allied ${type}`;
    } else if (value === 'enemy units' || value === 'enemies') {
      counted = `enemy ${type}`;
    } else if (value === 'units') {
      counted = type;
    } else {
      counted = `${value} that are ${type}`;
    }
  }
  if (adjacent) {
    counted = `adjacent ${counted}`;
  }
  return `the number of ${counted}`;
}

/** Numeric args are sometimes replaced with phrases like "equal to its energy" by effect primers. */
export function describeAmount(
  amount: Amount,
  dynamicValue?: unknown
): { equalTo?: string; number?: number } {
  if (typeof amount === 'string') {
    const trimmed = amount.trim();
    if (trimmed.startsWith('equal to')) {
      return { equalTo: trimmed };
    }
    const parsed = Number(trimmed);
    if (!Number.isNaN(parsed) && trimmed !== '') {
      return { number: parsed };
    }
    return { equalTo: trimmed };
  }
  const dynamicKey = dynamicValueLabel(dynamicValue);
  if (dynamicKey) {
    const multiplier = typeof amount === 'number' ? amount : 1;
    const dynamicLabel = dynamicKey
      .replaceAll('ennemies', 'enemies')
      .replaceAll('ennemy', 'enemy');
    const value = scaleDynamicLabel(dynamicLabel, multiplier);
    return { equalTo: `equal to ${value}` };
  }
  if (typeof amount === 'number') {
    return { number: amount };
  }
  return {};
}

export function affectedPhrase(
  targets: TargetDefinition[],
  options: {
    fromTriggerParam?: string;
    range?: UnitFilterArgs;
    randomTargets?: number;
  } = {}
): { self: boolean; phrase?: string } {
  const range = options.fromTriggerParam ? undefined : options.range;
  const anchor = targets[0] && range && !range.self ? targetNoun(targets[0]) : undefined;
  if (options.randomTargets) {
    const n = options.randomTargets;
    if (range && !range.self) {
      return {
        self: false,
        phrase: describeUnits(range, {
          anchor,
          pick: n === 1 ? 'random' : n,
          includeSelf: 'and',
        }),
      };
    }
    if (targets[0]) {
      const noun = targetNoun({ ...targets[0], count: n }).replace(/\btarget\b/g, 'random');
      const phrase = /^\d/.test(noun) || noun.startsWith('a ') ? noun : `a ${noun}`;
      return { self: false, phrase };
    }
    return { self: false, phrase: n === 1 ? 'a random unit' : `${n} random units` };
  }
  if (options.fromTriggerParam) {
    return { self: false, phrase: triggerUnitName(options.fromTriggerParam) };
  }
  if (!range || range.self) {
    if (targets[0]) {
      return { self: false, phrase: targetNoun(targets[0]) };
    }
    return { self: true };
  }
  return {
    self: false,
    phrase: describeUnits(range, { anchor, includeSelf: 'and' }),
  };
}

export function cap(text: string): string {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

export function isPluralTarget(phrase: string | undefined): boolean {
  if (!phrase) {
    return false;
  }
  if (/\band\b/.test(phrase)) {
    return true;
  }
  const counted = phrase.match(/^(\d+)\s/);
  if (counted) {
    return Number(counted[1]) !== 1;
  }
  if (/^(each|another|a|an|the|this)\b/.test(phrase)) {
    return false;
  }
  return /\b(units|allies|enemies|beasts|buildings|humans|plants|constructs|elves|dwarves|spirits|cards|lands|cells)\b/.test(
    phrase
  );
}

export function getsClause(phrase: string | undefined, change: string, self: boolean): string {
  if (self) {
    return `This unit gets ${change}`;
  }
  const subject = cap(phrase ?? 'each unit');
  const verb = isPluralTarget(phrase) ? 'get' : 'gets';
  return `${subject} ${verb} ${change}`;
}

export function statFragment(
  label: string,
  amount: Amount,
  dynamicValue?: unknown
): string | undefined {
  if (amount === undefined || amount === 0 || amount === '0') {
    return undefined;
  }
  const described = describeAmount(amount, dynamicValue);
  if (described.equalTo) {
    if (typeof amount === 'number' && !amount) {
      return undefined;
    }
    return `${label} ${described.equalTo}`;
  }
  if (described.number === undefined || described.number === 0) {
    return undefined;
  }
  const signed = described.number > 0 ? `+${described.number}` : `${described.number}`;
  return `${signed} ${label}`;
}

export function describeTemporaryBonus(
  effect: UnitEndOfTurnEffects,
  dynamicValue?: unknown,
  dynamicEffectType?: keyof UnitEndOfTurnEffects
): string {
  const parts = Object.keys(effect).map((key) => {
    const name = words(key);
    if (dynamicValue && dynamicEffectType === key) {
      const described = describeAmount(1, dynamicValue);
      if (described.equalTo) {
        return `${name} ${described.equalTo}`;
      }
    }
    const value = effect[key as keyof UnitEndOfTurnEffects];
    if (value === true || value === undefined) {
      return name;
    }
    if (typeof value === 'number') {
      if (key === 'power' || key === 'retaliate') {
        const signed = value > 0 ? `+${value}` : `${value}`;
        return `${signed} ${name}`;
      }
      return `${name} ${value}`;
    }
    return name;
  });
  return joinList(parts) || 'a temporary bonus';
}

export function magnitudeLabel(described: { equalTo?: string; number?: number }): string {
  if (described.equalTo) {
    return described.equalTo;
  }
  return String(Math.abs(described.number ?? 0));
}

type ParsedEffectLabel =
  | {
      form: 'to';
      verb: string;
      benefit: string;
      target: string;
      trailing: string;
    }
  | {
      form: 'gets';
      benefit: string;
      target?: string;
      trailing: string;
    }
  | { form: 'raw'; text: string };

const TO_TARGET_VERBS = 'Give|Add|Deal|Restore|Apply|Multiply';
const GRANT_VERBS = new Set(['give', 'add']);

function splitBodyAndTrailing(label: string): { body: string; trailing: string } {
  const trimmed = label.trim();
  const match = trimmed.match(/^([^.]+)\.\s*(.*)$/);
  if (!match) {
    return { body: trimmed.replace(/[.!?]$/, ''), trailing: '' };
  }
  return { body: match[1].trim(), trailing: match[2].trim() };
}

function parseEffectLabel(label: string): ParsedEffectLabel {
  const { body, trailing } = splitBodyAndTrailing(label);

  const apply = body.match(/^Apply\s+(.+?)\s+to\s+(.+?)\s+for\s+(.+)$/i);
  if (apply) {
    return {
      form: 'to',
      verb: 'Apply',
      benefit: `${apply[1]} for ${apply[3]}`,
      target: apply[2],
      trailing,
    };
  }

  const toMatch = body.match(new RegExp(`^(${TO_TARGET_VERBS})\\s+(.+)\\s+to\\s+(.+)$`, 'i'));
  if (toMatch) {
    return {
      form: 'to',
      verb: toMatch[1],
      benefit: toMatch[2],
      target: toMatch[3],
      trailing,
    };
  }

  const selfGets = body.match(/^Gets\s+(.+)$/i);
  if (selfGets) {
    return { form: 'gets', benefit: selfGets[1], trailing };
  }

  const subjectGets = body.match(/^(.+?)\s+gets?\s+(.+)$/i);
  if (subjectGets) {
    return {
      form: 'gets',
      target: subjectGets[1],
      benefit: subjectGets[2],
      trailing,
    };
  }

  return { form: 'raw', text: label.trim() };
}

function joinAsSentences(labels: string[]): string {
  return labels
    .map((text) => {
      const trimmed = text.trim();
      return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
    })
    .join(' ');
}

/** Merge effect labels that share a target (used by the combine primer). */
export function combineEffectLabels(labels: string[]): string {
  if (labels.length <= 1) {
    return labels[0] ?? '';
  }

  const parsed = labels.map(parseEffectLabel);
  if (parsed.some((part) => part.form === 'raw')) {
    return joinAsSentences(labels);
  }

  const targetKeys = parsed.map((part) => {
    if (part.form === 'to') {
      return part.target.toLowerCase();
    }
    return (part.target ?? '__self__').toLowerCase();
  });
  if (new Set(targetKeys).size !== 1) {
    return joinAsSentences(labels);
  }

  const sharedKey = targetKeys[0];
  const sharedTarget =
    parsed.find((part) => part.form === 'to')?.target ??
    parsed.find((part) => part.form === 'gets' && part.target)?.target;

  const pieces = parsed.map((part) => {
    if (part.form === 'to') {
      return { verb: part.verb, benefit: part.benefit };
    }
    return { verb: 'Gets', benefit: part.benefit };
  });

  const trailings = [
    ...new Set(
      parsed
        .map((part) => ('trailing' in part ? part.trailing : ''))
        .filter((text): text is string => !!text)
    ),
  ];

  const verbs = pieces.map((piece) => piece.verb.toLowerCase());
  const allGrantOrGets = verbs.every(
    (verb) => GRANT_VERBS.has(verb) || verb === 'gets'
  );
  const sameVerb = verbs.every((verb) => verb === verbs[0]);

  let body: string;
  if (sharedKey === '__self__') {
    body = `This unit gets ${joinList(pieces.map((piece) => piece.benefit))}`;
  } else if (allGrantOrGets || sameVerb) {
    const lead =
      pieces.find((piece) => GRANT_VERBS.has(piece.verb.toLowerCase())) ?? pieces[0];
    if (lead.verb.toLowerCase() === 'gets' && sharedTarget) {
      body = getsClause(sharedTarget, joinList(pieces.map((piece) => piece.benefit)), false);
    } else {
      const verb = lead.verb.toLowerCase() === 'gets' ? 'Give' : cap(lead.verb);
      body = `${verb} ${joinList(pieces.map((piece) => piece.benefit))} to ${sharedTarget}`;
    }
  } else {
    const fragments = pieces.map((piece, index) => {
      if (piece.verb.toLowerCase() === 'gets') {
        return piece.benefit;
      }
      const verb = index === 0 ? cap(piece.verb) : piece.verb.toLowerCase();
      return `${verb} ${piece.benefit}`;
    });
    body = `${joinList(fragments)} to ${sharedTarget}`;
  }

  const combined = sentence(body);
  return trailings.length > 0 ? `${combined} ${trailings.join(' ')}` : combined;
}
