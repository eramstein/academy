import {
  getCardImagePath,
  getEventImagePath,
  getEventImageRefs,
  resolveEventImageFileName,
} from '@/lib/_utils/asset-paths';
import { ActivityType, type CardTemplate, type DayPeriod, type ScheduledActivity } from '../_model';
import { Emotion, NarrationType } from '../_model/enums-sim';
import type {
  AttributeCheck,
  CraftingKnowledgeGain,
  EventImageSize,
  Job,
  Mentions,
  Narration,
} from '../_model/model-sim';
import { gs } from '../_state';
import { getRandomFromArray } from '../_utils/random';
import type { TransactionParameters } from './actions';
import {
  getActivityIllustrationRefs,
  probeFirstExistingImage,
} from './activity-image';
import { actionTemplates, getActionTemplateMeta } from './cards/action-templates';
import { formatKeywordLabel, KEYWORD_KEYS } from './cards/keywords';
import { readChatTopicText, textsForActivity, textsForTopic } from './chat-topics';
import { getWeekDay, WEEK_DAYS } from './time';

const ACTIVITY_NARRATION: Record<ActivityType, string> = {
  [ActivityType.Class]: 'in class',
  [ActivityType.Work]: 'working',
  [ActivityType.Social]: 'socializing',
  [ActivityType.Date]: 'on a date',
  [ActivityType.Training]: 'training',
  [ActivityType.Study]: 'studying',
  [ActivityType.Tournament]: 'competing',
  [ActivityType.Exam]: 'taking an exam',
  [ActivityType.Event]: 'an event occured',
  [ActivityType.Adventure]: 'adventuring',
  [ActivityType.LeagueCeremony]: 'attending the league ceremony',
  [ActivityType.Sports]: 'playing sports',
  [ActivityType.Hangout]: 'hanging out',
};

export function narrate(narration: Narration) {
  gs.scene.narration.push({
    ...narration,
    mentions: narration.mentions ?? findMentions(narration.text),
  });
}

function findMentions(text: string): Mentions {
  const mentions: Mentions = { keywords: [], characters: [], actions: [] };
  let remaining = text;

  const candidates: { type: keyof Mentions; word: string; id: string }[] = [
    ...Object.values(gs.characters).map((character) => ({
      type: 'characters' as const,
      word: character.name,
      id: character.key,
    })),
    ...KEYWORD_KEYS.flatMap((key) => {
      const label = formatKeywordLabel(key);
      const words = label === key ? [key] : [label, key];
      return words.map((word) => ({ type: 'keywords' as const, word, id: key }));
    }),
    ...Object.keys(actionTemplates).flatMap((key) => {
      const label = getActionTemplateMeta(key)?.label ?? formatKeywordLabel(key);
      const words = label === key ? [key] : [label, key];
      return words.map((word) => ({ type: 'actions' as const, word, id: key }));
    }),
  ].sort((a, b) => b.word.length - a.word.length);

  for (const { type, word, id } of candidates) {
    const match = remaining.match(new RegExp(`\\b${escapeRegExp(word)}\\b`, 'i'));
    if (match) {
      mentions[type].push([match[0], id]);
      remaining = remaining.replace(match[0], ' '.repeat(match[0].length));
    }
  }

  return mentions;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Push a check into the narration stream. */
export function narrateAttributeCheck(attributeCheck: AttributeCheck): string {
  const id = crypto.randomUUID();
  narrate({
    id,
    text: '',
    type: NarrationType.AttributeCheck,
    attributeCheck,
  });
  return id;
}

/** After the roll resolves, fill short stock narration for a previously pending check. */
export function resolveAttributeCheckNarration(id: string, attributeCheck: AttributeCheck) {
  const entry = gs.scene.narration.find((narration) => narration.id === id);
  if (!entry) return;
  entry.attributeCheck = attributeCheck;
  const text = attributeCheckText(attributeCheck);
  entry.text = text;
  entry.mentions = findMentions(text);
}

function attributeCheckText(attributeCheck: AttributeCheck): string {
  const verb = attributeCheck.critical
    ? attributeCheck.success
      ? 'brilliantly succeed through'
      : 'catastrophically falter despite'
    : attributeCheck.success
      ? 'succeed through'
      : 'fall short despite';
  return `You ${verb} your ${attributeCheck.attribute}.`;
}

export function narrateText(
  text: string,
  options?: {
    title?: string;
    characterKey?: string;
    emotion?: Emotion;
    image?: string;
    /** Pre-resolved asset URL (built-in or mod); wins over `image`. */
    imageUrl?: string;
    imageSize?: EventImageSize;
    eventKey?: string;
  }
) {
  const id = crypto.randomUUID();
  const imageFile = options?.image
    ? resolveEventImageFileName(options.eventKey ?? '', options.image)
    : undefined;
  const imageUrl = options?.imageUrl ?? (imageFile ? getEventImagePath(imageFile) : undefined);
  const imageSize = imageUrl ? (options?.imageSize ?? 'small') : undefined;
  if (imageUrl && imageSize === 'large') {
    gs.scene.image = imageUrl;
  }
  narrate({
    id,
    text,
    type: NarrationType.Text,
    ...(options?.title ? { title: options.title } : {}),
    ...(options?.characterKey ? { characters: [options.characterKey] } : {}),
    ...(options?.emotion ? { emotion: options.emotion } : {}),
    ...(imageUrl ? { imageUrl, imageSize } : {}),
  });

  // Prefer images/events/, then any mod that ships the same filename.
  if (!options?.imageUrl && imageFile) {
    const provisionalUrl = imageUrl;
    void probeFirstExistingImage(getEventImageRefs(imageFile)).then((ref) => {
      if (!ref) return;
      const resolved = ref.url;
      if (resolved === provisionalUrl) return;
      const entry = gs.scene.narration.find((n) => n.id === id);
      if (entry && entry.imageUrl === provisionalUrl) {
        entry.imageUrl = resolved;
      }
      if (imageSize === 'large' && gs.scene.image === provisionalUrl) {
        gs.scene.image = resolved;
      }
    });
  }
}

export function narrateNewPeriod(day: number, period: DayPeriod) {
  narrate({
    id: crypto.randomUUID(),
    text: `${WEEK_DAYS[getWeekDay(day) - 1]} ${period}`,
    type: NarrationType.NewPeriod,
    day,
    period,
  });
}

/** Post-match chat: pick a ChatTopicText for win/lose, preferring the opponent's voice. */
export async function narrateMatchResult(won: boolean, opponentKey: string) {
  if (gs.time.day === 1) return;

  const title = won ? 'Match won' : 'Match loss';
  const topicKey = won ? 'match-chat-on-win' : 'match-chat-on-lose';
  const texts = await textsForTopic(topicKey);
  const dedicated = texts.filter((text) => text.npcKey === opponentKey);
  const pool =
    dedicated.length > 0 ? dedicated : texts.filter((text) => !text.npcKey);

  if (pool.length > 0) {
    const line = getRandomFromArray(pool);
    const prose = await readChatTopicText(line);
    if (prose) {
      const speakerKey = line.npcKey ?? opponentKey;
      const firstName =
        (gs.characters[speakerKey]?.name ?? speakerKey).split(/\s+/)[0] ?? speakerKey;
      narrateText(prose.replaceAll('your companion', firstName), {
        title,
        characterKey: speakerKey,
      });
      return;
    }
  }

  narrateText(won ? 'Victory!' : 'Defeat...', { title, characterKey: opponentKey });
}

export function narrateLegendaryQuestSuccess(card: CardTemplate, prompt: string) {
  narrate({
    id: crypto.randomUUID(),
    title: card.name,
    text: `You fulfilled the quest: ${prompt}`,
    type: NarrationType.LegendaryQuest,
    imageUrl: getCardImagePath(card.imageFileName),
    cardTemplates: [card],
  });
}

export function narrateCraftingKnowledgeGain(gain: CraftingKnowledgeGain) {
  const text =
    gain.previous < 1
      ? `You learn ${gain.label}.`
      : `You raise your ${gain.label} knowledge to ${gain.level}.`;
  narrate({
    id: crypto.randomUUID(),
    text,
    type: NarrationType.CraftingKnowledge,
    craftingKnowledgeGain: gain,
  });
}

export function narrateCardConjured(cardId: string, text: string) {
  narrate({
    id: crypto.randomUUID(),
    text,
    type: NarrationType.ConjuredCard,
    cardIds: [cardId],
  });
}

export function narrateGiftCardChoice(cards: CardTemplate[], text: string) {
  narrate({
    id: crypto.randomUUID(),
    text,
    type: NarrationType.GiftCardChoice,
    cardTemplates: cards,
  });
}

export function narrateCardEncanted(oldCard: CardTemplate, newCard: CardTemplate, text: string) {
  narrate({
    id: crypto.randomUUID(),
    text,
    type: NarrationType.ConjuredCard,
    cardTemplates: [oldCard, newCard],
  });
}

export function narrateTransaction(transaction: TransactionParameters) {
  const resourceParts = Object.entries(transaction.items?.resources ?? {})
    .filter(([, count]) => (count ?? 0) > 0)
    .map(([type, count]) => `${count} ${type.replace(/_/g, ' ').toLowerCase()}`);
  const possessionParts = Object.entries(transaction.items?.possessions ?? {})
    .filter(([, name]) => typeof name === 'string' && name.trim())
    .map(([, name]) => (name as string).trim());
  const itemText = [...resourceParts, ...possessionParts].join(', ') || 'nothing';
  narrate({
    id: crypto.randomUUID(),
    text: `You spent ${transaction.cost} gold to purchase ${itemText}.`,
    type: NarrationType.Transaction,
    transaction: transaction,
  });
}

export function narrateJobResult(job: Job, outcome: boolean, gold: number) {
  narrate({
    id: crypto.randomUUID(),
    text: outcome ? `You succeeded at ${job.name}.` : `You failed at ${job.name}.`,
    type: NarrationType.JobResult,
    gold,
  });
}

export function narrateRelationUpdate(characterKey: string, tagText: string) {
  const character = gs.characters[characterKey];
  const firstName = (character?.name ?? characterKey).split(/\s+/)[0] ?? characterKey;
  narrate({
    id: crypto.randomUUID(),
    text: tagText,
    type: NarrationType.RelationUpdate,
    characters: [characterKey],
    title: `${firstName} · relation update`,
  });
}

/** Prefer a ChatTopicText that fits a participant and this activity; else a short stock line. */
export async function narrateScheduledActivity(activity: ScheduledActivity) {
  const npcKeys = activity.participants.filter(
    (key) => key !== gs.player.key && key !== 'player'
  );
  const illustration = await probeFirstExistingImage(getActivityIllustrationRefs(activity));
  // Large: replaces the Location panel (same as event scene art), not the book portrait.
  const imageOpts = illustration
    ? { imageUrl: illustration.url, imageSize: 'large' as const }
    : {};

  const lines = await textsForActivity(activity.type, npcKeys, activity.placeKey);
  if (lines.length > 0) {
    const line = getRandomFromArray(lines);
    const prose = await readChatTopicText(line);
    if (prose) {
      const companionKey = line.npcKey ?? npcKeys[0];
      const companionName = companionKey
        ? (gs.characters[companionKey]?.name ?? companionKey).split(/\s+/)[0]
        : undefined;
      narrateText(companionName ? prose.replaceAll('your companion', companionName) : prose, {
        ...(companionKey ? { characterKey: companionKey } : {}),
        ...imageOpts,
      });
      return;
    }
  }

  const others = npcKeys
    .map((key) => gs.characters[key]?.name ?? key)
    .filter(Boolean);
  const phrase = ACTIVITY_NARRATION[activity.type] ?? activity.type;
  if (others.length === 0) {
    narrateText(`You are ${phrase}.`, imageOpts);
    return;
  }
  const withWhom =
    others.length === 1
      ? others[0]
      : `${others.slice(0, -1).join(', ')} and ${others[others.length - 1]}`;
  narrateText(`You are ${phrase} with ${withWhom}.`, imageOpts);
}
