import { saveStateToLocalStorage, uiState } from '../../_state';
import { nextTurn } from '../../battle/turn';

export function handleEndTurn() {
  if (uiState.battle.legendaryQuestIntro) return;
  saveStateToLocalStorage();
  nextTurn();
}
