# Event: A Very Educational Match

**NPC:** farid
**Event ID:** `farid_a_very_educational_match`
**Trigger:** Day 40 or later, afternoon. Once only. No prerequisite event.
**Place:** academy-workshop
**Emotion:** happy
**Invitation:** Farid and his former training partner are about to play their exhibition match.

## Text

A small crowd has gathered around one of the Academy's practice tables. Farid is arranging his cards while his former training partner finishes shuffling. There are no officials, no stakes and no particularly good reason for either of them to be nervous. Farid nevertheless appears to have devoted an extraordinary amount of care to his preparations.

{{preparations}}

His friend looks across the table. "Shall we?"

"By all means," Farid replies. "I've been looking forward to this for quite some time."

## Conditional passages

preparations

When: farid_an_elegant_theory has occurred

Farid notices you and holds up his deck. "I've made a few more adjustments since our little discussion. I think you'll find I've got a rather interesting answer to several of the problems we identified. Whether our distinguished visitor will appreciate it remains to be seen."

When: farid_fifty_matches_apparently has occurred

"Ah, Antonio!" Farid waves you over. "Remember what we were doing with those awkward summons? I've been applying much the same principle to this deck. I should be able to do something useful with most of what turns up. Something entertaining, too, with a little luck."

When: farid_last_rites_please has occurred

Farid smiles as you approach. "Do you remember the Funeral Committee? I've been paying rather more attention to the order in which I do things ever since our discussion. It turns out that's quite important when you haven't the faintest idea what you'll summon next."

Otherwise:

Farid catches your eye and taps his deck. "The Ministry of Unforeseen Consequences, in all its glory. I can't promise you an elegant match, but I think I can promise you an interesting one."

## Effects

- Add story tag `farid_showcase_resolved`

When: farid_deck_building is at least 6

- Add story tag `farid_showcase_won`
- Level up Farid by 1.
- Add lore `farid_lore_exhibition_won`: "Have you heard how Farid's exhibition match went? He beat the visiting student with that rather peculiar deck of his. Apparently his opponent spent quite a while afterwards asking him how it worked."

When: farid_deck_building is at least 3
When: farid_deck_building is less than 6

- Add story tag `farid_showcase_impressed`
- Add lore `farid_lore_exhibition_impressed`: "Farid nearly beat the visiting student in their exhibition match. He lost in the end, but some of his combinations made quite an impression. Apparently the two of them had plenty to discuss afterwards."

When: farid_deck_building is less than 3

- Add story tag `farid_showcase_failed`
- Add lore `farid_lore_exhibition_failed`: "The visiting student beat Farid rather convincingly in their exhibition. It seems Farid's new deck produced a few more unforeseen consequences than he'd bargained for. I shouldn't be surprised if he's already working on a rematch."

## Options

### Option A: I wouldn't miss this for the world.

**Next:** exhibition_result

**Text:**

Farid grins. "Excellent. I shall endeavor to provide a suitable spectacle."

You find a place beside the table as the two players draw their opening hands.

**Outcomes:**

- No additional game-state effects.

### Option B: Good luck, Farid. I've got a few things to attend to myself.

**Text:**

"Thank you, Antonio. I'll tell you how it went if I see you later. Assuming, of course, that the matter is worth discussing."

You leave them to their match.

**Outcomes:**

- No additional game-state effects.

### Option C: I'd like to see how your deck fares against his.

**Next:** exhibition_result

**Text:**

"So would I," Farid admits with a laugh.

You settle near the board, curious to see what the two players make of each other's strategies.

**Outcomes:**

- No additional game-state effects.

## Node: exhibition_result

**On enter:**

- Farid friendship +1.
- Farid respect +1.
- Add story tag `farid_memory_exhibition_witness`.
- Add memory `farid_memory_exhibition_witness` for farid: "I was glad you came to watch our little exhibition," Farid says. "It's rather a peculiar experience to play against somebody who knows all your old habits. Particularly when you've been cultivating a few new ones."

{{matchResult}}

**Passages:**

matchResult

When: farid_showcase_won has occurred

The first few turns are rather unremarkable. The visitor develops his position with admirable precision, countering Farid's more obvious threats and leaving him very little room to maneuver. Then an unexpected summon appears in a row where neither player had much reason to expect anything interesting to happen. Farid studies the new position and begins to smile.

With a succession of blue manipulation effects and a timely burst of red damage, he turns the attack his opponent had been preparing for into a rather elaborate distraction. A few turns later, his friend examines the board, laughs in disbelief and offers Farid his hand. The students around the table break into applause.

Farid is beaming. His friend promptly retrieves several of the discarded cards. "Wait. Did you actually build the deck with that possibility in mind?"

"Among others," Farid replies, with a thoroughly unsuccessful attempt at modesty.

When: farid_showcase_impressed has occurred

For much of the match, the visiting student seems to be in control. Farid eventually catches him off guard by turning an awkward summon into the basis of an entirely unexpected attack. For a few glorious turns, it looks as though _The Ministry of Unforeseen Consequences_ might justify every extravagant claim its creator has made on its behalf.

His opponent manages to recover, however, and wins by a narrow margin. Farid leans back with a groan before shaking his hand.

"That was beautifully done," his friend says. "Especially that business with the summon. How many different ways have you got of setting that up?"

Farid, who looked distinctly unhappy a moment ago, is suddenly very eager to explain. It seems that losing the match has not entirely spoiled his afternoon.

Otherwise:

Unfortunately, the Ministry has a particularly unproductive afternoon. Several of the creatures Farid summons are quite unsuited to the positions in which they appear. He manages a few ingenious maneuvers, but each one seems to leave him with another problem to solve. His opponent, meanwhile, steadily makes progress in the other rows.

When the match ends, Farid looks ruefully at his cards. His friend shakes his hand with a smile. "I must admit, I was unable to anticipate quite a lot of that."

"Yes, well. On several occasions neither was I."

The visitor points out a couple of cards that might have made a difference and offers him a rematch some other time. Farid is already taking another look at his deck. "Oh, absolutely. I think next time I'll give myself rather more to work with."

### Option A: That was certainly worth watching.

**Text:**

Farid smiles. "I'm glad you enjoyed it, Antonio. I certainly haven't run out of ideas for this deck."

He turns back to his friend, who is still examining the cards on the table.

**Outcomes:**

- No additional game-state effects.

### Option B: Let's go over some of those combinations.

**Text:**

The two duelists make room for you at the table. You discuss a few of the positions that arose during the match, looking at the choices each of them had available and the ways Farid might exploit similar circumstances in future.

Farid is particularly interested in hearing how the deck looked from the other side of the board. Once his friend has finished explaining, he turns to you. "And now, Fibonacci, I suppose you'll be incorporating all this into your preparations for our next match."

He looks rather pleased at the prospect.

**Outcomes:**

- Farid rivalry +1.
- Add memory `farid_memory_exhibition_analysis` for farid: "I rather enjoyed going over the exhibition with you afterwards," Farid remarks. "It's a useful thing, hearing what a deck looks like from the other side of the table. Even if it does mean finding out that some of one's more subtle intentions were perfectly obvious."

## Implementation notes

- The exhibition is an NPC-versus-NPC match. Do not start a player-controlled Hordes battle.
- Resolve the result from `farid_deck_building` when this event fires, before the attendance choice. Missing tag counts as 0.
  - 0–2 → `farid_showcase_failed`
  - 3–5 → `farid_showcase_impressed`
  - 6 or more → `farid_showcase_won`
- Persist exactly one result tag. Do not increment `farid_deck_building`.
- If `farid_deck_building` is at least 6, level up Farid once, whether or not Antonio watches.
- Publish only the lore for the locked result. Friendship, respect, witness memory, and later rivalry/analysis memory apply only if Antonio attends.
- Option B ends the event after the result and lore are already recorded.
- Preparation callbacks use the earlier event keys, most recent first. Compiled events do not record which option Antonio chose.
- The visiting consultant has no NPC key yet, so this event does not move him.
- If Antonio never opens this event, a later silent resolver should stamp the same result, lore, and optional Farid level-up.
