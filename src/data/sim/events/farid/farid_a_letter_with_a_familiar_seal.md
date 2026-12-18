# Event: A Letter with a Familiar Seal

**Event ID:** `farid_a_letter_with_a_familiar_seal`
**Trigger:** Day 23+, afternoon.
**Place:** library
**NPC Emotion:** farid — thoughtful
**Invitation:** Farid is studying a letter with unusual interest.

## Text

You find Farid in the library, reading a notice from the Academy's administration.

"Ah, Antonio. It appears we're about to benefit from some illustrious company."

He hands you the notice. The Academy has arranged for a senior student from Farid's former school to spend a week here, sharing the institution's methods for deck construction, testing and competitive preparation.

"I know him rather well, actually. We used to train together."

Farid leans back in his chair.

"Excellent player. Very disciplined. Give him a hundred cards and a week, and he'll tell you precisely which forty you ought to use. Give him another week and he'll tell you why the other sixty were a waste of your time."

He looks at the notice again.

"I wonder what he'd make of my decks these days."

There is something in his expression that suggests this is more than idle curiosity.

## Options

### Option A: You should show him what you've been working on.

**Text:**

"Oh, I fully intend to."

Farid's familiar grin returns.

"The difficulty will be deciding which deck to show him. I'd like to see that particular expression he makes when something happens that wasn't supposed to happen."

He folds the notice and slips it into his pocket.

"I believe I have some work to do."

**Outcomes:**

- Farid respect +1.

### Option B: Were you two friends?

**Condition:** Farid friendship ≥ 2 or respect ≥ 3.

**Text:**

"Very good friends, for quite a long time."

Farid is silent for a moment.

"We were both hoping to represent the school in the tournament. He was selected. I wasn't."

"Was he the better player?" you ask.

"Possibly. On certain days, certainly. Though I would have appreciated being given a little more opportunity to establish the contrary."

He turns the letter over in his hands.

"We said a few things to each other afterwards. Some of them were even true. I left shortly thereafter, and we haven't spoken since."

He gives you a faint smile.

"The irritating thing is that I used to rather look forward to playing against him."

**Outcomes:**

- Farid friendship +1.
- Discover Farid's character trait: `farid_former_training_partner`.
  - Description: Farid once trained alongside the student who was selected for his former school's tournament team instead of him. Their friendship deteriorated shortly before Farid left the institution.

### Option C: Well, perhaps the visit will prove interesting.

**Text:**

"Yes," Farid replies, still looking at the notice. "I suspect it will."

He seems content to be left to his thoughts, and you leave him to his reading.

**Outcomes:**

- None.

## Implementation notes

- The consultant's visit takes place independently of this event.
- Do not require this event to be completed for subsequent consultant events to trigger.
- If Antonio misses the event, the visit can be introduced through the official announcement or subsequent gossip.
- Leave the visitor's name and the name of Farid's former school unspecified for now.
- This event does not increment `farid_deck_building`.
