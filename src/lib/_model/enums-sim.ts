export enum DayPeriod {
  Morning = 'morning',
  Afternoon = 'afternoon',
  Evening = 'evening',
}

export enum ChatTopicType {
  Evergreen = 'evergreen',
  Memory = 'memory',
  Routine = 'routine',
  Lore = 'lore',
}

export enum EventEffectType {
  GetDeck = 'get_deck',
  Subscribe = 'subscribe',
  AddResource = 'add_resource',
  AddGold = 'add_gold',
  ScheduleActivity = 'schedule_activity',
  GetJob = 'get_job',
  FollowUpEvent = 'follow_up_event',
  /** Stamp an event as consumed without playing it (removes it from the pool). */
  InvalidateEvent = 'invalidate_event',
  OfferCardGifts = 'offer_card_gifts',
  GiftCardToCharacter = 'gift_card_to_character',
  TeachColor = 'teach_color',
  TeachAbility = 'teach_ability',
  Narrate = 'narrate',
  LevelAttribute = 'level_attribute',
  /** Bump a card-crafting skill (`mastery` / `erudition` / `inspiration`). */
  LevelCraftingSkill = 'level_crafting_skill',
  LevelUpCharacter = 'level_up_character',
  ChangeRelation = 'change_relation',
  UpdateRelationArc = 'update_relation_arc',
  AddRelationTag = 'add_relation_tag',
  RemoveRelationTag = 'remove_relation_tag',
  AddStoryTag = 'add_story_tag',
  AddKnownTrait = 'add_known_trait',
  AddChatTopic = 'add_chat_topic',
  Move = 'move',
  UseFocus = 'use_focus',
  /** Start a battle; pair with `nextNode` to resume the event after the match. */
  StartMatch = 'start_match',
  NewLeagueSeason = 'new_league_season',
  AddPossession = 'add_possession',
  RemovePossession = 'remove_possession',
  AcquireArtifactPattern = 'acquire_artifact_pattern',
  GiveArtifact = 'give_artifact',
  GiftArtifact = 'gift_artifact',
  UnlockPlace = 'unlock_place',
}

export enum ActionType {
  PerformJob = 'perform_job',
  Invoke = 'invoke',
  Conjure = 'conjure',
  CraftArtifact = 'craft_artifact',
  Augment = 'augment',
  Distill = 'distill',
  Disenchant = 'disenchant',
  Move = 'move',
  Transaction = 'transaction',
  Negotiate = 'negotiate',
  Wait = 'wait',
  Socialize = 'socialize',
  StartMatch = 'start_match',
  StudyColors = 'study_colors',
  StudyAbilities = 'study_abilities',
  Invite = 'invite',
  TradeCards = 'trade_cards',
  GatherResources = 'gather_resources',
  ActivateLegendary = 'activate_legendary',
}

export enum NarrationType {
  Text = 'text',
  AttributeCheck = 'attribute_check',
  ConjuredCard = 'conjured_card',
  EncantedCard = 'encanted_card',
  GiftCardChoice = 'gift_card_choice',
  NewPeriod = 'new_period',
  MatchResult = 'match_result',
  LegendaryQuest = 'legendary_quest',
  CraftingKnowledge = 'crafting_knowledge',
  Transaction = 'transaction',
  JobResult = 'job_result',
  RelationUpdate = 'relation_update',
}

export enum ActivityType {
  Class = 'class',
  Work = 'work',
  Social = 'social',
  Date = 'date',
  Training = 'training',
  Study = 'study',
  Tournament = 'tournament',
  Exam = 'exam',
  Event = 'event',
  Adventure = 'adventure',
  LeagueCeremony = 'league_ceremony',
  Sports = 'sports',
  Hangout = 'hangout',
}

export enum ClassType {
  Artificery = 'artificery',
  Enchanting = 'enchanting',
}

export enum SubscriptionType {
  Academy = 'academy',
  Library = 'library',
  Inn = 'inn',
  MaterialShop = 'material shop',
}

export enum CharacterTrait {
  Grumpy = 'grumpy',
  Friendly = 'friendly',
  Funny = 'funny',
  Beautiful = 'beautiful',
  Shy = 'shy',
  Confident = 'confident',
  Assertive = 'assertive',
  Abrasive = 'abrasive',
  Arrogant = 'arrogant',
  Antagonistic = 'antagonistic',
  Cruel = 'cruel',
}

export enum CharacterGender {
  Male = 'male',
  Female = 'female',
  Other = 'other',
}

export enum SchoolName {
  Academy = 'academy',
  Falkenheim = 'falkenheim',
}

export enum EventTriggerType {
  Day = 'day',
  /** Exact `term`, and/or `minTerm` (`gs.time.term >= minTerm`). */
  Term = 'term',
  Period = 'period',
  ActivityType = 'activity_type',
  Place = 'place',
  CharacterPresent = 'character_present',
  RelationParameter = 'relation_parameter',
  ActivityHistory = 'activity_history',
  DayOfWeek = 'day_of_week',
  ScheduledActivity = 'scheduled_activity',
  MatchesWon = 'matches_won',
  MatchesLost = 'matches_lost',
  LeaguesWon = 'leagues_won',
  /** Player has lost at least `count` league matches (career total). */
  LeagueMatchesLost = 'league_matches_lost',
  StoryTag = 'story_tag',
  /** NPC has (or lacks) a `RelationTag` on `relationTags`. */
  RelationTag = 'relation_tag',
  /** NPC has at least `count` entries in `knownTraits`. */
  KnownTraits = 'known_traits',
  /** Most recent finished match was a win (`gs.scene.lastMatchWon === true`). */
  LastMatchWon = 'last_match_won',
  /** Most recent finished match was a loss (`gs.scene.lastMatchWon === false`). */
  LastMatchLost = 'last_match_lost',
  /** Player owns a finished artifact (tool or trinket) with this `patternKey`. */
  ArtifactOwned = 'artifact_owned',
  /**
   * Player resource stock vs `value`. Positive `value` = at least; negative = at most
   * (same sign convention as `relation_parameter`).
   */
  ResourceOwned = 'resource_owned',
  /**
   * Player `gold` vs `value`. Positive `value` = at least; negative = at most
   * (same sign convention as `resource_owned`).
   */
  GoldOwned = 'gold_owned',
  /** Character owns a named possession. Defaults to the player. Optional `type` must match. */
  PossessionOwned = 'possession_owned',
}

export enum ResourceType {
  // Common resources
  MagicDust = 'magic_dust',
  Silver = 'silver',
  Moxes = 'moxes',
  // Rare resources
  Dreamspheres = 'dreamspheres', // alt to knowledge points in artifact crafting
  SchlupakMushrooms = 'schlupak_mushrooms',
  SchlupakSpores = 'schlupak_spores',
  SchlupakHoney = 'schlupak_honey',
  Mithril = 'mithril',
  IthildinCrystal = 'ithildin_crystal',
  // Unique resources
  MollysBeads = 'mollys_beads',
  FaridPearls = 'farid_pearls',
}

export enum JobType {
  Mentoring = 'mentoring',
  Coaching = 'coaching',
  Music = 'music',
  Research = 'research',
}

export enum Emotion {
  Neutral = 'neutral',
  Happy = 'happy',
  Laughing = 'laughing',
  Sad = 'sad',
  Angry = 'angry',
  Surprised = 'surprised',
  Flirtatious = 'flirtatious',
  Taunting = 'taunting',
  Dreaming = 'dreaming',
  Proud = 'proud',
  Embarrassed = 'embarrassed',
  Scared = 'scared',
  Amused = 'amused',
  Disappointed = 'disappointed',
  Excited = 'excited',
  Disgusted = 'disgusted',
}

export enum RelationTag {
  // general tags
  Teammate = 'teammate',
  Rival = 'rival',
  Friend = 'friend',
  Lover = 'lover',
  SignificantOther = 'significant_other',
  // NPC specific tags
  EmmaSmitten = "You are under Emma's spell",
  EmmaRomanceOpen = 'emma_romance_open',
  MollyJustForFun = 'Molly is not as shy as you thought',
}

export enum PossessionType {
  Clothing = 'clothing',
  Tool = 'tool',
}
