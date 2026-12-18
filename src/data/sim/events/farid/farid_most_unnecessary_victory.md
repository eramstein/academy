# Event: The Most Unnecessary Victory

**Event ID:** `farid_most_unnecessary_victory`
**Trigger:** Day 19+, evening, manual trigger, once only.
**Place:** royal_pigeon_inn
**NPC Emotion:** farid — happy
**Invitation:** Farid and Ousmane are organizing a rather unusual Hordes competition at the inn.

## Text

You find Farid and Ousmane occupying one of the larger tables at the Royal Pigeon Inn. Several students have gathered around them, and Ousmane is holding a tankard with the solemnity of a magistrate presiding over a difficult case.

"Antonio!" Farid calls. "You've arrived just in time. I've instituted a prize for the most entertaining play of the evening."

"An important distinction," Ousmane explains. "Victory alone is not considered sufficient. The committee wishes to be surprised, impressed, or, failing that, thoroughly amused."

"The committee being Ousmane," Farid adds. "I have put up a hundred and fifty gold for any student who manages to satisfy his exacting criteria."

Farid shows you his latest version of _The Uninvited Guests_. He is quite eager to see what the deck will produce under these rather agreeable circumstances.

## Effects

- Move NPC ousmane to royal_pigeon_inn.

## Options

### Option A: I think your guests and I ought to become acquainted.

**Text:**

"By all means!" Farid says, clearing a space for your cards.

Ousmane settles back to observe the match. "Gentlemen, I remind you that an unnecessarily complicated victory is worth considerably more to this committee than a straightforward one."

**Outcomes:**

- Start a normal Hordes exhibition match against Farid using his summoning deck, _The Uninvited Guests_.
- On completion of the match, regardless of the result, continue to node `post_match`.

### Option B: Let's see if we can come up with something worth demonstrating.

**Text:**

You and Farid arrange a few cards on the table and set about devising a particularly awkward position for his deck to deal with. You suggest keeping a few resources in reserve until he knows what his random summons have produced, leaving him free to choose a different course of action depending on the outcome.

Farid works through the possibilities with growing enthusiasm. Before long, you've found several interesting ways of playing out the position. He gives you a choice from his spare cards in thanks.

Ousmane leans over to look at your arrangement. "Now then, gentlemen. Is there anything in all this that merits the attention of the committee?"

**Outcomes:**

- Farid respect +1.
- Increment story tag `farid_deck_building` by 1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Continue to node `judging`.

### Option C: I think I'll just enjoy the spectacle.

**Text:**

You settle in with a drink and leave the more ambitious students to their cards. Ousmane maintains a thoroughly serious expression while Farid offers an increasingly elaborate account of what he hopes his next match will look like.

It turns into a very pleasant evening. Farid is particularly pleased whenever someone produces an idea he hadn't thought of himself, irrespective of how well it actually works.

**Outcomes:**

- Farid friendship +1.
- End event.

## Nodes

### Node: post_match

**NPC Emotion:** farid — happy

**Text:**

Farid is in excellent spirits as the two of you go over the match. You compare a few of the crucial decisions and consider how his response might have changed if one of his summons had produced a different creature.

You suggest that it might be worth keeping an inexpensive damage spell in reserve until he knows what has appeared. It could help him exploit a promising opening or deal with a threat his summons are ill-equipped to handle.

Farid likes the idea and offers you one of his spare cards. Ousmane puts down his tankard and looks between you.

"Well, Antonio? Have you anything to submit to the committee?"

**On enter:**

- Farid rivalry +1.
- Farid friendship +1.
- Add story tag `farid_practice_match`.
- Increment story tag `farid_deck_building` by 1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

#### Options

##### Option A: Hear what the committee has to say.

**Outcomes:**

- Continue to node `judging`.

### Node: judging

**NPC Emotion:** ousmane — happy

**Text:**

Ousmane folds his hands on the table. "I shall consider a demonstration of some ingenuity. It needn't have won a match. Life is full of ingenious ideas that come to unfortunate ends."

Farid makes an appreciative noise.

#### Options

##### Option A: Demonstrate an ingenious play for the committee.

**Skill check:** Intelligence, medium difficulty (use the game's existing check scale).

**Success text:**

You arrange a few cards on the table and demonstrate a sequence of plays that turns an apparently unpromising position into a rather nasty surprise for the opponent.

Ousmane considers the position, then works through the sequence himself. Farid spots the final implication a moment before he does and bursts out laughing.

"Oh, that's beautiful. I wish I'd thought of that."

Ousmane raises his tankard. "The committee has reached a decision. A most unnecessary victory indeed!"

Farid hands you a pouch of gold with a broad grin. He looks almost as pleased as if he'd come up with the idea himself.

**Success outcomes:**

- Gain 150 gold, personally given by Farid.
- Add memory `farid_memory_unnecessary_victory_prize` for farid: "That little prize at the Royal Pigeon was money well spent," Farid tells you. "Although I do find it rather inconvenient when somebody else comes up with the ideas I wish I'd had myself."
- Add lore `farid_lore_unnecessary_victory_prize` (use once): "I heard you won Farid's prize for the most entertaining Hordes play at the Royal Pigeon," your companion remarks, amused. "Apparently, Ousmane took his duties as judge very seriously indeed."
- End event.

**Failure text:**

You attempt to demonstrate your combination, but Ousmane points out a perfectly ordinary response from the opposing player that would bring the whole enterprise to a rather premature conclusion.

Farid studies the position. "Ah. That is inconvenient."

"An interesting idea nonetheless," Ousmane declares. "I shall reserve judgment until somebody works out how to get past that little difficulty."

Farid is already considering how the combination might be salvaged. There is still plenty to enjoy about the evening, even without the prize.

**Failure outcomes:**

- No additional reward. Keep all rewards earned through the preceding branch.
- End event.

##### Option B: I'll leave the competition to the others.

**Text:**

"A man of modest ambitions," Ousmane remarks approvingly.

Farid laughs and orders another drink. The evening continues in much the same agreeable fashion.

**Outcomes:**

- No additional reward.
- End event.

## Implementation notes

- The Intelligence check judges a concrete tactical demonstration, not Antonio's match result. A match victory is neither required nor sufficient to earn the prize.
- Only branches A and B reach the judging node. Each has already earned its own deck-progress increment and card gift before the optional prize check.
- Award the 150 gold and the prize-specific memory/lore only on a successful check, once. No additional event-specific gold for simply winning the exhibition match.
- No special match rules or new card mechanics are needed. Do not claim a particular combination occurred during the actual match unless the game records it.
- `royal_pigeon_inn` is the proposed place key; use the existing Royal Pigeon Inn key if it differs.
