# Event: A Pleasantly Unproductive Evening

**Event ID:** `farid_a_pleasantly_unproductive_evening`
**Trigger:** Day 42+, evening, after Farid's exhibition has been resolved; Farid friendship ≥ 4, or Farid friendship ≥ 1 and rivalry ≥ 4. Manual trigger, once only. No prerequisite attendance at the exhibition or other consultant events.
**Place:** royal_pigeon_inn
**NPC Emotion:** farid — happy
**Invitation:** Farid has saved you a seat at the Royal Pigeon Inn.

## Text

Farid waves you over as you enter the Royal Pigeon Inn. There is a spare chair beside him, and for once the table is mercifully free of cards, diagrams and other implements of competitive endeavor.

"Ah, Fibonacci. Come and have a drink. I've absolutely nothing of importance to discuss with you."

{{reminiscence}}

The conversation drifts from one subject to another, occasionally interrupted by the arrival of something to eat. Farid turns out to have a number of opinions on matters that have nothing whatsoever to do with artificery. The inn's choice of cheese, for instance, seems to meet with his unqualified approval.

{{friendship}}

Just as you're thinking of calling it a night, Farid stops in the middle of a sentence. You recognize the expression on his face. He rummages through his pockets, eventually produces a scrap of paper and writes rather zealously across the top of it:

_The Most Honourable Society for the Compulsory Relocation of Inconvenient Persons and Other Creatures._

"Antonio. How much do you know about abilities that trigger when a creature moves? In particular, if the creature's being moved by something else?"

It appears that a perfectly pleasant and unproductive evening may yet result in a deck.

## Conditional passages

### reminiscence

**When:** `farid_ball_game` has occurred.

Somehow the two of you end up talking about the ball game Molly organized. Farid maintains that he was quite right about the tactics, although he admits that following several of his own suggestions left him in a rather unfortunate physical condition. "It's an extraordinary thing, Antonio. You can spend all afternoon moving your forces around a Hordes board without once having to sit down and catch your breath."

**When:** Antonio helped name the deck in `farid_an_excellent_idea` (the branch granting `farid_memory_grand_conspiracy`).

Farid reminds you of the afternoon you spent devising _The Grand Conspiracy of the Third Row_. He still has the title written down, and is rather proud of it. "One of these days I shall manage to make a deck that does justice to the name. Fortunately, the name itself requires no further work."

**When:** Antonio witnessed the exhibition and received `farid_memory_exhibition_witness`.

You spend a little while discussing the recent visit. Farid confesses that he had forgotten how competitive his old friend could be over even the most inconsequential matters. Apparently, the two of them once spent an entire lunch break trying to work out who could peel an apple in the longest uninterrupted strip. Farid maintains that his defeat was due to an inferior apple.

**When:** Antonio completed a Hordes practice match against Farid.

The conversation turns to one of your previous matches. Farid seems particularly amused by the fact that, by now, you both have a fairly good idea of the sort of nonsense the other is capable of. "It does rather raise the question of what we're going to have to do in order to surprise each other in future."

**Otherwise:**

Farid leans back in his chair and begins telling you about an argument he overheard in town concerning which of two identical-looking pastries was the better value. He had been rather tempted to intervene on the grounds that neither party had thought to weigh them. Fortunately, he was hungry enough to have other priorities.

### friendship

**When:** Farid friendship ≥ 6.

"You know," Farid says at one point, looking around the inn, "I'm rather glad I came here. I didn't altogether expect to enjoy myself this much."

He smiles at you and raises his glass. "Good company, too. Even on the occasions when we haven't got anything particularly important to say."

**Otherwise:**

Farid stretches his legs under the table. "We ought to do this more often, Antonio. There is something to be said for the occasional evening that doesn't require either of us to demonstrate our intellectual superiority."

## Options

### Option A: All right. Tell me what you have in mind.

**Text:**

Farid describes a few possibilities for combining movement-triggered abilities with blue manipulation effects. He is particularly interested in finding out whether a card moved by another ability might generate an unexpected benefit. It takes him considerably less time to explain the general concept than it took to decide what to call it.

As he gets his cards out, he discovers one he thinks you might find useful and offers it to you.

"Here. Perhaps you'll come up with something even more ridiculous than what I've just described."

**Outcomes:**

- Farid friendship +2.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

### Option B: Save it for tomorrow. I'm getting another round.

**Text:**

Farid looks at his scrap of paper, then at the empty glasses.

"An excellent decision. The Society can have its inaugural meeting tomorrow."

He folds the paper away and resumes the conversation you were having before the Society came into existence. Neither of you ends up leaving quite as early as you had intended.

**Outcomes:**

- Farid friendship +2.
- Add memory `farid_memory_pleasantly_unproductive` for farid: "I rather enjoyed that thoroughly unproductive evening of ours," Farid tells you. "It turns out the Academy has taught us quite enough things to discuss without having to invent a new deck every time we sit down."

### Option C: I demand a match before you get any further with this.

**Text:**

"Oh, that's rather unscrupulous of you, Fibonacci!" Farid declares, looking thoroughly delighted. "Trying to seize the fleeting opportunity during which I haven't got an entirely new deck to inflict upon you."

He takes the suggestion entirely seriously and promises you a match in the near future. Then he adds a few more words to the title of his proposed deck. Apparently, your advantage may be more fleeting than you'd hoped.

**Outcomes:**

- Farid rivalry +2.
- Farid friendship +1.
