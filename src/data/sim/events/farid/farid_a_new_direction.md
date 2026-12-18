# Event: A New Direction

**Event ID:** `farid_a_new_direction`
**Trigger:** Day 14+
**Place:** Cafeteria
**Invitation:** Farid is examining a new collection of Hordes cards at one of the cafeteria tables.

## Text

You find Farid sitting at a table in the cafeteria, sorting through a collection of rather unfamiliar cards.

{{previousDeck}}

His latest interest is in cards that summon random creatures. If everything goes well, he explains, he could find himself with a rather formidable army for a modest expenditure of mana. If everything goes badly, he could find himself with three creatures of very little conceivable use.

"The wonderful thing about it," he says, "is that my opponent can study my deck beforehand and still have no idea what he'll be facing."

He has christened the deck _The Uninvited Guests_. The difficulty, as he sees it, isn't so much the uncertainty of the summons as finding something interesting to do with them. He pushes a handful of cards towards you.

"What do you reckon? I need more ways of getting the whole thing started, and preferably something to keep me alive until it becomes entertaining."

## Conditional passages

### previousDeck

**When:** `farid_funeral_committee` or `farid_last_rites_please` has occurred.

Noticing your interest, Farid grins. "Ah, the Funeral Committee? A most educational experiment. I've put it aside for the moment. Something rather interesting has occurred to me in the meantime."

**Otherwise:**

"I've been experimenting with enrage decks for the past few days," Farid explains. "Very interesting, but I've stumbled upon something I find even more promising."

## Options

### Option A: Keep a few cards that are useful regardless of what you summon.

**Text:**

You suggest including a few inexpensive creatures and direct damage cards that can help Farid hold a row or deal with an immediate threat, whatever his summons happen to produce.

Farid looks through his cards again. Several of his more extravagant combinations require a particular type of creature to appear, and he reluctantly sets a few of those cards aside.

"Yes, I see what you're getting at. I want to be surprised by what I summon, not by the fact that I haven't survived long enough to summon it."

Together, you work out a more flexible selection of cards. Farid is quite pleased with the result and offers you a choice from his spares.

**Outcomes:**

- Farid respect +2.
- Increment story tag `farid_deck_building` by 1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

### Option B: Why not invite the Funeral Committee to the party?

**Text:**

You suggest bringing some of the enrage creatures into his new deck. A particularly powerful summon could form the basis of an offensive. Less impressive creatures, on the other hand, could be sacrificed to fuel an entirely different attack.

Farid stops sorting his cards. "Wait. So a disappointing summon might actually be the better result, depending on what I've already played?"

He pulls out a handful of cards from his old deck. Within minutes, he's imagining a match in which his opponent is faced with the rather unpleasant decision of whether or not to kill the creatures that have appeared.

"Oh, this is going to be fun. I look forward to seeing how you get yourself out of it."

He offers you one of his spare cards, apparently quite happy to contribute to the strength of his future opponent.

**Outcomes:**

- Farid respect +1.
- Farid rivalry +1.
- Increment story tag `farid_deck_building` by 1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_uninvited_funeral` for farid: "I rather liked your idea of combining summoning and enrage," Farid remarks. "There is something delightful about being sincerely pleased to summon a thoroughly mediocre creature."

### Option C: I hope you've given your guests suitably distinguished names.

**Text:**

Farid takes the suggestion entirely seriously. He produces an illustration of a particularly unimpressive little goblin and introduces him to you as His Excellency the Ambassador.

"If he happens to turn up at a crucial moment," Farid explains, "I shall at least be able to give him a warm welcome."

You spend a while discussing some of the other guests Farid might find himself entertaining. By the time you leave, the deck has acquired considerably more personality, if not necessarily more power.

**Outcomes:**

- Farid friendship +1.
- Add memory `farid_memory_uninvited_ambassador` for farid: "I've been thinking about His Excellency the Ambassador," Farid tells you. "A splendid title for a creature whose arrival is unlikely to improve anybody's situation."

## Implementation notes

- The previous deck events are not prerequisites. Farid has pursued his enrage experiments independently if Antonio did not participate.
- Farid retains access to the Funeral Committee and may revisit it in later matches. The Uninvited Guests is his new current experiment.
- The suggested card combinations are illustrative and should use existing random summon, direct damage and enrage mechanics. No actual match or card crafting occurs during this event.
- Only the two constructive branches increase `farid_deck_building` and award a card gift.
