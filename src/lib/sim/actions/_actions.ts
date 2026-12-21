import type { Action, Job } from '@/lib/_model';
import { ActionType } from '@/lib/_model/enums-sim';
import { gs } from '@/lib/_state';
import {
  teachAbility,
  teachColor,
  type TeachAbilityParameters,
  type TeachColorParameters,
} from '../effects/teach';
import { getJobActions, performJob } from '../jobs';
import { getLessonActions, getStudyActions } from '../lesson';
import { narrateText } from '../narration';
import { sceneWaitingOnLegendaryReward } from '../legendaries';
import {
  nextScene,
  sceneWaitingOnEventChoice,
  setSceneEvents,
} from '../scene';
import { formatActivityShortLabel, getNextPeriodScheduledActivity } from '../schedule';
import { getNextPeriod } from '../time';
import { actionLimitKey, isActionUnderPeriodLimit } from './_action-types';
import {
  conjureCard,
  invokeCard,
  type CardCreationParameters,
  type CardCreationResult,
} from './artificery';
import {
  craftArtifact,
  getCraftArtifactActions,
  type CraftArtifactParameters,
} from './craft-artifact';
import {
  augmentCard,
  disenchantCard,
  distillCard,
  type AugmentParameters,
  type DisenchantParameters,
  type DistillParameters,
} from './enchanting';
import { invite, type InviteParameters } from './invitation';
import { getLeagueMatchActions, startMatch, type StartMatchParameters } from './match';
import { move, type MoveParameters } from './move';
import { negotiate, type NegotiateParameters } from './negotiation';
import {
  gatherResources,
  getGatherActions,
  type GatherResourcesParameters,
} from './gather';
import {
  getRelationalActions,
  getSocializeActions,
  socialize,
  type SocializeParameters,
} from './socialize';
import { activateLegendary, type ActivateLegendaryParameters } from './legendary';
import { getTradeCardActions, tradeCards, type TradeCardsParameters } from './trade';
import { getShopActions, transaction, type TransactionParameters } from './transaction';
import { wait } from './wait';

function capitalizePeriod(period: string): string {
  return period.charAt(0).toUpperCase() + period.slice(1);
}

export function getPossibleActions(): Action[] {
  const actions: Action[] = [];

  actions.push(...getSocializeActions());
  actions.push(...getCraftArtifactActions());
  actions.push(...getLessonActions());
  actions.push(...getStudyActions());
  actions.push(...getShopActions());
  actions.push(...getJobActions());
  actions.push(...getRelationalActions());
  actions.push(...getLeagueMatchActions());
  actions.push(...getTradeCardActions());
  actions.push(...getGatherActions());

  // check if the number of actions is limited by period
  let filteredActions = actions.filter((action) => isActionUnderPeriodLimit(action));

  // if a long action has already been performed, filter the other long ones
  if (gs.time.longActionPerformed) {
    filteredActions = filteredActions.filter((action) => !action.isLongAction);
  }

  // prepare next activity
  const nextPeriod = capitalizePeriod(getNextPeriod());
  const nextActivity = getNextPeriodScheduledActivity();
  const label = nextActivity
    ? `${nextPeriod}: ${formatActivityShortLabel(nextActivity)}`
    : nextPeriod;
  filteredActions.push({
    label,
    actionType: ActionType.Wait,
    isLongAction: true,
    actionParameters: {},
    missingParameters: {},
  });

  return filteredActions;
}

export async function performAction(action: Action) {
  console.log('performing action', action, gs.scene.actions);
  const result = actionFunctions[action.actionType](action.actionParameters);
  // Only yield for real async actions — Promise.resolve(sync) still defers a
  // microtask and lets the UI paint a half-updated scene (book height bump).
  const resultText = result instanceof Promise ? await result : result;
  const limitKey = actionLimitKey(action);
  if (limitKey) {
    gs.time.usedActions[limitKey] = (gs.time.usedActions[limitKey] ?? 0) + 1;
  }
  if (resultText) {
    narrateText(resultText);
  }
  if (action.isLongAction) {
    gs.time.longActionPerformed = true;
  }
  // Socialize (and similar) may already have claimed the scene with a choosable event.
  // Optionless events resolve immediately and must not leave actions cleared.
  if (sceneWaitingOnEventChoice() || sceneWaitingOnLegendaryReward()) {
    gs.scene.actions = [];
    return;
  }
  // Move into a guarded place installs its own challenge action — do not overwrite it.
  if (gs.scene.pendingGuardianPlaceKey) {
    return;
  }
  gs.scene.event = undefined;
  setSceneEvents();
  if (sceneWaitingOnEventChoice()) {
    return;
  }
  if (
    action.actionType === ActionType.Wait ||
    (action.isLongAction && gs.scene.actions.filter((action) => !action.isLongAction).length === 0)
  ) {
    nextScene();
    return;
  }
}

export function setPossibleActions() {
  if (sceneWaitingOnLegendaryReward()) {
    gs.scene.actions = [];
    return;
  }
  gs.scene.actions = getPossibleActions();
  console.log('setPossibleActions', gs.scene.actions);
  // if no actions are available, end the scene
  if (gs.scene.actions.length === 0) {
    console.log('no actions available, ending scene');
    nextScene();
  }
}

const actionFunctions: Record<
  ActionType,
  (parameters: Record<string, any>) => string | Promise<string>
> = {
  [ActionType.Transaction]: (parameters) => transaction(parameters as TransactionParameters),
  [ActionType.Negotiate]: (parameters) => negotiate(parameters as NegotiateParameters),
  [ActionType.Move]: (parameters) => move(parameters as MoveParameters),
  [ActionType.Wait]: () => wait(),
  [ActionType.Socialize]: (parameters) => socialize(parameters as SocializeParameters),
  [ActionType.StartMatch]: (parameters) => startMatch(parameters as StartMatchParameters),
  [ActionType.Augment]: (parameters) => augmentCard(parameters as AugmentParameters),
  [ActionType.Distill]: (parameters) => distillCard(parameters as DistillParameters),
  [ActionType.Disenchant]: (parameters) => disenchantCard(parameters as DisenchantParameters),
  [ActionType.Conjure]: (parameters) =>
    conjureCard(parameters as CardCreationResult, parameters.characterKey ?? 'player'),
  [ActionType.Invoke]: (parameters) =>
    invokeCard(parameters as CardCreationParameters, parameters.characterKey ?? 'player'),
  [ActionType.PerformJob]: (parameters) => performJob(parameters.job as Job),
  [ActionType.StudyColors]: (parameters) => teachColor(parameters as TeachColorParameters),
  [ActionType.StudyAbilities]: (parameters) => teachAbility(parameters as TeachAbilityParameters),
  [ActionType.Invite]: (parameters) => invite(parameters as InviteParameters),
  [ActionType.CraftArtifact]: (parameters) =>
    craftArtifact(parameters as CraftArtifactParameters),
  [ActionType.TradeCards]: (parameters) => tradeCards(parameters as TradeCardsParameters),
  [ActionType.GatherResources]: (parameters) =>
    gatherResources(parameters as GatherResourcesParameters),
  [ActionType.ActivateLegendary]: (parameters) =>
    activateLegendary(parameters as ActivateLegendaryParameters),
};
