# Event: Something Rather More Ambitious

**Event ID:** `farid_something_rather_more_ambitious`
**Trigger:** Day 28+.
**Place:** academy_workshop
**NPC Emotion:** farid — happy
**Invitation:** Farid is eager to show you his experiments with Arabian cards.

## Text

Farid greets you with unusual enthusiasm and makes room for you at his workbench. Among the familiar red cards, you notice a considerable number of blue ones.

"Fibonacci! I've been experimenting with Arabian cards. I must confess I've developed a newfound appreciation for blue. Not that I've grown any fonder of predictability, mind you. Quite the opposite."

He arranges several cards on the table. His idea is to use random summons to create unexpected situations, then take advantage of them through blue's ability to manipulate the board and draw additional cards.

"Imagine summoning a magnificent creature in precisely the wrong row. Previously, I'd have had to accept that as one of life's little tragedies. Now, I might actually be able to do something about it."

He shows you several possible combinations, each leading to a different outcome depending on which creatures are summoned and what cards he subsequently draws.

"I'm calling it _The Ministry of Unforeseen Consequences_."

Judging by the number of unfinished designs covering his workbench, the Ministry already has a substantial administrative backlog.

## Options

### Option A: Let's find some blue cards that make your summons more versatile.

**Text:**

You examine the possible summoning outcomes together. Rather than trying to find a different answer for every creature, you suggest looking for spells that can prove useful in several different situations.

Board manipulation could help redirect an unexpectedly powerful creature towards a vulnerable row, while additional card draw might provide the means to exploit a less impressive summon. You also consider how to develop both color thresholds without delaying Farid's aggressive openings too much.

Farid enthusiastically revises his notes.

"Excellent. We're not making the deck more predictable. We're making its unpredictability more profitable. An important distinction!"

He offers you a handful of moxes from his experimental supplies.

**Outcomes:**

- Farid respect +2.
- Increment story tag `farid_deck_building` by 1.
- Receive 5 moxes.
- Add memory `farid_memory_unforeseen_consequences` for farid: "You know, Fibonacci, I used to consider blue a rather unnecessarily sensible color. I've since discovered that there's something immensely satisfying about creating a problem with red and solving it with blue."

### Option B: Perhaps we should decide which of these ideas to prototype first.

**Text:**

Farid reluctantly agrees to limit himself to a single experiment. Together, you sort through his designs, comparing their potential, crafting requirements and the difficulties involved in actually putting the necessary cards into play.

One particularly extravagant concept catches your attention. It has several promising outcomes, requires comparatively few new cards and leaves sufficient room for further experimentation.

"Right. We'll start with that one," Farid declares, setting the other designs aside.

He looks at them for a moment.

"Of course, that doesn't mean I won't eventually make the others."

Pleased to have settled on something, he shares some of his crafting materials with you.

**Outcomes:**

- Farid friendship +1.
- Farid respect +1.
- Increment story tag `farid_deck_building` by 1.
- Receive 5 moxes.

### Option C: I look forward to seeing the Ministry in action.

**Text:**

"As do I! Preferably with an audience. It would be a terrible shame to discover a magnificent combination with nobody there to appreciate it."

He returns to his designs, humming cheerfully. Before you leave, you notice him reaching for yet another blank sheet of paper.

**Outcomes:**

- Farid friendship +1.

## Implementation notes

- No prerequisite event or minimum deck-building progress.
- Use existing red and blue cards and Arabian card mechanics when implementing Farid's new deck.
- Respect existing color thresholds, mana costs, movement restrictions and summoning sickness.
- The event develops deck concepts; it does not introduce new card abilities or keywords.
- The 5-mox resource gift and deck-building increment are awarded only once, through either Option A or Option B.
