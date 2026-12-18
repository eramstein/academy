# Event: A Highly Selective Curriculum

**Event ID:** `farid_highly_selective_curriculum`
**Trigger:** Day 16+, evening, friendship with Farid ≥ 2 or respect with Farid ≥ 3.
**Place:** library
**NPC Emotion:** farid — happy
**Invitation:** Farid is studying a rather eclectic selection of books in the library.

## Text

You find Farid sitting at a library table with four open books and a growing collection of notes. He looks up as you approach and indicates the chair beside him.

"I came here to read a chapter on red essences. Somewhere along the way I became interested in the conditions under which a card can activate an ability, and that led me to another book. Three books later, here I am."

He shows you a particularly interesting passage and explains the sort of card he would like to create. He has discovered a few ways in which his idea might actually be feasible, although each seems to raise an entirely new question.

"I quite enjoy studying like this. The trouble with doing it alone is that I have nobody to tell me when an idea is particularly good or particularly stupid."

Farid considers you for a moment. "Are you free on Thursday evenings? We could study together regularly. No obligation to stick to the curriculum, of course. I think they make us do quite enough of that during the week."

## Options

### Option A: Thursday evenings sound good to me.

**Text:**

"Excellent!" Farid says, looking genuinely pleased. "We'll take turns bringing something interesting to work on. A card, an unusual crafting technique, a question we haven't managed to answer... whatever takes our fancy."

He glances at his collection of books. "Although we may have to establish some sort of limit on the number of books we start reading before we finish the first one."

**Outcomes:**

- Farid friendship +1.
- Farid respect +1.
- Offer to schedule weekly studying with Farid on Thursday evening at the library. Schedule the activity if accepted and the slot is available.

### Option B: I can't promise every Thursday, but let's study together now.

**Text:**

Farid readily agrees and moves a couple of books aside to make room for you.

You spend some time exploring the interaction between different red essence abilities. One of your ideas sends Farid back to an earlier chapter, where he discovers a detail he had previously overlooked. In return, he shows you a few particularly useful passages from his own reading.

By the time you finish, there are several promising ideas in his notes and considerably more questions than when you started.

"That was a productive evening," Farid says. He offers you one of his spare cards, which he thinks might be useful in your own experiments.

**Outcomes:**

- Farid respect +1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_selective_curriculum` for farid: "I rather enjoyed studying with you," Farid remarks. "We began with one question and ended up with about seven. I've always thought that was a good indication of an interesting evening."

### Option C: Thanks, but I'll have to pass.

**Text:**

"No problem. I suspect I'll still have plenty of questions should you ever change your mind."

Farid returns to his books, pausing to make another note in the margin of his paper.

**Outcomes:**

- None.

## Implementation notes

- The Thursday evening recurring study offer is available only through this event. Use the normal scheduling flow; do not overwrite an existing activity when the slot is occupied.
- The one-off study session awards only the listed respect and card gift.
- Regular studying uses its normal gameplay progression. Neither this event nor the recurring activity automatically increments `farid_deck_building`.
