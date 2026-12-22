import type { CardColor, Player } from '../_model';
import { bs, uiState } from '../_state';
import { soundManager } from './sound';
import { checkIfPlayerLost } from './win';

export function damagePlayer(player: Player, damage: number) {
  player.life -= damage;
  checkIfPlayerLost(player);
}

export function getOpposingPlayer(playerId: number): Player {
  return playerId === 0 ? bs.players[1] : bs.players[0];
}

/** True while a match is in progress and both players are still on the battle state. */
export function isLiveBattle(): boolean {
  return bs.turn > 0 && bs.players.length >= 2;
}

export function isHumanPlayer(playerId: number): boolean {
  return playerId === 0;
}

/** The unit's controller is the player who may move, attack, and activate right now. */
export function isUnitsTurn(unit: { ownerPlayerId: number }): boolean {
  const activeId = bs.isPlayersTurn ? 0 : 1;
  return unit.ownerPlayerId === activeId;
}

export function getHumanPlayer(): Player {
  return bs.players[0];
}

export function getAiPlayer(): Player {
  return bs.players[1];
}

export function untapPlayer(player: Player) {
  player.abilityUsed = false;
}

export function incrementColor(player: Player, color: CardColor, value: number) {
  player.colors[color] = (player.colors[color] || 0) + value;
  if (!uiState.isHeadless) {
    // Trigger animation
    uiState.battle.colorBeingIncremented = color;
    // Reset animation after a short delay
    setTimeout(() => {
      uiState.battle.colorBeingIncremented = null;
    }, 500);
  }
}

export function usePlayerColorAbility(player: Player, color: CardColor) {
  if (player.colors[color] === undefined || player.abilityUsed) {
    return;
  }
  if (!uiState.isHeadless) soundManager.playSound('button2');
  incrementColor(player, color, 1);
  player.abilityUsed = true;
}

export function addMana(player: Player, amount: number) {
  player.mana += amount;
}
