import type { TransactionParameters } from '../sim/actions';
import type { SkillCheckDifficultyName } from '../sim/attribute-checks';
import type { EventTrigger } from '../sim/events';
import type { CardColor } from './enums-battle';
import type {
  ActionType,
  ActivityType,
  CharacterGender,
  CharacterTrait,
  ChatTopicType,
  ClassType,
  DayPeriod,
  Emotion,
  EventEffectType,
  JobType,
  NarrationType,
  PossessionType,
  RelationTag,
  ResourceType,
  SchoolName,
  SubscriptionType,
} from './enums-sim';
import type { CardTemplate, LegendaryQuest, UnitKeywords } from './model-battle';

export interface GameState {
  time: {
    day: number;
    period: DayPeriod;
    term: number;
    playedLeagueMatch: boolean;
    longActionPerformed: boolean;
    /** Counts toward ActionsLimitByPeriod keys (e.g. hangout), not necessarily ActionType. */
    usedActions: Partial<Record<string, number>>;
    /** NPCs hung out with this period — socialize with them is blocked until the next period. */
    hungOutWith: string[];
    /** One Trade Cards action per calendar day. */
    tradedCardsToday: boolean;
    /** Shop week index last filled; restocks when the current week is later. */
    shopRestockWeek: number;
  };
  characters: Record<string, Npc>;
  player: Player;
  places: Record<string, Place>;
  regions: Record<string, Region>;
  scene: Scene;
  scheduledActivities: ScheduledActivity[];
  league: League;
  ongoingBattle: OngoingBattle | null;
  storyTags: Record<string, number>;
  chatTopics: ChatTopic[];
  /** Lines created during play. Authored lines stay in the chat topic files. */
  chatTopicTexts: ChatTopicText[];
  legendaryCards: Record<string, LegendaryCardBehavior>; // card name as key
}

export interface ChatTopic {
  key: string;
  type: ChatTopicType;
  knownByNpcKeys?: string[]; // only these NPCs will know about the topic, if not set it's public info
  excludeNpcKeys?: string[]; // these NPCs will never talk about the topic
  usage: {
    useOnlyOnce?: boolean;
    lastUsedOnDay: number;
    textUsedKey: string;
    generatedOnDay: number;
    priority?: number; // 3 = highest priority, 0 = lowest priority. Defaults to 0.
  };
}

/** Player choice on an interactive hangout beat. Omit `nextNode` to end the hangout. */
export interface ChatTopicOption {
  /** Button prompt shown to the player. */
  text: string;
  /** Open this key in `nodes`. Omit to close the hangout after this choice. */
  nextNode?: string;
  effects?: EventEffect[];
}

/** Later beat reached only via a hangout option `nextNode`. */
export interface ChatTopicNode {
  text: string;
  options?: ChatTopicOption[];
  /** Applied when this beat opens (before options). */
  effects?: EventEffect[];
}

export interface ChatTopicText {
  /** Defaults to topicKey (+ _N if needed) when omitted in authored JSON. */
  key?: string;
  topicKey: string;
  text: string;
  activityType?: ActivityType;
  placeKey?: string;
  npcKey?: string;
  relationProgress?: Partial<RelationProgress>;
  relationTags?: RelationTag[];
  storyTags?: Record<string, number>;
  /**
   * When set, hangout presents this line as a choosable scene event.
   * Flat hangouts omit `options` and stay single-narration.
   */
  options?: ChatTopicOption[];
  /** Beats opened by option `nextNode` keys. */
  nodes?: Record<string, ChatTopicNode>;
}

/** Where to continue an event after the Battle view closes. */
export interface OngoingBattleResume {
  eventKey: string;
  nextNode: string;
}

export interface OngoingBattle {
  playerDeck: Deck;
  opponentDeck: Deck;
  opponentKey: string;
  isLeagueMatch: boolean;
  /** Set when a `start_match` effect should reopen an event beat after the fight. */
  resume?: OngoingBattleResume;
  /** `follow_up_event` keys deferred until the Battle view closes. */
  resumeFollowUps?: string[];
  /** Place being gated by a guardian fight; set instead of an NPC opponent. */
  guardianPlaceKey?: string;
  /** Ephemeral card pool for guardian or authored story decks. */
  opponentCollection?: CardTemplate[];
  /** Display name when the opponent is not an NPC (e.g. place guardians). */
  opponentDisplayName?: string;
  ante?: Ante;
  /** Legendary quests offered because those cards are in the player deck. */
  legendaryQuests?: OngoingBattleLegendaryQuest[];
}

export interface OngoingBattleLegendaryQuest {
  cardName: string;
  card: CardTemplate;
  prompt: string;
  quest: LegendaryQuest;
}

export interface Ante {
  gold?: { player: number; opponent: number };
  cards?: { player: string[]; opponent: string[] };
}

export interface League {
  season: number;
  rankings: { characterKey: string; points: number }[];
  records: Record<string, { opponentKey: string; won: boolean }[]>;
  playedToday: boolean;
  pastWinners: string[];
}

/** Next mandatory event, parked so narration does not chain on its own. */
export interface PendingPeriodEvent {
  eventKey: string;
  label: string;
}

/** One optional event the player may start this period. At most one is played. */
export interface OfferedPeriodEvent {
  eventKey: string;
  /** Authored event name. */
  title: string;
  /** Button label. A travel offer reads like "Go see Emma at the Library". */
  label: string;
  /** Spoiler-free hint under the label, when the template has one. */
  invitationText?: string;
  /** Set when the event belongs to a character arc, so the panel can show a portrait. */
  characterKey?: string;
  /** Portrait expression when the template names one. */
  emotion?: Emotion;
  /** Where a travel offer moves the player before the event starts. */
  placeKey?: string;
}

export interface PeriodEventOffer {
  events: OfferedPeriodEvent[];
  /** Skip continues the scheduled activity. Otherwise skip opens the map. */
  skipToActivity: boolean;
}

export interface Scene {
  narration: Narration[];
  event: SceneEvent | undefined; // current event the player has to react to
  eventsThisPeriod: number; // number of visible events that have triggered this period
  actions: Action[]; // list of proactive actions the player can do currently
  /**
   * Next mandatory event parked after one already fired this period.
   * Shown as a single continue button so narration does not chain automatically.
   */
  pendingPeriodEvent?: PendingPeriodEvent;
  /**
   * Up to three optional events offered when no mandatory event fired.
   * The player starts one, or skips.
   */
  periodEventOffer?: PeriodEventOffer;
  /** A mandatory event already played; optional events stay closed for the period. */
  mandatoryEventPlayed?: boolean;
  /** The player started or skipped this period's optional event. */
  optionalEventResolved?: boolean;
  /** Travel event waiting until a guardian lets the player in. */
  pendingOfferedEventKey?: string;
  /**
   * Free period with nowhere to be yet. After events, the map asks where to go.
   * Cleared once the player picks a place or leaves for an optional event.
   */
  awaitingPlacePick?: boolean;
  selectingNextPlace?: boolean; // whether the player is selecting a next place
  /** Place the player tried to enter that is gated by an undefeated guardian. */
  pendingGuardianPlaceKey?: string;
  image?: string;
  /**
   * Result of the most recent finished match. Used by `last_match_won` /
   * `last_match_lost` triggers (nodes, options, passages). Undefined until a match ends.
   */
  lastMatchWon?: boolean;
  /** Parked while the Battle modal is up; applied when the player returns to Sim. */
  pendingEventResume?: OngoingBattleResume;
  /** Parked `follow_up_event` keys while the Battle modal is up. */
  pendingFollowUpEvents?: string[];
  /** Reward choices waiting after a fulfilled legendary quest. First offer is current. */
  pendingLegendaryRewards?: PendingLegendaryRewardOffer[];
  /**
   * Post-match scene work (guardian, event resume, actions) parked until the
   * player picks a legendary reward.
   */
  pendingMatchSettlement?: boolean;
}

export interface SceneEvent {
  key: string;
  /** Set while a later beat of this event is showing. Absent on the root beat. */
  nodeKey?: string;
  text: string;
  options: EventOption[];
}

export interface EventOption {
  text: string;
  outcome: EventOutcome;
}

export interface EventOutcome {
  action?: Action;
  effects?: EventEffect[];
  /** When set, roll on select; apply successEffects or failureEffects instead of effects. */
  attributeCheck?: EventOptionAttributeCheck;
  /**
   * Open this node after a direct option instead of ending the event.
   * Resolved when the choice is offered; a locked node is omitted.
   */
  nextNode?: string;
  /** Skill-check success beat, already resolved against node triggers. Omit to end. */
  successNode?: string;
  /** Skill-check failure beat, already resolved against node triggers. Omit to end. */
  failureNode?: string;
}

export interface EventEffect {
  type: EventEffectType;
  parameters: Record<string, any>;
}

/**
 * Effect with optional extra conditions. Omit or leave `triggers` empty to always
 * apply (same as a bare effect before this shape). Used on `EventTemplate.effects`
 * (on fire) and `EventNode.effects` (on enter). Options still use bare `EventEffect[]`.
 */
export interface EventTemplateEffect {
  effect: EventEffect;
  triggers?: EventTrigger[];
}

export type EventImageSize = 'small' | 'medium' | 'large';

/** Authored skill check on an event option: roll attribute vs difficulty, then branch effects. */
export interface EventOptionAttributeCheck {
  attribute: keyof Attributes;
  difficulty: SkillCheckDifficultyName;
  successEffects?: EventEffect[];
  failureEffects?: EventEffect[];
  /** Node to open when the check succeeds. Falls back to the option `nextNode`. */
  successNode?: string;
  /** Node to open when the check fails. Falls back to the option `nextNode`. */
  failureNode?: string;
}

// An event template defines when a scene event triggers and how to generate its options
export interface EventTemplate {
  key: string;
  title?: string;
  text: string;
  optionTemplates: EventOptionTemplate[];
  triggers: EventTrigger[];
  /** Applied on fire when each entry's triggers match (or have none). Before options. */
  effects?: EventTemplateEffect[];
  characterArc?: string; // npc key
  emotion?: Emotion;
  image?: string;
  /** When set, move the player and involved characters here when the event starts. */
  place?: string;
  imageSize?: EventImageSize;
  passages?: Record<string, EventPassage>;
  /**
   * Later beats in this same event. The template itself is the root beat.
   * An option `nextNode` opens one of these instead of ending the event.
   * Entering a node does not stamp the event again.
   */
  nodes?: Record<string, EventNode>;
  priority?: number; // events with the highest priority number trigger first
  silent?: boolean; // if true, the event applies its effects but isn't added to the scene, and isn't considered by the scene director
  invitationText?: string; // short hint of what the event is about, without spoilers
}

/** A beat inside an event. Reached only through an option `nextNode` (or a skill-check branch node). */
export interface EventNode {
  text: string;
  optionTemplates: EventOptionTemplate[];
  /** Checked when the previous beat's options are built. Empty means always enterable. */
  triggers?: EventTrigger[];
  /** Applied on enter when each entry's triggers match (or have none). Before this beat's passages and options. */
  effects?: EventTemplateEffect[];
  title?: string;
  emotion?: Emotion;
  image?: string;
  imageSize?: EventImageSize;
  passages?: Record<string, EventPassage>;
}

export interface EventPassage {
  variants: {
    triggers: EventTrigger[];
    text: string;
  }[];
  fallback?: string;
}

export interface EventOptionTemplate {
  text: string;
  actionTemplate?: ActionTemplate;
  /** Direct effects when the option is chosen (no skill check). */
  effects?: EventEffect[];
  /** Alternative to effects: roll, then apply success or failure effects. */
  attributeCheck?: EventOptionAttributeCheck;
  triggers?: EventTrigger[];
  /** Open this node instead of ending the event. Omit to end, as before. */
  nextNode?: string;
}

export interface ActionTemplate {
  actionTemplate: string;
  args: Record<string, any>;
}

export interface Narration {
  id: string;
  /** Optional heading for authored event beats. */
  title?: string;
  text: string;
  type: NarrationType;
  mentions?: Mentions;
  attributeCheck?: AttributeCheck;
  skipCheckText?: boolean;
  /** Action being narrated when there is no attribute check (e.g. socialize). */
  attemptedAction?: Action;
  /** Static event / scene art URL. */
  imageUrl?: string;
  /** Display size for static event art. */
  imageSize?: EventImageSize;
  cardIds?: string[];
  cardTemplates?: CardTemplate[];
  day?: number;
  period?: DayPeriod;
  characters?: string[];
  emotion?: Emotion;
  won?: boolean;
  /** Keyword/action crafting knowledge raised after a match (or similar). */
  craftingKnowledgeGain?: CraftingKnowledgeGain;
  transaction?: TransactionParameters;
  gold?: number;
}

export interface CraftingKnowledgeGain {
  kind: 'keyword' | 'action';
  key: string;
  label: string;
  level: number;
  previous: number;
}

// First string is the word appearing in the text, second is id
export interface Mentions {
  keywords: string[][];
  characters: string[][];
  actions: string[][];
}

export interface ScheduledActivity {
  type: ActivityType;
  participants: string[];
  placeKey: string;
  day: number;
  period: DayPeriod;
  jobId?: string;
  eventId?: string;
}

export interface ClassActivity extends ScheduledActivity {
  classType: ClassType;
}

export interface AttributeCheck {
  success: boolean;
  critical: boolean;
  roll: number;
  attribute: string;
  difficulty: string;
  target: number;
  attemptedAction?: Action;
  /** Focus available when the check started (for commit UI). */
  availableFocus?: number;
  /** Focus spent on this check (+5 to the target each). */
  usedFocus?: number;
  /** Waiting for the player to commit focus before rolling. */
  pending?: boolean;
}

export interface Action {
  label?: string;
  actionType: ActionType;
  actionParameters: Record<string, any>;
  missingParameters?: Record<string, Array<string | [string, string]> | number>;
  isLongAction: boolean;
}

export interface Character {
  key: string;
  name: string;
  gold: number;
  placeKey: string;
  attributes: Attributes;
  subscriptions: Partial<Record<SubscriptionType, number>>;
  decks: Deck[];
  collection: CardTemplate[];
  resources: Record<ResourceType, number>;
  craftingKnowledge: CardKnowledge;
  craftingSkills: CardCraftingSkills;
  colorMasteryPoints: ColorMasteryPoints;
  jobs: Job[];
  possessions: Possession[];
  artifacts: {
    patterns: string[];
    tools: ArtifactTool[];
    trinkets: ArtifactTrinket[];
  };
}

export interface Possession {
  type: PossessionType;
  name: string;
  description: string;
  count?: number;
}

export interface Job {
  id: string;
  jobType: JobType;
  name: string;
  description: string;
  payPerActivity: number;
  employerKey: string;
  placeKey: string;
  schedule: Schedule;
}

export interface Player extends Character {
  maxFocus: number;
  focus: number;
  /** Unfinished crafts. `colorCost.cost` is how many cells of that color are filled. */
  artifactProgress: { key: string; colorCost: { color: CardColor; cost: number }[] }[];
  equippedArtifacts: { tool: ArtifactTool | null; trinket: ArtifactTrinket | null };
  /**
   * Calendar day of the last voluntary equip/unequip change.
   * Missing or 0 means never changed (equip freely).
   */
  lastArtifactEquipChangeDay?: number;
}

export interface Npc extends Character {
  gender: CharacterGender;
  age: number;
  school?: SchoolName;
  favoriteColors: CardColor[];
  relationProgress: RelationProgress;
  relationArc: { title?: string; text: string; image?: string }[];
  relationTags: RelationTag[];
  activityHistory: Partial<Record<ActivityType, number>>;
  bio: string;
  favoritePlaces: Record<string, number>;
  matchesRecord: { won: number; lost: number };
  personality: Personality;
  knownTraits: KnownTrait[];
  tcgSkill: number;
  routines: NpcRoutine[];
}

export interface NpcRoutine {
  days: number[]; // week days, 1 to 7
  periods: DayPeriod[]; // morning, afternoon, evening
  activityType: ActivityType;
  placeKey: string;
  description: string;
  isKnown?: boolean;
}

export interface KnownTrait {
  title: string;
  description: string;
}

export interface Personality {
  traits: Partial<Record<CharacterTrait, boolean>>;
  speechExamples: string[]; // way of talking, mannerisms, etc.
  humor: string; // sense of humor, favorite style of humor, etc.
  conflicts: string; // how they react to conflict and arguments, etc.
  habits: string[]; // typical patterns of behavior, etc.
}

export interface RelationProgress {
  friendship: number;
  respect: number;
  love: number;
  rivalry: number;
}

export interface Place {
  key: string;
  name: string;
  description: string;
  regionKey: string;
  itemsOnSale?: {
    resources?: Partial<Record<ResourceType, { price: number; count: number }>>;
    possessions?: { type: PossessionType; name: string; price: number; count: number }[];
  };
  locked?: boolean;
  guardian?: PlaceGuardian;
}

export interface PlaceGuardian {
  key: string;
  name: string;
  description: string;
  deck: Deck;
  defeated: boolean;
}

export interface Region {
  key: string;
  name: string;
  description: string;
}

export interface Deck {
  key: string;
  name: string;
  cards: string[];
  lands: string[];
}

export interface DeckBlueprint {
  key: string;
  name: string;
  cards: CardTemplate[];
  lands: CardTemplate[];
  learntKeywords: string[];
  learntActions: string[];
}

export interface Attributes {
  dexterity: number;
  intelligence: number;
  vitality: number;
  charisma: number;
  aura: number;
}

export interface CardKnowledge {
  keywords?: Partial<Record<keyof UnitKeywords, number>>;
  actions?: Partial<Record<string, number>>;
}

export interface ColorMasteryPoints {
  green: number;
  blue: number;
  red: number;
  black: number;
}

export interface CardCraftingSkills {
  mastery: number;
  erudition: number;
  inspiration: number;
}

export interface Schedule {
  date?: {
    /** Offset from today in days (`0` = today). Minimum start when `dayOfWeek` is set. */
    day?: number;
    period?: DayPeriod;
    /** 1 = Monday … 7 = Sunday. Target the next matching weekday at or after `day`. */
    dayOfWeek?: number;
  };
  /**
   * When true, schedule on the soonest free slot for date.period (default evening).
   * Search starts at today + date.day (default 0); if that slot is taken, the next free
   * day with the same period is used. With date.dayOfWeek, advances by full weeks instead.
   */
  nextFree?: boolean;
  recurrence?: {
    maxCount?: number;
    daysOfWeek?: number[];
    period?: DayPeriod;
  };
}

export interface Artifact {
  patternKey: string;
  /** Key into `artifacts_spritesheet.json` / the full-artifacts icon sheet. */
  image?: string;
  name: string;
  description: string;
  colorCost: { color: CardColor; cost: number }[];
  pieces: ArtifactPiece[];
  requiredPatterns?: string[];
}

/** One recipe option for a piece. Keys are `gold` or a ResourceType (camelCase aliases allowed). */
export type ArtifactResourceCost = Partial<Record<ResourceType | 'gold', number>>;

export interface ArtifactPiece {
  name: string;
  /** Player pays exactly one alternative per piece. */
  alternativeResourcesCost: ArtifactResourceCost[];
}

export interface ArtifactTool extends Artifact {
  skillBonuses: CardCraftingSkills;
}

export interface ArtifactTrinket extends Artifact {
  attributeBonuses: Attributes;
}

export interface LegendaryQuestOffer {
  prompt: string;
  /** Single trigger (authored JSON) or a list that must all match, like events. */
  trigger?: EventTrigger;
  triggers?: EventTrigger[];
  quest: LegendaryQuest;
}

export interface LegendaryCardBehavior {
  possibleQuests: LegendaryQuestOffer[];
  possibleRewards: LegendaryReward[];
  initialCard: CardTemplate;
  /** Quests whose triggers have matched and are waiting on a match. */
  activeQuests?: LegendaryQuestOffer[];
}

export interface LegendaryReward {
  storyTag?: { tag: string; label: string; count: number };
  gold?: number;
  card?: CardTemplate;
  /** If chosen, this legendary card becomes the given template. */
  upgradeTo?: CardTemplate;
}

/** One fulfilled quest's sampled rewards, waiting on a player choice. */
export interface PendingLegendaryRewardOffer {
  cardName: string;
  card: CardTemplate;
  prompt: string;
  choices: LegendaryReward[];
}
