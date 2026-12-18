# Event: Three Ways to Make an Entrance

**Event ID:** `farid_three_ways_to_make_an_entrance`
**Trigger:** Day 30+. Manual trigger, once only.
**Place:** academy_workshop
**NPC Emotion:** farid — happy
**Invitation:** Farid has prepared three rather unconventional openings for his new deck.

## Text

You find Farid arranging his Arabian cards into three distinct groups. He has finally assembled a playable version of _The Ministry of Unforeseen Consequences_ and is now considering how best to introduce it to the world.

"I have three possible openings. This one is quite powerful. This one is considerably more elegant, although it requires a somewhat cooperative opening hand. And this one..."

He studies the third group of cards with evident affection.

"...is probably a mistake."

You ask why he hasn't removed it.

"Well, imagine if it works."

With the visit from his former school approaching, Farid is particularly keen to perfect his creation. He would like to demonstrate that his time at the Academy has been spent doing something more interesting than reproducing the methods he was taught elsewhere.

"I don't necessarily need him to think I'm a better player," Farid explains. "I'd settle for making him put his cards down and ask me what on earth I've just done."

## Options

### Option A: Let's see what happens in an actual match.

**Text:**

"By all means! The Ministry is now accepting its first diplomatic visitors."

Farid gathers his cards and shuffles his deck.

**Outcomes:**

- Start a Hordes match against Farid using his Arabian deck prototype.
- On match completion, proceed to node `match_review`.

### Option B: Let's give your third opening a second possible ending.

**Text:**

Rather than persuading Farid to abandon his most extravagant opening, you investigate what he could do if its initial combination fails. Together, you look for an alternative card that could contribute to the intended sequence while remaining useful in other circumstances.

The exercise takes you in a somewhat unexpected direction. By combining a red effect with blue board manipulation, you discover another promising interaction that neither of you had originally considered.

Farid examines the revised design with satisfaction.

"Marvellous. We've taken a perfectly unreasonable idea and given it a second opportunity to be unreasonable."

He offers you a card from his collection in appreciation.

**Outcomes:**

- Farid respect +2.
- Increment story tag `farid_deck_building` by 1.
- Level up inspiration crafting skill once.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

### Option C: Have you considered making a formal announcement before playing?

**Text:**

Farid is immediately receptive to the idea. The two of you spend a few minutes devising an appropriately grand introduction for his deck.

"'Ladies and gentlemen, the Ministry regrets to inform you that the situation is no longer under control.'"

He considers this for a moment.

"Perhaps I should save that for the second turn."

By the time you leave, Farid has made considerably more progress on his opening speech than on his opening hand.

**Outcomes:**

- Farid friendship +1.
- Add memory `farid_memory_ministry_announcement` for farid: Farid greets you with unusual solemnity. "The Ministry wishes to thank you for your continued support. Its activities remain largely experimental, and its commitment to winning should not be mistaken for a guarantee."

## Nodes

### match_review

**Text:**

After the match, Farid invites you to go over a few of the situations that arose. You reconstruct one of the more interesting turns, examining what other opportunities might have presented themselves with a different sequence of plays.

The discussion gives you an idea for a more versatile combination. Farid reaches for his notebook, and what begins as a simple match review soon turns into an enthusiastic discussion about card design.

"You see, this is precisely what I enjoy about this deck. Even when I've finished playing a match, I can discover another way I might have played it."

He thanks you for the exercise and offers you a card from his collection.

**Outcomes:**

- Farid rivalry +1.
- Farid respect +1.
- Add story tag `farid_practice_match`.
- Increment story tag `farid_deck_building` by 1.
- Level up inspiration crafting skill once.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

## Implementation notes

- The Arabian deck prototype exists even if Antonio missed the previous crafting event.
- The match-review node triggers after match completion, regardless of victory or defeat.
- Do not assume that a particular combination succeeded or failed during the match.
- Preserve the deck's high-risk, high-reward identity when implementing its composition.
- The inspiration skill increase, card gift and deck-building increment are mutually exclusive rewards between the two constructive branches.
