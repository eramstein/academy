# Event: An Elegant Theory

**Event ID:** `farid_an_elegant_theory`
**Trigger:** Day 36–38 inclusive, during the visiting consultant's week and before Farid's exhibition match. Manual trigger, once only. No prerequisite event.
**Place:** workshop
**NPC Emotion:** farid — thoughtful
**Invitation:** Farid is demonstrating his latest deck during one of the visiting student's sessions.

## Text

You arrive just in time to hear Farid explain how his new Arabian deck, _The Ministry of Unforeseen Consequences_, can produce a rather devastating attack. His former training partner studies the cards laid out on the practice table.

"That's very clever. What happens if you summon something else?"

"I'm glad you asked," Farid replies, reaching for another card. "In that case, I can do something entirely different."

His friend listens to the alternative with interest. Then he selects a considerably less impressive creature from the possible summons and places it on the board. Farid considers it for a moment. "Ah. Yes. That fellow."

They both laugh, though Farid is rather reluctant to concede the point. He explains that his deck is designed to exploit several different positions, not to reproduce the same opening with admirable regularity. His friend agrees that testing only for the intended combination would miss much of what makes it interesting.

"But you still have to survive the occasions when nothing particularly interesting happens, Farid."

"An unfortunate limitation of the rules, I grant you."

The visitor proposes an informal demonstration match towards the end of his stay. A few of the students have already gathered around the table, and he suspects they would enjoy seeing the deck in action. Farid accepts with such alacrity that you wonder whether he had been waiting for the invitation all along.

"That gives me a few days," he says, turning back to his cards. "What do you think, Antonio?"

## Effects

- Move the visiting consultant NPC to `workshop` (use his established NPC key).

## Options

### Option A: Let's start with the creature he just put on the board.

**Text:**

You examine the unfortunate little creature. It is too weak to mount a serious attack in its current row, but a blue movement effect could put it in a vacant one, where it could at least threaten the opposing land. Meanwhile, Farid could devote his remaining resources to a more promising position. You suggest including a few cards that serve this purpose rather than relying on a spectacular summon to make them useful.

Farid tries the arrangement in a couple of different positions. His friend suggests a further adjustment, and Farid makes a note of it. "Very well. I shall have to afford this little gentleman considerably more respect in future."

He offers you a choice from his spare cards and some moxes for your own crafting experiments.

**Outcomes:**

- Farid respect +2.
- Increment story tag `farid_deck_building` by 1.
- Add story tag `farid_helped_elegant_theory`.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Gain 10 moxes.
- Add memory `farid_memory_elegant_theory_awkward_summon` for farid: "I've been giving some thought to that rather unpromising creature we discussed," Farid tells you. "It occurs to me that an opponent who thinks the worst is over may be particularly susceptible to a surprise. I rather like that."

### Option B: Why not exploit how predictable his own deck is?

**Text:**

You ask the visitor how he would ordinarily respond to an early attack. He illustrates a few defensive arrangements, explaining the advantages of each. You suggest that Farid could use red to establish a credible threat in one row, then use blue movement and card draw to develop an attack elsewhere if the visitor commits his defenders to the first.

Farid looks delighted. "Oh, I do like that. Particularly since we've just had the courtesy of telling him about it."

"Yes," his friend replies, smiling. "I shall endeavor to remember."

Farid spends the next few minutes considering how to make the maneuver useful with several different summons. Pleased with the discussion, he offers you a card from his spares and a handful of moxes.

**Outcomes:**

- Farid rivalry +1.
- Farid respect +1.
- Increment story tag `farid_deck_building` by 1.
- Add story tag `farid_helped_elegant_theory`.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Gain 10 moxes.

### Option C: I think a simpler deck would be more effective.

**Text:**

You point out that every card devoted to an unusual combination is one less card that Farid can rely on in an ordinary position. His friend nods, and Farid gives the suggestion some thought.

"Quite possibly. But I've got a perfectly decent collection of ordinary decks already. I'd like to see what I can make of this one before I start taking all the interesting bits out of it."

He turns over a card that he has so far been rather reluctant to remove and studies it again.

**Outcomes:**

- Farid respect +1.

### Option D: I'll leave you to your preparations.

**Text:**

Farid nods and resumes his demonstration. By the time you leave the table, his friend has proposed another awkward position, prompting Farid to retrieve an entirely new handful of cards.

**Outcomes:**

- None.

## Implementation notes

- Farid has developed the Arabian red/blue prototype independently if Antonio missed its previous events.
- The visitor's NPC key and the workshop place key should be matched to the game's existing definitions. The visitor is an advanced student, not a teacher or evaluator of Farid's grades.
- The exhibition is agreed in the shared opening and arranged offscreen if Antonio misses this event. Do not make this event, any option, or a new attendance-dependent tag a prerequisite for the exhibition.
- Only A and B grant one deck-progress increment, one card gift and 10 moxes. These are mutually exclusive rewards. No actual Hordes match or card crafting occurs in this event.
- The combinations are narrative examples of existing red randomness and blue manipulation/draw mechanics, not new card abilities.
