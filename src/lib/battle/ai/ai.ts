import { config } from '@/lib/_config';
import {
  AiTurnStrategy,
  CardType,
  isUnitCard,
  type BattleState,
  type Player,
  type SpellCard,
  type UnitCard,
} from '@/lib/_model';
import { bs, uiState } from '@/lib/_state';
import { isBoardSizeFull } from '../boards';
import { canAttack } from '../combat';
import { isPayable } from '../cost';
import { canMove } from '../move';
import { getAiPlayer, isLiveBattle, usePlayerColorAbility } from '../player';
import { nextTurn } from '../turn';
import AiWorker from './ai.worker?worker';
import { applyCandidate, candidateLabel } from './apply';
import { getColorToIncrement, incrementRandomColor } from './colors';
import { getAiGoals } from './goals';
import { usePlayerLandAbility } from './lands';
import { PersonaType, WeightPreset, type AiPersona, type Candidate, type PossibleActions } from './model';
import { candidateStillLegal, lethalPlanLabel, planObviousLethal } from './obvious-lethal';
import { AiPersonaToType } from './personas/mappings';
import { chooseAction } from './search';
import { beginAiSession, isAiSessionActive } from './session';
import { getAiStrategy, getWeightPreset } from './strategy';

const AI_PERSONA: PersonaType = PersonaType.Normal;
const MAX_ACTIONS_SAFETY_NET = 100;
let actionsPlayedthisTurn = 0;
/** null until the first decision of this turn. Empty means normal search. */
let lethalPlan: Candidate[] | null = null;
let lethalPass = false;
export let simulatedNextTurn: BattleState | null = null;

function aiTurnContinues(session: number): boolean {
  return (
    isAiSessionActive(session) && isLiveBattle() && bs.playerIdWon === null && !bs.isPlayersTurn
  );
}

export function playAiTurn() {
  if (uiState.isHeadless) return;
  const session = beginAiSession();
  actionsPlayedthisTurn = 0;
  lethalPlan = null;
  lethalPass = false;
  if (config.aiPolicy === 'heuristic') {
    playHeuristicTurn(session);
    return;
  }
  const preset = getWeightPreset();
  bs.aiState.strategy = presetToStrategy(preset);
  bs.aiState.goals = [];
  bs.aiState.dismissedCards = {};
  setTimeout(() => {
    void loopSearch(session);
  }, 500);
}

async function loopSearch(session: number) {
  if (!aiTurnContinues(session)) return;
  actionsPlayedthisTurn++;
  if (actionsPlayedthisTurn > MAX_ACTIONS_SAFETY_NET) {
    console.log('AI safety net, passing', actionsPlayedthisTurn);
    nextTurn();
    return;
  }

  if (lethalPlan === null) {
    try {
      const plan = planObviousLethal();
      if (plan) {
        lethalPlan = plan.actions;
        // Wins script the lethal attacks then pass. Blocks only force the setup;
        // afterward search plays the rest of the turn (attacks, spend, etc.).
        lethalPass = plan.reason === 'win';
        bs.aiState.strategy = plan.reason === 'win' ? AiTurnStrategy.Attack : AiTurnStrategy.Defend;
        console.log('AI obvious lethal', lethalPlanLabel(plan));
      } else {
        lethalPlan = [];
      }
    } catch (error) {
      console.warn('AI lethal plan failed, using search', error);
      lethalPlan = [];
    }
  }
  if (lethalPlan.length > 0) {
    const next = lethalPlan[0];
    if (!candidateStillLegal(next)) {
      console.warn('AI lethal script stalled', candidateLabel(next));
      lethalPlan = [];
      lethalPass = false;
    } else {
      lethalPlan.shift();
      try {
        applyCandidate(next);
      } catch (error) {
        console.warn('AI lethal action failed, using search', error);
        lethalPlan = [];
        lethalPass = false;
      }
      if (!aiTurnContinues(session)) return;
      // More script left, win-forced pass, or block setup done → next loop tick
      // (block then falls into search; win hits lethalPass below).
      setTimeout(() => {
        void loopSearch(session);
      }, config.aiActionInterval);
      return;
    }
  }
  if (lethalPass) {
    nextTurn();
    return;
  }

  try {
    const decision = await chooseAction();
    if (!aiTurnContinues(session)) return;
    if (decision.candidate.kind === 'pass') {
      nextTurn();
      return;
    }
    applyCandidate(decision.candidate);
  } catch (error) {
    if (!aiTurnContinues(session)) return;
    console.warn('AI search failed, passing', error);
    nextTurn();
    return;
  }

  if (!aiTurnContinues(session)) return;
  setTimeout(() => {
    void loopSearch(session);
  }, config.aiActionInterval);
}

function presetToStrategy(preset: WeightPreset): AiTurnStrategy {
  if (preset === WeightPreset.Aggro) return AiTurnStrategy.Attack;
  if (preset === WeightPreset.Defend) return AiTurnStrategy.Defend;
  return AiTurnStrategy.Normal;
}

function playHeuristicTurn(session: number) {
  const persona: AiPersona = AiPersonaToType[AI_PERSONA];

  bs.aiState.strategy = getAiStrategy(AI_PERSONA);
  bs.aiState.goals = getAiGoals(AI_PERSONA);
  bs.aiState.dismissedCards = {};

  setTimeout(() => {
    loopAiActions(persona, session);
  }, 500);
}

async function loopAiActions(persona: AiPersona, session: number) {
  if (!aiTurnContinues(session)) return;
  actionsPlayedthisTurn++;

  const possibleActions = getPossibleActions(false);
  simulatedNextTurn = await evaluateMove(bs, 'EVALUATE_PASS_TURN');
  if (!aiTurnContinues(session)) return;

  if (possibleActions.count === 0 || actionsPlayedthisTurn > MAX_ACTIONS_SAFETY_NET) {
    console.log('No actions screenLeft, passing', actionsPlayedthisTurn);
    nextTurn();
    return;
  }

  if (possibleActions.playerAbility) {
    usePlayerAbility(persona, getAiPlayer());
  } else {
    persona.executeAction(possibleActions);
  }

  if (!aiTurnContinues(session)) {
    return;
  }

  setTimeout(() => {
    loopAiActions(persona, session);
  }, config.aiActionInterval);
}

function usePlayerAbility(persona: AiPersona, player: Player) {
  const neededColor = getColorToIncrement(player);
  if (neededColor) {
    usePlayerColorAbility(player, neededColor);
  } else {
    const playedAbility = usePlayerLandAbility(player);
    if (!playedAbility) {
      incrementRandomColor(player);
    }
  }
}

function getPossibleActions(isLeaderPlayer: boolean): PossibleActions {
  const leader = isLeaderPlayer ? bs.players[0] : bs.players[1];
  const leaderUnits = bs.units.filter((u) => u.ownerPlayerId === leader.id);
  const boardFull = isBoardSizeFull(leader);
  const deployableUnits = boardFull
    ? []
    : (leader.hand.filter(
        (unit) => isUnitCard(unit) && isPayable(unit) && !bs.aiState.dismissedCards[unit.id]
      ) as UnitCard[]);
  const playableSpells = leader.hand.filter(
    (spell) =>
      spell.type === CardType.Spell && isPayable(spell) && !bs.aiState.dismissedCards[spell.id]
  ) as SpellCard[];
  const unitsWhoCanMove = boardFull ? [] : leaderUnits.filter((unit) => canMove(unit));
  const unitsWhoCanAttack = leaderUnits
    .filter((unit) => canAttack(unit))
    .filter((unit) => unit.power > 0);
  const playerAbility = !leader.abilityUsed;
  return {
    deployableUnits,
    playableSpells,
    unitsWhoCanMove,
    unitsWhoCanAttack,
    playerAbility,
    count:
      deployableUnits.length +
      unitsWhoCanMove.length +
      unitsWhoCanAttack.length +
      playableSpells.length +
      (playerAbility ? 1 : 0),
  };
}

/**
 * Runs a simulation in a worker to see "what if" a certain action is taken.
 */
export async function evaluateMove(
  snapshot: BattleState,
  type: 'EVALUATE_PASS_TURN'
): Promise<BattleState> {
  return new Promise((resolve) => {
    const worker = new AiWorker();

    worker.onmessage = (event) => {
      const { resultingState } = event.data;
      worker.terminate();
      resolve(resultingState);
    };

    worker.postMessage({
      type,
      snapshot: JSON.parse(JSON.stringify(snapshot)),
    });
  });
}
