# Event: The Funeral Committee

**Event ID:** `farid_funeral_committee`
**Trigger:** Day 3–8 inclusive, afternoon or evening, Farid available in the cafeteria or at the practice tables. Manual trigger, once only.
**Invitation:** Farid is sorting his Hordes cards into two peculiar little piles.

## Text

Farid beckons you over to his table. Before him is a selection of red cards, which he has divided into two piles of very unequal size.

"These," he says, indicating the larger pile, "are going to die. These others are going to be exceedingly upset about it."

He explains that several of his creatures have the ability to grow temporarily stronger whenever one of their comrades dies. If enough creatures perish during the same turn, the survivors could deliver a truly devastating attack. Farid has named his new deck _The Funeral Committee_.

"The only difficulty, at present, is that I occasionally find myself without a committee."

{{proposal}}

Farid spreads the cards out between you. Judging by the number of creatures he intends to lose, a certain amount of thought will have to go into the proceedings.

## Conditional passages

### proposal

**When:** Antonio owes Farid an outstanding favor from the day-two wager.

"Remember that little wager of ours? Well, I've found a use for my favor. I need a second pair of eyes before I try this against someone. Help me sort out the deck and we'll call it even."

**When:** Antonio won the day-two wager (story tag farid_favor_owed).

"I thought I might consult the distinguished gentleman who cost me a hundred gold. You have apparently got some good ideas, and I'd like a few of them working in my interests for a change."

**Otherwise:**

"I could do with a second opinion before I take this into a match. It's amazing how much more ingenious a plan seems when there's nobody around to ask awkward questions."

## Effects

- Add known trait for Farid: He particularly enjoys red decks and elaborate, high-risk combinations that can produce spectacular victories.
- Add memory `farid_memory_funeral_committee` for farid: "Do you remember the Funeral Committee?" Farid asks, smiling. "I still think that was a splendid name for a deck. Most people neglect that important part of deck building. Quite apart from what the cards actually do, you ought to have something suitably impressive to announce when you win."

## Options

### Option A: Let's work out who needs to survive.

**Text:**

You suggest separating the creatures purely intended as sacrifices from those he actually wants to attack with. Farid starts rearranging his cards, selecting a few sturdier enrage creatures to keep on the board while you identify the more expendable ones.

"Yes, that would give us a second creature capable of doing something with all that rage." He removes a card from the pile, studies it regretfully, and puts it aside. "A shame. I was particularly looking forward to its death."

Once you're satisfied with the new selection, Farid pulls out his spare cards and offers you one in thanks.

**Outcomes:**

- Farid respect +1.
- Increment story tag `farid_deck_building` by 1.
- If Antonio owes Farid the day-two favor, settle that favor.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

### Option B: Why not make the opponent do some of the work?

**Text:**

You suggest using the opponent's strongest defenders to kill the weaker creatures. Send the expendable troops against those defenders first, let the retaliation do its work, then attack with the enraged survivors in a less heavily defended row.

Farid looks from one pile to the other. He takes a moment to consider the idea, then breaks into a grin. "Oh, I like that. We could even encourage him to put more defenders there. The more formidable his defenses, the more useful they become to us."

The two of you spend a little while exploring different attack sequences. By the time you're finished, Farid looks positively impatient to find someone to play against. He insists that you choose one of his spare cards before you go.

**Outcomes:**

- Farid respect +2.
- Increment story tag `farid_deck_building` by 1.
- If Antonio owes Farid the day-two favor, settle that favor.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_funeral_accomplice` for farid: Farid chuckles. "I've always liked your suggestion for the Funeral Committee, you know. There is something particularly satisfying about finding a use for somebody else's strongest cards."

### Option C: I have time to take a quick look.

**Text:**

You haven't got time to go through the entire deck, but you notice that a surprising number of Farid's would-be casualties are rather expensive creatures. At this rate, he may spend half the match assembling an army whose only function is to disappear.

"Yes, I suppose paying a fortune for the privilege of losing a creature is rather perverse," he concedes. Together, you find a couple of cheaper alternatives.

"That'll do nicely. Much appreciated, Antonio." He gathers the cards you have set aside and offers you a choice from his spares.

**Outcomes:**

- Farid friendship +1.
- Farid respect +1.
- Increment story tag `farid_deck_building` by 1.
- If Antonio owes Farid the day-two favor, settle that favor; Farid accepts the shorter review as full payment.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

### Option D: Not right now, I'm afraid.

**Text:**

"Fair enough," says Farid, gathering up his cards. "I'll find another accomplice."

He returns to considering the merits of one particular creature, muttering something about a very promising life expectancy of approximately one turn.

**Outcomes:**

- None. If Antonio owes the day-two favor, it remains outstanding.
- Farid continues developing the deck independently. The later playtest event remains available.
