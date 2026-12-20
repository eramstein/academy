export enum CardType {
  Unit = 'unit',
  Spell = 'spell',
  Land = 'land',
}

export enum CardColor {
  Red = 'red',
  Blue = 'blue',
  Green = 'green',
  Black = 'black',
}

export enum TriggerType {
  Static = 'Static',
  Activated = 'Activated',
  BeforeDamage = 'Before Damage',
  AfterCombat = 'After Combat',
  AfterMove = 'After Moving',
  BeforeMove = 'Before Moving',
  OnDeath = 'On Death',
  OnDeploy = 'On Deploy',
  OnTurnStart = 'On Turn Start',
  OnReach = 'On Reach',
  OnCardDrawn = 'On Card Drawn',
  OnLandDestroyed = 'On Land Destroyed',
  OnSpellCast = 'On Spell Cast',
}

export enum TargetType {
  Self = 'self',
  Ennemies = 'unit_ennemies',
  Allies = 'unit_allies',
  Cell = 'cell',
  Units = 'unit',
  AllyCell = 'cell_ally',
  EnemyCell = 'cell_enemy',
  EmptyCell = 'cell_empty',
  HandCard = 'hand_card',
  GraveyardCard = 'graveyard_card',
  DeckCard = 'deck_card',
  Land = 'land',
  Player = 'player',
}

export enum StatusType {
  Mezz = 'mezz',
  Stun = 'stun',
  Root = 'root',
  Daze = 'daze',
  Vulnerable = 'vulnerable',
}

export enum UnitType {
  Mushroom = 'mushroom',
  Beast = 'beast',
  Human = 'human',
  Dwarf = 'dwarf',
  Giant = 'giant', // big monsters, trolls, giants, etc.
  Elemental = 'elemental',
  Spirit = 'spirit', // feys, pixies, sprites...
  Dragon = 'dragon',
  Demon = 'demon',
  Halfing = 'halfing',
  Plant = 'plant', // trees, living humanoids plant-like, etc.
  Construct = 'construct', // mechanical, golems, etc. steampunk inspired
  Building = 'building', // static structures, fortifications, buildings, towers, etc.
  Undead = 'undead',
  Elf = 'elf',
  Greenskin = 'greenskin', // orcs and goblins
  Insect = 'insect', // bugs, spiders, etc.
  Monster = 'monster', // generic monster, not a specific type
}

export enum CounterType {
  Growth = 'growth',
  Decay = 'decay',
  Energy = 'energy',
  Rage = 'rage',
}

/* Updated at the start of the turn, assess the situation and pick a strategy */
export enum AiTurnStrategy {
  Normal = 'Normal',
  Attack = 'Attack', // moderate offensive stance
  Defend = 'Defend', // moderate defensive stance
  Turtle = 'Turtle', // we have long term advantage, try to make the game last long
  Reach = 'Reach', // the opponent is low on HP, all out attack, make sacrifices if needed
}
export enum AiTurnGoal {
  Reset = 'Reset', // we are too far behind, reset the board if possible
  BlockRow = 'Block Row', // get defensive control of a specific row
  BreachRow = 'Breach Row', // try to breach a specific row for lethal damage
  RemoveUnit = 'Remove Unit', // remove a specific unit
  DestroyLand = 'Destroy Land', // destroy a specific land
  LethalAttackRow = 'Lethal Attack Row', // there is a deterministic win in this row
}
