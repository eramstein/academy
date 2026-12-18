# Event: The Other Version of the Story

**Event ID:** `farid_the_other_version_of_the_story`
**Trigger:** Day 37–39 inclusive, evening, during the visiting consultant's week. Manual trigger, once only. No prerequisite event.
**Place:** royal_pigeon_inn
**NPC Emotion:** farid — thoughtful
**Invitation:** Farid and the visiting student have found a quiet table at the Royal Pigeon Inn.

## Text

{{conversation}}

## Conditional passages

### conversation

**When:** Farid friendship ≥ 4.

Farid is sitting with his former training partner in a quiet corner of the inn. He beckons you over as you pass their table. There's a certain tension between them, although neither seems particularly eager to leave.

"Antonio, perhaps you can help us settle something," Farid says. "I was just explaining why I had no great desire to spend another year playing decks somebody else had approved of."

His friend sets down his glass. "And I understood that. I agreed with a surprising amount of what you said about the selection process. But did you really have to make that speech about me?"

Farid looks uncomfortable. "It wasn't really a speech."

"It had an audience, Farid. They applauded."

Farid cannot quite dispute either point. His friend reminds him that he had argued for Farid's inclusion on the team, even if he had reservations about some of his proposed decks.

"I wanted you on the team. I just wanted you to test a few of those combinations before we went into a tournament. And then I spent the rest of the week listening to people congratulate me on being the least objectionable substitute for you."

Farid frowns. "I didn't know you'd spoken to the teachers about me."

"You didn't ask."

For a little while, neither of them says anything. The visitor eventually leans forward. "Look, I don't expect you to change your mind about the school. But do you honestly think I got my place because the teachers lacked imagination?"

Farid has no immediate reply. He turns to you. "Well, Antonio? You've heard both of us. What do you make of all this?"

**Otherwise:**

You notice Farid at a quiet table with the visiting student. They are speaking in low voices, and you decide not to interrupt. A little later, as the visitor takes his leave, Farid notices you and offers you a rather distracted smile.

"Ah, Antonio. Sorry about that. We had something to discuss from our days at the old school."

He looks down at his glass for a moment. Whatever the two of them were discussing, it doesn't seem to have been about cards.

## Effects

- Move the visiting consultant NPC to `royal_pigeon_inn` (use his established NPC key).

## Options

### Option A: You can disagree with the school's decision without making it his fault.

**Available when:** Farid friendship ≥ 4.

**Text:**

Farid listens to you, then looks at his friend. "You know perfectly well I think you're a superb player. I've probably learned more from you than from half our instructors."

"Then I would rather have heard that at the time."

"Yes," Farid says quietly. "I should have said it. I was angry with the teachers and I knew I could get a laugh out of everyone by making fun of the person they'd selected. It was a rotten thing to do. I'm sorry."

His friend nods. "Thank you."

You stay with them for a little while longer. Eventually, the conversation turns to one of their old matches. Farid makes a point of letting his friend tell this particular story, even when he reaches a detail that is distinctly unfavorable to him.

**Outcomes:**

- Farid friendship +2.
- Farid respect +1.
- Add memory `farid_memory_other_version_friendship` for farid: "I appreciated what you said at the inn," Farid tells you. "I'd spent so much time thinking about what the teachers had done that I'd rather neglected to think about what I'd done. Thank you for the distinction, Antonio."

### Option B: I think he earned his place. That doesn't mean the selection process was fair.

**Available when:** Farid friendship ≥ 4.

**Text:**

Farid takes a moment to consider your answer. "I still think they were far too concerned with finding players who wouldn't do anything unexpected. A tournament is precisely where I'd have thought a little imagination might be useful."

His friend smiles faintly. "We're unlikely to settle that one over a drink."

"No, probably not." Farid looks at him. "But I know how hard you worked for that place. I knew it then, too. I had no business implying otherwise in front of everyone. I'm sorry about that."

The visitor seems satisfied. Farid, for his part, still has a great deal to say about tournament selection, and you spend the next little while discussing what constitutes a good team. The conversation is considerably less strained now.

**Outcomes:**

- Farid respect +2.
- Add memory `farid_memory_other_version_opinion` for farid: "I've been thinking about our discussion at the inn," Farid remarks. "I still think they made the wrong decision. But I'm glad you gave me your honest opinion. I did ask for it, after all."

### Option C: Some things are better discussed between old friends.

**Text:**

You excuse yourself without asking Farid to explain anything further. He gives you a small, appreciative smile. "Thank you, Antonio. I'll see you later."

**Outcomes:**

- Farid friendship +1.

## Implementation notes

- Friendship ≥ 4 is a provisional trust threshold. Use the same condition for the trusted opening and availability of A and B; the fallback exposes only C. The visitor has already left the table in the fallback, so no private details are disclosed there.
- Resolve the visitor's NPC key and the Royal Pigeon Inn place key against existing definitions.
- Farid apologizes in his own words in both substantive branches. Antonio's presence is not required for Farid and his friend to settle the dispute; equivalent reconciliation may occur offscreen if Antonio leaves or misses the event.
- Neither this event nor its outcomes gate the exhibition match or change `farid_deck_building`.
- All memories are private to Farid. Do not generate campus lore or disclose private details in the low-trust branch. Any character-sheet discovery must be restricted to information Antonio actually hears.
