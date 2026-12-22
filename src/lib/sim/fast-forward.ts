import { ActionType, NarrationType, type Action } from '../_model';
import { gs, resetBattleState, saveStateToLocalStorage, uiState } from '../_state';
import { getRandomFromArray } from '../_utils/random';
import { performAction, setPossibleActions } from './actions';
import { getConjurationOtions } from './actions/artificery';
import { addCardToDeck } from './deck';
import { acceptGiftCard } from './effects/gifts';
import { chooseLegendaryReward, recordBattleResult } from './ongoing-battle';
import { sceneWaitingOnLegendaryReward } from './legendaries';
import {
  nextScene,
  playPendingPeriodEvent,
  resumeEventAfterBattle,
  selectOfferedEvent,
  selectOption,
} from './scene';

const NARRATION_KEEP = 24;

export interface FastForwardResult {
  ok: boolean;
  message: string;
}

/**
 * Play the current sim forward until `targetDay` (that morning, before its choices).
 * First event option, one league match a day against a random opponent, conjure with
 * no materials (first result, added to the first deck). Enchanting is skipped.
 * A free period with nothing to do advances the clock. Battles are a coin flip.
 */
export async function fastForwardToDay(targetDay: number): Promise<FastForwardResult> {
  if (!Number.isInteger(targetDay) || targetDay < 1) {
    return { ok: false, message: 'Usage: /ff <day>' };
  }
  if (gs.time.day >= targetDay) {
    return { ok: true, message: `Already on day ${gs.time.day} ${gs.time.period}.` };
  }

  const savedHeadless = uiState.isHeadless === true;
  uiState.isHeadless = true;
  const startedDay = gs.time.day;
  const maxSteps = Math.max(500, (targetDay - startedDay + 1) * 200);
  let steps = 0;
  let previous = '';
  let loggedDay = -1;
  let outcome: FastForwardResult | undefined;

  try {
    while (gs.time.day < targetDay) {
      if (steps >= maxSteps) {
        outcome = {
          ok: false,
          message: `Stopped after ${steps} steps on ${where()}. ${blocker()} ${statusLine()}`,
        };
        break;
      }
      if (gs.time.day !== loggedDay) {
        loggedDay = gs.time.day;
        console.log(`[ff] day ${gs.time.day} ${gs.time.period}`);
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      const mark = snapshot();
      if (mark === previous) {
        outcome = {
          ok: false,
          message: `Stopped on ${where()}: ${blocker()} ${statusLine()}`,
        };
        break;
      }
      previous = mark;
      await step();
      trimNarration();
      steps += 1;
    }
    outcome ??= {
      ok: true,
      message: `Fast-forwarded from day ${startedDay} to ${where()}. ${statusLine()}`,
    };
    return outcome;
  } catch (error) {
    console.error('[ff] failed', error);
    const detail = error instanceof Error ? error.message : String(error);
    return {
      ok: false,
      message: `Fast-forward failed on ${where()}: ${detail}. ${statusLine()}`,
    };
  } finally {
    uiState.isHeadless = savedHeadless;
    saveStateToLocalStorage('quicksave');
  }
}

async function step() {
  acceptPendingGifts();

  if (gs.ongoingBattle) {
    await resolveOpenBattle();
    return;
  }

  if (sceneWaitingOnLegendaryReward()) {
    chooseLegendaryReward(0);
    return;
  }

  const event = gs.scene.event;
  if (event && event.options.length > 0) {
    await selectOption(event.options[0]);
    if (gs.ongoingBattle) await resolveOpenBattle();
    return;
  }

  if (gs.scene.pendingPeriodEvent) {
    playPendingPeriodEvent();
    return;
  }

  const offer = gs.scene.periodEventOffer;
  if (offer && offer.events.length > 0) {
    selectOfferedEvent(offer.events[0].eventKey);
    if (gs.ongoingBattle) await resolveOpenBattle();
    return;
  }

  if (
    gs.scene.selectingNextPlace ||
    (gs.scene.awaitingPlacePick && gs.scene.actions.length === 0)
  ) {
    nextScene();
    return;
  }

  const guardian = gs.scene.actions.find(
    (action) => action.actionType === ActionType.StartMatch && action.actionParameters?.placeKey
  );
  if (guardian) {
    await playMatch(guardian, false);
    return;
  }

  const league = gs.scene.actions.find(
    (action) => action.actionType === ActionType.StartMatch && !action.actionParameters?.placeKey
  );
  if (league && !gs.league.playedToday) {
    if (await playMatch(league, true)) return;
  }

  const conjure = gs.scene.actions.find((action) => action.actionType === ActionType.Conjure);
  if (conjure && !gs.time.longActionPerformed) {
    if (await playConjure(conjure)) return;
  }

  const wait = gs.scene.actions.find((action) => action.actionType === ActionType.Wait);
  if (wait) {
    await performAction(wait);
    return;
  }

  if (gs.scene.actions.length === 0) {
    setPossibleActions();
  }
}

/** Random win or loss, then the same return path the victory modal uses. */
async function resolveOpenBattle() {
  if (!gs.ongoingBattle) return;
  await recordBattleResult(Math.random() < 0.5);
  if (gs.ongoingBattle) resumeEventAfterBattle();
  resetBattleState();
  while (sceneWaitingOnLegendaryReward()) {
    chooseLegendaryReward(0);
  }
}

async function playMatch(action: Action, pickOpponent: boolean): Promise<boolean> {
  const playerDeckKey = optionValues(action.missingParameters?.playerDeckKey)[0];
  if (!playerDeckKey) return false;
  const parameters: Record<string, string> = { playerDeckKey };
  if (pickOpponent) {
    const opponents = optionValues(action.missingParameters?.opponentKey);
    if (opponents.length === 0) return false;
    parameters.opponentKey = getRandomFromArray(opponents);
  }
  await performAction({
    ...action,
    actionParameters: { ...action.actionParameters, ...parameters },
    missingParameters: {},
  });
  if (gs.ongoingBattle) await resolveOpenBattle();
  return true;
}

/** Conjure with an empty tray and take the first result. Returns false to fall through to wait. */
async function playConjure(action: Action): Promise<boolean> {
  try {
    const options = await getConjurationOtions(
      {
        ...action.actionParameters,
        source: 'conjure',
        resources: [],
      },
      'player'
    );
    const result = options[0];
    if (!result) return false;
    await performAction({
      ...action,
      actionParameters: { ...result },
      missingParameters: {},
    });
    const deck = gs.player.decks[0];
    if (deck) addCardToDeck(deck, result.template);
    return true;
  } catch (error) {
    console.error('[ff] conjure failed', error);
    return false;
  }
}

function acceptPendingGifts() {
  for (const entry of gs.scene.narration) {
    if (entry.type !== NarrationType.GiftCardChoice || entry.cardIds?.length) continue;
    const card = entry.cardTemplates?.[0];
    if (!card) continue;
    const gifted = acceptGiftCard(card);
    entry.cardTemplates = [gifted];
    entry.cardIds = [gifted.id];
    const deck = gs.player.decks[0];
    if (deck) addCardToDeck(deck, gifted);
  }
}

function trimNarration() {
  const extra = gs.scene.narration.length - NARRATION_KEEP;
  if (extra > 0) gs.scene.narration.splice(0, extra);
}

function optionValues(
  value: Array<string | [string, string]> | number | undefined
): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((entry) => (Array.isArray(entry) ? entry[0] : entry));
}

function snapshot(): string {
  return [
    gs.time.day,
    gs.time.period,
    gs.scene.event?.key ?? '',
    gs.scene.event?.nodeKey ?? '',
    gs.scene.event?.options[0]?.text ?? '',
    gs.scene.pendingPeriodEvent?.eventKey ?? '',
    (gs.scene.periodEventOffer?.events ?? []).map((event) => event.eventKey).join(','),
    gs.scene.selectingNextPlace ? 'place' : '',
    gs.scene.pendingGuardianPlaceKey ?? '',
    gs.ongoingBattle ? 'battle' : '',
    gs.time.longActionPerformed ? 'long' : '',
    gs.league.playedToday ? 'played' : '',
    gs.scene.actions.map((action) => `${action.actionType}:${action.label ?? ''}`).join(','),
    gs.player.placeKey,
    String(gs.player.gold),
    String(gs.player.collection.length),
    String(Object.keys(gs.storyTags).length),
  ].join('|');
}

function where(): string {
  return `day ${gs.time.day} ${gs.time.period}`;
}

function blocker(): string {
  if (gs.ongoingBattle) {
    const name = gs.ongoingBattle.opponentDisplayName ?? gs.ongoingBattle.opponentKey;
    return `Unfinished battle vs ${name}.`;
  }
  if (gs.scene.event && gs.scene.event.options.length > 0) {
    return `Event ${gs.scene.event.key} (“${gs.scene.event.options[0].text}”) did not move on.`;
  }
  if (gs.scene.pendingPeriodEvent) {
    return `Could not continue “${gs.scene.pendingPeriodEvent.label}”.`;
  }
  if (gs.scene.periodEventOffer && gs.scene.periodEventOffer.events.length > 0) {
    const labels = gs.scene.periodEventOffer.events.map((event) => event.label).join('; ');
    return `Could not start an offered event (${labels}).`;
  }
  if (gs.scene.pendingGuardianPlaceKey) {
    return `Guardian still blocking ${gs.scene.pendingGuardianPlaceKey}.`;
  }
  if (gs.scene.selectingNextPlace) return 'Still choosing a place.';
  const labels = gs.scene.actions.map((action) => action.label ?? action.actionType);
  return labels.length ? `Nothing advanced (${labels.join(', ')}).` : 'Nothing to do.';
}

function statusLine(): string {
  const points = gs.league.rankings.find((row) => row.characterKey === gs.player.key)?.points;
  const league = gs.league.season
    ? `season ${gs.league.season}${points != null ? `, ${points} pts` : ''}`
    : 'league not started';
  const deck = gs.player.decks[0];
  const cards = deck
    ? `${deck.cards.length} in deck, ${gs.player.collection.length} owned`
    : `${gs.player.collection.length} owned, no deck`;
  return `${league}; ${cards}; ${gs.player.gold} gold. Quicksaved.`;
}
