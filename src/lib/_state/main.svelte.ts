import { npcs } from '@/data/npcs';
import { PLACES, REGIONS } from '@/data/sim/places';
import { type BattleState, type GameState, type UiState } from '../_model';
import { defaultBattleState } from '../battle';
import { cancelAiSession } from '../battle/ai/session';
import { rebuildWorkingEventTemplates } from '../sim/events';
import {
  checkLegendaryQuestTriggers,
  migrateLegendaryCardBehaviors,
  sceneWaitingOnLegendaryReward,
} from '../sim/legendaries';
import { initChatTopics } from '../sim/chat-topics';
import { defaultGameState, initSim } from '../sim/init';
import { getGame, getLatestGame, saveGame, type SaveGame } from './save-games';
import { uiState } from './state-ui.svelte';

const LOCAL_STORAGE_KEY_BATTLE = 'academyBattleState';
const LOCAL_STORAGE_KEY_UI = 'academyUiState';

export const gs: GameState = $state(defaultGameState);
export const bs: BattleState = $state(defaultBattleState);

export const saveStateToLocalStorage = (id: string = 'quicksave'): void => {
  try {
    // gs goes to IndexedDB to have multiple named saves if needed
    const savedGame: SaveGame = {
      id,
      createdAt: new Date(),
      gameState: JSON.parse(JSON.stringify(gs)),
    };
    saveGame(savedGame);
    // bs and ui in local storage for now
    localStorage.setItem(LOCAL_STORAGE_KEY_BATTLE, JSON.stringify(bs));
    localStorage.setItem(LOCAL_STORAGE_KEY_UI, JSON.stringify(uiState));
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
  }
};

export const loadGameStateFromLocalStorage = async (id: string) => {
  try {
    // sim state
    const savedState = id ? await getGame(id) : await getLatestGame();
    if (savedState) {
      const parsedState: GameState & {
        events?: { occurred?: string[]; unlocked?: string[] };
      } = savedState.gameState;
      Object.assign(gs, parsedState);
      // Catalog places/regions added after a save was created stay available.
      gs.places = { ...structuredClone(PLACES), ...gs.places };
      gs.regions = { ...REGIONS, ...gs.regions };
      const { ensureShopStock, maybeRestockShops } = await import('../sim/shop');
      ensureShopStock();
      maybeRestockShops();
      // Story tags + migration from older saves that used events.occurred / unlocked.
      const storyTags: Record<string, number> = { ...(parsedState.storyTags ?? {}) };
      for (const key of parsedState.events?.occurred ?? []) {
        if ((storyTags[key] ?? 0) < 1) storyTags[key] = 1;
      }
      for (const key of parsedState.events?.unlocked ?? []) {
        if ((storyTags[key] ?? 0) < 1) storyTags[key] = 1;
      }
      gs.storyTags = storyTags;
      delete (gs as { events?: unknown }).events;
      // Older saves predate later resource types (e.g. Farid's Pearls).
      gs.player.resources = {
        ...defaultGameState.player.resources,
        ...gs.player.resources,
      };
      // Older saves predate player focus.
      if (typeof gs.player.focus !== 'number') {
        gs.player.focus = defaultGameState.player.focus;
      }
      if (typeof gs.player.maxFocus !== 'number') {
        gs.player.maxFocus = defaultGameState.player.maxFocus;
      }
      if (!gs.player.artifacts) {
        gs.player.artifacts = { patterns: [], tools: [], trinkets: [] };
      } else {
        gs.player.artifacts.patterns ??= [];
        gs.player.artifacts.tools ??= [];
        gs.player.artifacts.trinkets ??= [];
      }
      if (!Array.isArray(gs.player.artifactProgress)) {
        gs.player.artifactProgress = [];
      }
      if (!gs.player.equippedArtifacts) {
        gs.player.equippedArtifacts = { tool: null, trinket: null };
      }
      if (typeof gs.player.lastArtifactEquipChangeDay !== 'number') {
        gs.player.lastArtifactEquipChangeDay = 0;
      }
      delete (gs as { rumors?: unknown }).rumors;
      gs.characters = mergeSavedCharacters(parsedState.characters);
      for (const character of Object.values(gs.characters)) {
        delete (character as { memories?: unknown }).memories;
        character.matchesRecord ??= { won: 0, lost: 0 };
        character.activityHistory ??= {};
      }
      if (!Array.isArray(gs.chatTopics)) {
        gs.chatTopics = [];
      }
      if (!Array.isArray(gs.chatTopicTexts)) {
        gs.chatTopicTexts = [];
      }
      if (!gs.legendaryCards) {
        gs.legendaryCards = {};
      }
      migrateLegendaryCardBehaviors();
      await initChatTopics({ keepExisting: true });
      rebuildWorkingEventTemplates();
      checkLegendaryQuestTriggers();
      if (
        gs.scene.pendingPeriodEvent ||
        gs.scene.periodEventOffer ||
        gs.scene.selectingNextPlace ||
        sceneWaitingOnLegendaryReward()
      ) {
        gs.scene.actions = [];
      }
    } else {
      await initSim();
    }

    // battle state
    const savedBattleState = localStorage.getItem(LOCAL_STORAGE_KEY_BATTLE);
    if (savedBattleState) {
      const parsedBattleState: BattleState = JSON.parse(savedBattleState);
      Object.assign(bs, parsedBattleState);
    }

    // ui state
    const saveduiState = localStorage.getItem(LOCAL_STORAGE_KEY_UI);
    if (saveduiState) {
      const parseduiState: UiState = JSON.parse(saveduiState);
      Object.assign(uiState, parseduiState);
      console.log('Ui state loaded from localStorage', uiState.currentView);
    }

    // Older sessions could reset battle localStorage on victory/concede while leaving
    // IndexedDB mid-match (actions cleared, ongoingBattle set). That shows Sim with
    // no actions. Recover by finishing the match transition.
    if (gs.ongoingBattle && bs.turn <= 0) {
      if (gs.ongoingBattle.resume) {
        gs.scene.pendingEventResume = gs.ongoingBattle.resume;
      }
      if (gs.ongoingBattle.resumeFollowUps?.length) {
        gs.scene.pendingFollowUpEvents = gs.ongoingBattle.resumeFollowUps;
      }
      const hadResume =
        !!gs.scene.pendingEventResume || (gs.scene.pendingFollowUpEvents?.length ?? 0) > 0;
      // Dynamic import avoids a circular dependency with sim/scene.
      const { resumeEventAfterBattle } = await import('../sim/scene');
      resumeEventAfterBattle();
      if (
        !hadResume &&
        (gs.scene.actions?.length ?? 0) === 0 &&
        (gs.scene.event?.options?.length ?? 0) === 0 &&
        !gs.scene.pendingPeriodEvent
      ) {
        const { setPossibleActions } = await import('../sim/actions');
        setPossibleActions();
        saveStateToLocalStorage();
      }
    }
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
    return null;
  }
};

/** Catalog characters supply fields added after a save was written. Saved progress overlays them. */
function mergeSavedCharacters(saved: GameState['characters'] | undefined): GameState['characters'] {
  const merged: GameState['characters'] = {};
  for (const [key, catalog] of Object.entries(npcs)) {
    merged[key] = structuredClone(catalog);
  }
  for (const [key, character] of Object.entries(saved ?? {})) {
    merged[key] = merged[key] ? { ...merged[key], ...character } : character;
  }
  return merged;
}

export const resetBattleState = (): void => {
  try {
    cancelAiSession();
    // Reset to default battle state
    Object.assign(bs, defaultBattleState);
    // Save the reset state to localStorage
    localStorage.setItem(LOCAL_STORAGE_KEY_BATTLE, JSON.stringify(bs));
  } catch (error) {
    console.error('Failed to reset battle state:', error);
  }
};

export const getCurrentBattleState = () => {
  return JSON.parse(JSON.stringify({ ...bs }));
};

export const populateBattleState = (state: BattleState) => {
  Object.assign(bs, state);
};
