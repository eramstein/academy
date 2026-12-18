# Event: An Excellent Idea, Followed by Another

**Event ID:** `farid_an_excellent_idea`
**Trigger:** Day 8+ inclusive, afternoon
**Invitation:** Farid is working on a rather ambitious collection of card designs.
**Emotion:** happy

## Text

You find Farid hunched over the workbench, surrounded by cards and several sheets of paper. He is drawing a little arrow between two creatures when he notices you.

"Antonio! Look at this. If our opponent puts three creatures in this row, and we manage to draw these two cards before the fifth turn, we can do something quite extraordinary."

You look over the other sheets. There are several entirely different decks in various stages of conception, two of which appear to have acquired names before acquiring cards.

"What I'd really like," Farid explains, "is to build a deck that leaves my opponent with absolutely no idea what's going to happen next."

{{observation}}

He pulls out a chair for you and hands you a pencil. "Come on. Think of something ridiculous. We'll worry about making it work afterwards."

## Conditional passages

### observation

**When:** Emma is present.

"Well," Emma remarks, glancing at the papers as she passes, "at least your opponent won't be alone in that predicament."

Farid laughs. "Precisely! It's an advantage I intend to exploit."

**Otherwise:**

Farid surveys the bewildering assortment of diagrams. "Admittedly, at this stage, neither do I."

## Options

### Option A: What if you didn't know which creatures you were going to summon?

**Text:**

You suggest a deck that summons creatures at random, leaving both players to discover what appears on the board. The challenge would be to find a useful role for whatever turns up.

Farid puts down his pencil. "Oh, that's interesting. We could have cards that make good use of a strong creature, and others that benefit from losing a weak one. Even the disappointing summons might be worth something."

Soon, the two of you have produced an entirely new sheet of diagrams. Farid offers you one of his spare cards in thanks, still halfway through explaining another variation on your idea.

**Outcomes:**

- Farid respect +1.
- Farid friendship +1.
- Increment story tag `farid_deck_building` by 1.
- Level up inspiration crafting skill once.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_unexpected_summons` for farid: "I rather liked that afternoon we spent discussing random summons," Farid says. "There is something delightful about the idea of playing a card and being every bit as curious as your opponent to see what it does."

### Option B: Why would your opponent put all his creatures in that row?

**Text:**

Farid explains that the resulting attack would be devastating, which isn't quite an answer to your question. You suggest testing that particular interaction with just one enemy creature first. If it works, they can worry about the more elaborate version afterwards.

He stares at the diagram for a moment, then crosses out several arrows. "Actually, if we threaten this row as well, he might have a very good reason to move another creature over here."

You spend a little while working out ways in which the combination might arise naturally during a match. Farid is sufficiently pleased with the result to offer you a card from his spares.

**Outcomes:**

- Farid respect +2.
- Increment story tag `farid_deck_building` by 1.
- Level up inspiration crafting skill once.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

### Option C: I think this one should be called _The Grand Conspiracy of the Third Row_.

**Text:**

Farid considers the title with admirable seriousness. "The Grand Conspiracy of the Third Row," he repeats, writing it at the top of the page. "Yes. That gives the whole thing rather more dignity than it deserves."

He shows you another design that could also benefit from a name. You spend a pleasant few minutes naming decks that, at least for the moment, neither of you has the faintest idea how to build.

**Outcomes:**

- Farid friendship +1.
- Add story tag `farid_memory_grand_conspiracy`.
- Add memory `farid_memory_grand_conspiracy` for farid: Farid chuckles. "I've still got a sheet of paper with the words 'The Grand Conspiracy of the Third Row' written on it. Whatever becomes of the deck, Antonio, I maintain that we did some excellent work on the title."

## Implementation notes

- Emma's presence is optional; use the fallback passage when she is absent.
- The random summoning idea foreshadows Farid's next deck, but the mid-game summoning arc remains available regardless of Antonio's choice.
- This is a brainstorming encounter, not an actual crafting session or match. No cards are consumed.
- Each constructive branch awards exactly one deck-progress increment, one Inspiration level-up and one card choice.
