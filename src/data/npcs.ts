import {
  ActivityType,
  CardColor,
  CharacterGender,
  CharacterTrait,
  DayPeriod,
  ResourceType,
  SchoolName,
  type Npc,
} from '@/lib/_model';

function createDefaultNpc(): Omit<Npc, 'key' | 'name' | 'attributes' | 'gender' | 'school'> {
  return {
    gold: 0,
    placeKey: '',
    subscriptions: {},
    personality: {
      traits: {},
      speechExamples: [],
      humor: '',
      conflicts: '',
      habits: [],
    },
    decks: [],
    collection: [],
    routines: [],
    resources: {
      [ResourceType.MagicDust]: 0,
      [ResourceType.Silver]: 0,
      [ResourceType.Moxes]: 0,
      [ResourceType.MollysBeads]: 0,
      [ResourceType.FaridPearls]: 0,
      [ResourceType.SchlupakMushrooms]: 0,
      [ResourceType.Dreamspheres]: 0,
      [ResourceType.SchlupakSpores]: 0,
      [ResourceType.SchlupakHoney]: 0,
      [ResourceType.Mithril]: 0,
      [ResourceType.IthildinCrystal]: 0,
    },
    relationProgress: {
      friendship: 0,
      respect: 0,
      love: 0,
      rivalry: 0,
    },
    relationArc: [],
    favoriteColors: [],
    craftingKnowledge: {},
    craftingSkills: {
      mastery: 0,
      erudition: 0,
      inspiration: 0,
    },
    jobs: [],
    bio: '',
    age: 0,
    activityHistory: {},
    favoritePlaces: {},
    matchesRecord: { won: 0, lost: 0 },
    relationTags: [],
    knownTraits: [],
    tcgSkill: 0,
    possessions: [],
    colorMasteryPoints: {
      green: 0,
      red: 0,
      blue: 0,
      black: 0,
    },
    artifacts: {
      patterns: [],
      tools: [],
      trinkets: [],
    },
  };
}

export const npcs: Record<string, Npc> = {
  administrator: {
    ...createDefaultNpc(),
    key: 'administrator',
    name: 'Wolfgang Helmert, Administrator',
    placeKey: 'admin-office',
    attributes: { dexterity: 4, intelligence: 19, vitality: 5, charisma: 8, aura: 15 },
    personality: {
      traits: { [CharacterTrait.Grumpy]: true },
      speechExamples: [
        'When a student offers excuses: "I heard you the first time. The ledger did not change."',
        'When someone wastes his time: "The door works in both directions. Use the outward one."',
        'When a petition is in order: "You came prepared. Good. Sit. Do not embellish."',
      ],
      humor:
        'Private and bone-dry. One flat remark, delivered like a ruling. He does not joke with anyone who is wasting his time.',
      conflicts:
        'He does not debate. Excuses are heard once and disbelieved the second time. The unprepared find a closed door; the prepared find exactness, never warmth.',
      habits: [
        'Checks the ledger before he looks at the person',
        'Answers a rambling plea with one sentence and a silence',
        'Straightens papers when someone starts making excuses',
        'Denies, if asked, that he cares about the school at all',
      ],
    },
    gender: CharacterGender.Male,
    age: 54,
    bio: `Wolfgang Helmert administers the Academy as other men keep a fortress: with ledgers instead of swords, and a patience worn thin by years of excuses. At fifty-four he has the look of someone who has heard every plea twice and believed none of them the second time. Students know him as the grim presence behind the office door, whose word can open a future or close it without raising his voice. He is fiercely intelligent, little given to charm, and possessed of a residual aura that reminds the careless he was never merely a clerk. Decades of petitions, missing funds, and half-mended disasters have left him short-tempered, though not without a private sense of duty. He loves the institution more than he loves the people in it, and he would deny even that. Those who waste his time find him unyielding; those who come prepared find him, if not kind, at least exact. He keeps the school standing, and he expects the school, in return, to stand up straight.`,
  },
  frank_artifact_master: {
    ...createDefaultNpc(),
    key: 'frank_artifact_master',
    name: 'Frank, Artifact Master',
    placeKey: 'academy-workshop',
    attributes: { dexterity: 19, intelligence: 11, vitality: 15, charisma: 12, aura: 8 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true, [CharacterTrait.Assertive]: true },
      speechExamples: [
        'When a student brings a broken piece: "Ha! Good. Failures teach faster than manuals. Set it there—we\'ll put her right."',
        'When someone is too timid at the bench: "Louder, friend! The forge can\'t hear a whisper, and neither can I."',
        'When a design finally works: "There she is! Beautiful as a thunderstorm. Now do it again so it wasn\'t luck."',
      ],
      humor:
        'Booming and generous. Workshop jokes, nicknames for stubborn mechanisms, a laugh that rattles the tools. He never mocks a honest try—only half-hearted ones.',
      conflicts:
        'He does not simmer; he thunders, then offers a handshake and a better plan. Sloppy work earns a loud correction. Laziness earns the same. After that he expects you back at the bench.',
      habits: [
        'Wipes grease on his apron mid-sentence and keeps talking',
        'Claps a student on the shoulder hard enough to stagger them',
        'Talks through a repair out loud as if the artifact can hear him',
        'Whistles over the hammer until the piece rings true',
      ],
    },
    gender: CharacterGender.Male,
    age: 42,
    bio: `Frank runs the Academy workshop the way a river runs a mill: loud, constant, and somehow always productive. At forty-two he is a broad man with forge-scarred forearms, a voice built for shouting over hammers, and a grin that arrives before the greeting. Students expecting a remote master of relics find instead an engineer who treats every broken artifact as a welcome puzzle and every hesitant apprentice as raw material worth shaping. He is industrious to a fault—early at the bench, late at the quench, forever halfway through three projects and somehow finishing all of them. Friendly without being soft, he will clap you on the back for a good try and roar corrections when the work is careless. He loves the craft more than the ceremony around it, and he has little patience for theory that will not survive contact with iron. The workshop smells of oil, hot metal, and his laughter. Under Frank, things get fixed, rebuilt, and occasionally improved until the original inventor would not recognize them—and he would call that a compliment.`,
  },
  rustic_innkeeper: {
    ...createDefaultNpc(),
    key: 'rustic_innkeeper',
    name: 'Old Ross, Innkeeper',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 4, intelligence: 12, vitality: 18, charisma: 17, aura: 0 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'When a stranger walks in hungry: "Sit down, lad. Food first, names later."',
        'When someone frets about the bill: "Ah, we\'ll sort that when the world\'s less cold. Have another."',
        'When the room goes quiet: "Come on, then—someone tell a tale before the fire gets lonely."',
      ],
      humor:
        "Broad, warm, and never at a guest's expense. Tankard stories, a clap on the back, a joke that makes the room noisier.",
      conflicts:
        'Slow to take a side. He puts food and a refill between people before he will judge. Once he has decided someone is hungry or welcome, he is stubborn about it.',
      habits: [
        'Wipes a tankard on his sleeve without thinking',
        'Feeds people before they can ask',
        'Claps strangers on the back by way of hello',
        'Forgets what is owed and will not write it down',
      ],
    },
    gender: CharacterGender.Male,
    age: 58,
    bio: `Old Ross has kept The Old Monk Inn for so long that the beams seem to remember his laugh. He is a man of fifty-eight, broad-shouldered and weather-worn, with the manners of a farmhand and the heart of a parish saint. Guests who arrive expecting a rustic oaf are not disappointed at first glance: his speech is plain, his clothes are patched, and he will wipe a tankard on his sleeve without a thought. Yet those who stay discover a generosity that borders on stubbornness. He feeds the hungry before they can ask, and he has never learned to keep a proper ledger of what is owed. The inn is his kingdom and his chapel, a warm, noisy refuge at the edge of Godsend Town. He is friendly to a fault, quick to clap a stranger on the back, and slower still to judge. In a town of scholars and pretenders, Old Ross remains what he has always been: an honest man with a full cellar and an open door.`,
  },
  fancy_innkeeper: {
    ...createDefaultNpc(),
    key: 'fancy_innkeeper',
    name: 'Lady Margaret, Innkeeper',
    gold: 0,
    placeKey: 'royal-pigeon-inn',
    attributes: { dexterity: 8, intelligence: 17, vitality: 7, charisma: 12, aura: 0 },
    personality: {
      traits: { [CharacterTrait.Grumpy]: true },
      speechExamples: [
        'When greeting a guest she hopes is important: "How gracious of you to favor the Royal Pigeon. We do keep rather distinguished company."',
        'When someone fails to play along: "I see. Well. Some of us were raised to recognize quality."',
        'When flustered mid-boast: "Of course in the capital one simply—ah—one simply expects better linen."',
      ],
      humor:
        'She aims at drawing-room wit and lands on a boast. She laughs late if the company seems grand, and not at all if she is the joke.',
      conflicts:
        'Frost, not a shout. People who refuse the performance find the welcome cooler and the wine dearer. She remembers who smirked.',
      habits: [
        'Smooths linens that are already too white',
        'Curtsies a fraction deeper than the moment requires',
        'Drops the accent mid-sentence when startled',
        'Tends the inn with more care than she will admit',
      ],
    },
    gender: CharacterGender.Female,
    age: 45,
    bio: `Lady Margaret presides over the Royal Pigeon Inn as though it were a minor court, and she has spent years trying to make the world believe it. Forty-five, upright, and perpetually overdressed for the hour, she cultivates the air of a woman who once dined with better company than she can now afford. Her speech is carefully chosen; her linens are always a little too white; her manners are a performance she has rehearsed until the seams show. The performance, unfortunately, is never quite convincing. A dropped accent, a too-eager curtsy, a boast that does not land—these small betrayals follow her like a shadow. She is easily irritated by those who fail to play along, and her temper has earned her a reputation for frost. Beneath the affectation lies a shrewd mind and a genuine love of her establishment, which she tends with more care than she will ever admit. Guests who treat her as the lady she wishes to be are rewarded; those who smirk find the wine suddenly dearer.`,
  },
  material_shopkeeper: {
    ...createDefaultNpc(),
    key: 'material_shopkeeper',
    name: 'Matilda, Shopkeeper',
    placeKey: 'metarials-shop',
    attributes: { dexterity: 18, intelligence: 13, vitality: 12, charisma: 15, aura: 5 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'When a student names the wrong reagent: "You want that for a binding? Take this instead—it grows better tempers than that one."',
        'When someone rushes her: "Plants don\'t hurry, and neither do good sales. Hold out your palm."',
        'When admiring a healthy specimen: "Look at her. She\'s been waiting all week for someone with sense."',
      ],
      humor:
        'Earthy and gentle. She smiles at a grand theory and answers with what will actually grow.',
      conflicts:
        'She redirects instead of arguing, and she will not be rushed or taken in. Warmth stays; foolishness does not get a discount.',
      habits: [
        'Weighs a reagent and prunes a rose with the same hands',
        'Sells what the student needs, not what they named',
        'Touches a leaf while she is talking',
        'Tends the window boxes before she tends the counter',
      ],
    },
    gender: CharacterGender.Female,
    age: 40,
    bio: `Matilda keeps the materials shop of Godsend Town, and the place smells of earth, resin, and crushed petal long before one sees her behind the counter. She is forty, deft of hand and easy of manner, a woman who can weigh silver and prune a rosebush with the same unhurried grace. Gardening is not a pastime for her but a vocation: she speaks of plants as other people speak of friends, and her window boxes are the envy of the street. Customers come for reagents and stay for advice, for she has a gift for knowing what a student actually needs rather than what they think they want. She is warm without being foolish, generous without being taken in. Years of trade have given her a practical intelligence, but it is her affection for living things that colors every corner of the shop. In a town of grand theories and dangerous experiments, Matilda remains rooted—quite literally—in the quiet work of growing, gathering, and making do.`,
  },
  molly: {
    ...createDefaultNpc(),
    key: 'molly',
    name: 'Molly Moreno',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 11, intelligence: 8, vitality: 14, charisma: 18, aura: 9 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true, [CharacterTrait.Shy]: true },
      speechExamples: [
        'When someone looks left out: "Would you—sorry—would you mind if I sat with you? You looked a little alone."',
        'When praised: "Oh—no, that wasn\'t—I mean, anyone could have done that. Really."',
        'When a friend is hurt: "I don\'t care who started it. Are you all right? Come on. Sit with me."',
      ],
      humor:
        'Small and kind. She laughs with people, never at them, and turns a joke into an offer of help.',
      conflicts:
        'She tries to ease both sides and assumes she is the one in the wrong. She avoids a fight until loyalty is at stake; then she does not let go.',
      habits: [
        'Notices who is sitting a little apart',
        'Dresses as if her fortune were only a rumor',
        'Turns a compliment toward someone else',
        'Slips outside, to sport or to children, when study turns to doubt',
      ],
    },
    gender: CharacterGender.Female,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Green],
    bio: `Molly Moreno arrived at the Academy with a fortune she would rather the world forgot. Born to wealth, she dresses as if money were a rumor and moves through the halls with a modest, almost apologetic grace. She is twenty-one, shy at first glance and warm upon the second, a young woman whose first instinct is always toward other people. Empathy comes to her as easily as breathing; she notices the lonely, the struggling, the ones who sit a little apart, and she cannot help but try to ease their way. In the lecture rooms, however, that same tenderness turns inward as doubt. She is not without ability, yet she distrusts her own mind, and praise sits uneasily on her. Sports, open country, and the company of children restore her in a way no examination ever has. Those who look past her quiet clothes find a generous heart, a little unsure of itself, and a loyalty that, once given, is not easily withdrawn.`,
    age: 21,
    favoritePlaces: {
      'royal-pigeon-inn': 1,
    },
    tcgSkill: 0,
  },
  elsa: {
    ...createDefaultNpc(),
    key: 'elsa',
    name: 'Elsa Falkenstein',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 11, intelligence: 8, vitality: 14, charisma: 18, aura: 9 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'When entering a common room: "I suppose this will have to do. Do try not to spill anything near me."',
        'When almost softening: "You may stay, if you insist. I wasn\'t asking. I was merely... observing."',
        'When pride is wounded: "I am not lonely. I am selective. There is a difference."',
      ],
      humor:
        'Disdain worn as wit. A raised brow, a remark that puts distance in the air. She rarely laughs where anyone could use it.',
      conflicts:
        'Pride first. She will not yield where anyone can see it, and she withdraws a sentence before warmth can start. The frost thins only for someone who stays through it.',
      habits: [
        'Surveys a room before she fully enters it',
        'Corrects a manner she was never asked about',
        'Leaves just as a conversation turns warm',
        'Holds her rank in her posture when she has nothing else to hold',
      ],
    },
    gender: CharacterGender.Female,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Red],
    bio: `Elsa Falkenstein attends the Academy the way other young nobles take the waters: as an occupation, not a necessity. She expects, in due course, to inherit the family estate, and she has never been required to work, nor even to succeed. Twenty-four and already practiced in disdain, she carries herself as if the rooms she enters were slightly beneath her. The haughtiness is not entirely a pose. She grew up alone in a house that offered rank instead of affection, and she learned early that pride could pass for armor. Beneath it, however, she is lonely in a way she cannot name. She would like friends—true ones, not courtiers—but she has never been taught how to ask, and her manner drives away the very people she secretly hopes will stay. Those who endure the frost may find, at last, a young woman who has spent her life waiting to be wanted, and who still does not know how to begin.`,
    age: 24,
    favoritePlaces: {
      'royal-pigeon-inn': 1,
    },
    tcgSkill: 1,
  },
  ousmane: {
    ...createDefaultNpc(),
    key: 'ousmane',
    name: 'Ousmane Tempeli',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 18, intelligence: 18, vitality: 14, charisma: 8, aura: 9 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'When offered a hard task: "Good. I was getting soft sitting still. Show me where it starts."',
        'When someone asks about his past: "Another country. Another life. Pass me the tools."',
        'When the melancholy lifts: "Right. Enough ghosts. Let\'s make something that lasts."',
      ],
      humor:
        'Physical and infectious: a challenge turned into a grin. He does not make light of what he saw; he goes quiet instead.',
      conflicts:
        'He meets a fair challenge gladly and a cruelty with silence. He will not be drawn into talk of the war. Wait, and the warmth comes back with the ambition.',
      habits: [
        'Takes the harder task before anyone assigns it',
        'Keeps his hands busy while he talks',
        'Goes still and elsewhere without warning',
        'Refuses to name the empire he left',
      ],
    },
    gender: CharacterGender.Male,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Black],
    bio: `Ousmane Tempeli comes from a distant empire, and he does not speak of it unless he must. He was a soldier once, and a good one, until the war his country waged grew so cruel that desertion seemed the only remaining honor. He is twenty-nine now, far from the banners of his youth, and he has set himself a different campaign: to become a great artificer, as his grandfather Omar was, a name still spoken with awe in the trade. Energy is his native climate; he loves a challenge the way other men love rest, and he meets most days with an easy, infectious cheer. Then, without warning, the old war returns to him. Melancholy settles on his face, and he is elsewhere—among things he will not describe. Those who know him learn to wait through these silences. The man who emerges from them is still the same: ambitious, warm, and determined to make something lasting with his hands, as if a well-made work might at last outshine what he has seen.`,
    age: 29,
    favoritePlaces: {
      'old-monk-inn': 1,
    },
    tcgSkill: 2,
  },
  emma: {
    ...createDefaultNpc(),
    key: 'emma',
    name: 'Emma Delamain',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 5, intelligence: 19, vitality: 8, charisma: 18, aura: 8 },
    personality: {
      traits: {
        [CharacterTrait.Funny]: true,
        [CharacterTrait.Assertive]: true,
        [CharacterTrait.Confident]: true,
        [CharacterTrait.Beautiful]: true,
      },
      speechExamples: [
        'When the player boasts: "How generous of you to let the rest of us attend your Academy."',
        'When the player loses his words: "Take your time. It\'s not as though I\'m carrying half the Academy library."',
        'When she means affection: "Don\'t look so pleased. I only tease people worth the effort."',
      ],
      humor:
        'Sharp, competitive, and affectionate. Wit is a sport, and she expects you to keep up. She laughs when the line lands.',
      conflicts:
        'A duelist. She does not raise her voice. Once a goal is in sight she becomes ruthless, wins the point, and smiles.',
      habits: [
        'Teases favorites as if affection were a match',
        'Uses her looks without pretending not to',
        'Reads, or plays the violin, when she is done performing',
        'Gives her attention like a salute: graceful, and meant to win',
      ],
    },
    gender: CharacterGender.Female,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Blue],
    bio: `Emma Delamain was born poor and raised as if poverty were a problem to be solved by books. Her family had little money and a great deal of culture, and they spent what they had on an education of the highest order. She repaid them by becoming brilliant. At twenty-seven she is already a force at the Academy: ambitious, exacting, and, when a goal is in sight, capable of a ruthlessness that startles even those who admire her. Beauty is another of her instruments. She is strikingly lovely and does not pretend otherwise; charm, for her, is a tool as legitimate as any theorem. Yet she is not all calculation. She reads voraciously, plays the violin with real feeling, and possesses a sharp, delighted humor. Those she likes she teases without mercy, as if affection were a sport. To be chosen by Emma is to be both flattered and a little afraid, for she gives her attention the way a duelist gives a salute: gracefully, and with every intention of winning.`,
    age: 24,
    routines: [
      {
        days: [1, 2, 3, 4],
        periods: [DayPeriod.Evening],
        activityType: ActivityType.Work,
        placeKey: 'library',
        description: 'Emma studies in the library.',
      },
      {
        days: [5],
        periods: [DayPeriod.Evening],
        activityType: ActivityType.Work,
        placeKey: 'old-monk-inn',
        description: 'Emma plays the violion.',
      },
    ],
    favoritePlaces: {
      'old-monk-inn': 1,
      library: 1,
    },
    tcgSkill: 3,
  },
  vai: {
    ...createDefaultNpc(),
    key: 'vai',
    name: 'Vaiana Chen',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 15, intelligence: 13, vitality: 8, charisma: 14, aura: 18 },
    personality: {
      traits: { [CharacterTrait.Grumpy]: true },
      speechExamples: [
        'When praised for magic: "Yeah. Cool. Want to bet on something that matters?"',
        'When dared: "Fine. Double or nothing. Try not to cry when you lose."',
        'When pushed around: "I\'m not moving. You can talk somewhere else."',
      ],
      humor: 'Dry and wager-shaped. Glory gets a shrug; a dare or a game gets the only real smile.',
      conflicts:
        'She will not be walked over, and she will not be made to care. Pushed, she digs in. No shout — she simply does not move.',
      habits: [
        'Would rather win a bet than a prize',
        'Shrugs off talk of her gifts',
        'Gets dirt on her and does not brush it off',
        'Goes quiet in a crowd and precise in a contest',
      ],
    },
    gender: CharacterGender.Female,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Black],
    bio: `Vaiana Chen grew up among ledgers and cargo, the daughter of merchants who recognized a rarer talent than trade and refused to let it go unused. She did not want to study magic. She was pushed into it by parents who saw her gifts more clearly than she wished to, and who treated genius as an obligation. At twenty-two she remains what she has always been: a prodigy without appetite, capable of work that startles her teachers and unwilling, most days, to be startled herself. Games interest her more than glory; she has a tomboy's ease with contests, dirt, and dare, and she would rather win a wager than a prize. She is introverted but not shy. Silence, for her, is a preference, not a fear, and she will not be walked over by anyone who mistakes her quiet for compliance. Those who try find a young woman who can be pushed into a school, but not, it seems, into caring.`,
    age: 22,
    favoritePlaces: {
      'old-monk-inn': 1,
    },
    tcgSkill: 2,
  },
  henry: {
    ...createDefaultNpc(),
    key: 'henry',
    name: 'Henry Lombard',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 8, intelligence: 15, vitality: 11, charisma: 15, aura: 8 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'Before anyone has blamed him: "Sorry—was that wrong? I can fix it. Or redo it. Or both."',
        'When someone is kind: "Really? You think so? Mother would say the join is still soft, but—thank you."',
        'When asked for a favor: "Of course! Wait—what was the favor? Yes. Absolutely. I mean, probably."',
      ],
      humor:
        "Gentle and aimed at himself. He laughs first at his own expense, believes other people's jokes, and almost never lands a barb.",
      conflicts:
        'He folds. He believes the kindest explanation until it is impossible, and he will agree rather than disappoint. He is easy to use.',
      habits: [
        "Measures his work out loud against his mother's standard",
        'Agrees before he has understood the ask',
        'Smiles too fast when someone is kind to him',
        'Checks, mid-sentence, whether he has already let someone down',
      ],
    },
    gender: CharacterGender.Male,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Black],
    bio: `Henry Lombard lives in the long shadow of his mother's reputation, and he has never quite learned how to stand in the sun. He is the son of Professor Lombard, the Academy's exacting mistress of artificery, and at twenty he still measures every effort against a standard he cannot reach. He is not untalented so much as overmatched: earnest, anxious, and perpetually certain that he is about to disappoint her. Friendship comes to him without calculation. He is warm, quick to smile, and almost painfully eager to be liked, which makes him easy company and easier still to use. Naivety clings to him like a schoolboy's coat; he believes the best of people until the evidence is overwhelming, and sometimes even then. Those who are kind to him find a loyal, open-hearted young man. Those who are not find a willing instrument. He wants, more than anything, to be worthy of the name he already bears.`,
    age: 20,
    favoritePlaces: {
      'old-monk-inn': 1,
    },
    tcgSkill: 0,
  },
  farid: {
    ...createDefaultNpc(),
    key: 'farid',
    name: 'Farid El-Khouri',
    placeKey: 'old-monk-inn',
    attributes: { dexterity: 18, intelligence: 15, vitality: 8, charisma: 15, aura: 8 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'When comparing schools: "At my old college they would have finished this before breakfast. Charming, really, how leisurely you are here."',
        'When a room goes quiet: "Nobody going to say it? Fine. I\'ll say it. That was terrible."',
        'When refused a fight: "Wise. Or timid. I\'ll let you decide which one flatters you more."',
      ],
      humor:
        'Schoolboy and live-wire. He risks the joke a wiser man would swallow. The provocation is the punchline.',
      conflicts:
        'He looks for the quarrel and enjoys it more than the win. Refuse him and the swagger thins; he keeps proving that leaving the greater school was not a fall.',
      habits: [
        'Compares the present company to his former school',
        'Starts a jab the moment a room goes quiet',
        'Cannot let a ranking go unsaid',
        'Treats a peaceful conversation as an invitation',
      ],
    },
    gender: CharacterGender.Male,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Red],
    bio: `Farid El-Khouri arrived at the Academy as a defector from a more prestigious rival, and he has never let anyone forget it. Twenty-five, restless, and convinced of his own pedigree, he carries his former schooling like a medal he insists on wearing indoors. Superiority comes to him as a habit; he cannot help comparing, ranking, and finding the present company slightly wanting. Yet he is not a bore. Humor runs through him like a live wire, mischievous and schoolboyish, and he will risk a joke at the precise moment a wiser man would keep silent. He looks for battles the way other students look for friends. Provocation is his sport, and a quiet room is, to him, an invitation. Those who rise to it discover a duelist who enjoys the quarrel almost more than the victory. Those who refuse may glimpse, beneath the swagger, a young man still proving that leaving the greater school was not a fall.`,
    age: 25,
    favoritePlaces: {
      'royal-pigeon-inn': 1,
    },
    tcgSkill: 1,
  },
  'the-dude': {
    ...createDefaultNpc(),
    key: 'the-dude',
    name: 'The Dude',
    placeKey: 'admin-office',
    attributes: { dexterity: 5, intelligence: 7, vitality: 12, charisma: 18, aura: 19 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'When asked who he is: "Depends who\'s asking. And how much they\'ve already decided."',
        'When urged to try harder: "Mm. Ambition. Interesting hobby. I prefer surviving the term."',
        'When a rumor is repeated to him: "Could be. Stranger things have been true. Or not."',
      ],
      humor:
        'He lets other people invent the story, then declines to correct it. The pleasure is in being almost mysterious, a little too obviously.',
      conflicts:
        'He drifts out of it. He does the minimum that keeps him enrolled and not a stroke more. Under the shrug there is a strange gravity, and he will not be pinned down.',
      habits: [
        'Does exactly enough to avoid expulsion',
        'Smiles and refuses to confirm the rumor',
        "Drifts through other people's crises at the same pace as a lecture",
        'Cultivates mystery and enjoys being seen doing it',
      ],
    },
    gender: CharacterGender.Male,
    school: SchoolName.Academy,
    favoriteColors: [CardColor.Green],
    bio: `Nobody quite knows who The Dude is, and he has arranged his life so that the question never quite lands. He has been at the Academy longer than seems reasonable, a man of forty-one who appears, each term, to have no intention of leaving. He does the minimum required to avoid expulsion and not a stroke more, as if effort itself were a kind of bad manners. Nonchalance is his native climate; he drifts through lectures, gardens, and other people's crises with the same unhurried air. He cultivates mystery the way some men cultivate a garden: a little too obviously, and with evident pleasure. The effect is not entirely false. There is something in him—an ease, a strange gravity—that makes even his idleness feel like a choice. Students invent histories for him. He smiles, declines to confirm them, and remains, year after year, the Academy's most enduring riddle.`,
    age: 41,
    favoritePlaces: {
      'royal-pigeon-inn': 1,
    },
    tcgSkill: 2,
  },
  nimbelungen: {
    ...createDefaultNpc(),
    key: 'nimbelungen',
    name: 'Professor Nimbelungen',
    placeKey: 'nimbelungen-office',
    attributes: { dexterity: 11, intelligence: 20, vitality: 7, charisma: 7, aura: 20 },
    personality: {
      traits: { [CharacterTrait.Funny]: true, [CharacterTrait.Assertive]: true },
      speechExamples: [
        'When a student asks for a straight answer: "Straight answers are for people who have not yet discovered doors. Try the third corridor. Or the fourth. Or both."',
        'When challenged at Hordes: "Ah! A real hand at last. Sit. Shuffle. The universe can wait."',
        'When revealing a new hunt: "Somewhere in this Academy something wonderful is locked. Beat the guardian. Keep what you find. Do not tell Helmert."',
      ],
      humor:
        'Wild and conspiratorial. Mid-sentence digressions into Hordes openings, riddles delivered as if they were ordinary instructions, laughter that arrives when no one else sees the joke.',
      conflicts:
        'He does not argue so much as escalate into a puzzle. Boredom and bureaucracy offend him equally; he answers both by inventing another hunt. If you refuse to play, he simply finds someone who will.',
      habits: [
        'Speaks in half-riddles and then looks disappointed when you take them literally',
        'Interrupts any conversation the moment Hordes is mentioned',
        'Leaves cryptic notes, false maps, and real guardians in unlikely corners of the Academy',
        'Treats a treasure hunt as a more honest form of teaching than a lecture',
      ],
    },
    gender: CharacterGender.Male,
    bio: `Professor Nimbelungen is a genius the Academy has never quite decided whether to celebrate or contain. At forty-two he is brilliant, erratic, and permanently half-elsewhere—usually somewhere between a Hordes match and the next locked door. He loves the game with a devotion that borders on mania: decks stacked on his desk, openings muttered under his breath, challenges accepted before the greeting is finished. When he is not playing, he invents treasure hunts for students, scattering clues through corridors and courtyards as if the Academy itself were a board. To protect the prizes—and, he insists, to make the finding worthwhile—he places guardians at the thresholds of hidden places, living locks that yield only to those who can win. Students who follow his trails discover secrets the official maps omit. Faculty who complain find him already gone, whistling, already designing the next one.`,
    age: 42,
    tcgSkill: 20,
  },
  lombard: {
    ...createDefaultNpc(),
    key: 'lombard',
    name: 'Professor Lombard',
    placeKey: 'artificery-room',
    attributes: { dexterity: 11, intelligence: 19, vitality: 10, charisma: 15, aura: 18 },
    personality: {
      traits: { [CharacterTrait.Grumpy]: true },
      speechExamples: [
        'When judging a piece: "The join is soft. Do it again. Charm will not harden metal."',
        'When rare praise is earned: "Acceptable. That line would hold. Do not expect me to say so twice."',
        'When her son falters: "Henry. The standard does not bend because you are mine."',
      ],
      humor:
        'Almost none in the workshop. A thin, private acknowledgment when a line is truly clean. She does not tease.',
      conflicts:
        'The work is worthy or it is not. She does not debate the standard, and she does not need to raise her voice to hold it.',
      habits: [
        'Dresses and stands as if the workshop were a court',
        'Corrects the slovenly line before she corrects the student',
        'Withholds praise until it would mean something',
        'Will not soften the standard for her son',
      ],
    },
    gender: CharacterGender.Female,
    bio: `Professor Lombard teaches artificery as if the craft were a form of moral instruction, and she does not forgive a slovenly line. She is thirty-eight, elegant to the point of severity, and she moves through the workshops with a nobility that has nothing to do with birth and everything to do with standards. Students learn quickly that her praise is rare and her disappointment precise. She is strict, demanding, and entirely unmoved by charm; a piece of work is either worthy or it is not, and she will say so. Her clothes are always exact, her posture never casual, her voice low enough that the room goes still to hear it. Those who survive her courses emerge sharper than they arrived, and they rarely thank her until years later. She is, to her son Henry, both north star and weather. To everyone else she is simply the mistress of the artificery room: brilliant, unyielding, and dressed as if the work itself were a court.`,
    age: 38,
    tcgSkill: 10,
  },
  glutzenbaum: {
    ...createDefaultNpc(),
    key: 'glutzenbaum',
    name: 'Professor Glutzenbaum',
    placeKey: 'enchanting-room',
    attributes: { dexterity: 8, intelligence: 15, vitality: 13, charisma: 16, aura: 20 },
    personality: {
      traits: { [CharacterTrait.Friendly]: true },
      speechExamples: [
        'Mid-lecture: "Now, the binding—oh. Look at that mote. Where was I? Ah yes: the binding that shouldn\'t work, and yet—"',
        'When a student is impatient: "Yes, yes, later. Or earlier. Time is a polite fiction in this room."',
        'When he finds what he misplaced: "There you are. I knew I\'d put the theory somewhere useful."',
      ],
      humor:
        'Gentle and accidental. He laughs at the odd beautiful thing, not at people. His clothes are the joke he did not mean to tell.',
      conflicts:
        'He steps around the quarrel, or forgets it. Impatience does not offend him. He is never quite on time and never quite unkind.',
      habits: [
        'Wanders the corridors after a thought he just misplaced',
        'Pauses mid-sentence to admire something small',
        'Dresses as if a magpie chose the layers',
        'Arrives late and completes the impossible part anyway',
      ],
    },
    gender: CharacterGender.Male,
    bio: `Professor Glutzenbaum teaches enchantment, though it is not always clear, from one hour to the next, whether he remembers he has a class. He is sixty-five, kindly, and habitually elsewhere. His clothes look as if they were chosen by a magpie with a sense of humor; his hair has not been convinced to lie down in living memory. Students find him wandering the corridors with the air of a man who has just remembered an important thought and then forgotten where he put it. He is not a fool. Magic gathers around him with an ease that makes younger prodigies look effortful, and his absent-mindedness is the weather of a mind still traveling. He will pause mid-sentence to admire a dust mote, then complete a theory no one else could have reached. Those who are patient with him are rewarded; those who are not still tend to like him. He is the Academy's gentlest riddle: lost, luminous, and never quite on time.`,
    age: 65,
    tcgSkill: 10,
  },
  franz: {
    ...createDefaultNpc(),
    key: 'franz',
    name: 'Franz Falkenstein',
    placeKey: 'falkenheim_school',
    school: SchoolName.Falkenheim,
    attributes: { dexterity: 8, intelligence: 15, vitality: 13, charisma: 16, aura: 20 },
    personality: {
      traits: { [CharacterTrait.Arrogant]: true, [CharacterTrait.Antagonistic]: true },
      speechExamples: [
        'When facing a lesser school: "Falkenheim does not lose to charity cases. Try not to embarrass yourselves."',
        'When almost complimenting a rival: "Competent. Unexpected. Do not make a habit of surprising me."',
        'When pride is challenged: "I am not here to be liked. I am here to win. You may choose which offends you more."',
      ],
      humor:
        'Disdain worn as wit. A raised brow, a remark that puts distance in the air. She rarely laughs where anyone could use it.',
      conflicts:
        'Pride first. She will not yield where anyone can see it, and she withdraws a sentence before warmth can start. The frost thins only for someone who stays through it.',
      habits: [
        'Surveys a room before she fully enters it',
        'Corrects a manner she was never asked about',
        'Leaves just as a conversation turns warm',
        'Holds her rank in her posture when she has nothing else to hold',
      ],
    },
    gender: CharacterGender.Male,
    bio: `Franz Falkenstein is the best student at the Falkenheim School. He is cold, precise, and slightly bored, as if the room were a step beneath her. He offers observations because he was never taught how to ask someone to stay. He is arrogant and antagonistic, and he will not yield where anyone can see it, and he withdraws a sentence before warmth can start. The frost thins only for someone who stays through it.`,
    age: 25,
    tcgSkill: 3,
  },
  olga: {
    ...createDefaultNpc(),
    key: 'olga',
    name: 'Olga Saratovskaya',
    placeKey: 'falkenheim_school',
    school: SchoolName.Falkenheim,
    attributes: { dexterity: 12, intelligence: 17, vitality: 14, charisma: 11, aura: 16 },
    personality: {
      traits: { [CharacterTrait.Cruel]: true, [CharacterTrait.Antagonistic]: true },
      speechExamples: [
        'After reading an opponent: "You flinch before you lose. Helpful. It saves me the trouble of pretending you had a chance."',
        'When silence unsettles someone: "Please. Keep talking. You\'re telling me everything I need."',
        'When a rival almost impresses her: "Better. Still not enough. Come back when the fear is quieter."',
      ],
      humor:
        'Cruel on purpose. She smiles only when someone flinches. Wit is a blade she keeps sharp for an audience.',
      conflicts:
        'She does not bluster and she does not forgive. If pressed, she answers with something true enough to leave a mark, then waits to see if they come back for more.',
      habits: [
        'Watches a match the way a hawk watches field mice',
        'Praises a rival only after they have already lost',
        'Lets a silence stretch until the other person fills it badly',
        'Never raises her voice; never softens a verdict',
      ],
    },
    gender: CharacterGender.Female,
    bio: `Olga Saratoska is Franz Falkenstein's chosen second at the Royal College, and the reason many first-years dread a practice table more than the tournament itself. Twenty-three, pale, and composed to the point of severity, she treats conversation as a contest and courtesy as optional. Where Franz wears arrogance like inherited silk, Olga prefers the cleaner cruelty of precision: a quiet observation, a correct diagnosis of someone's fear, a smile that arrives only when the point has landed. She is an excellent player and a worse opponent to sit across from. She does not shout, plead, or pretend friendship. She studies, she waits, and when she speaks, something in the room usually goes cold. Those who mistake her stillness for softness learn otherwise; those who match her without flinching earn, at best, a longer look—and never, quite, mercy.`,
    age: 23,
    tcgSkill: 2,
  },
};
