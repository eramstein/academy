# Event: An Extremely Distinguished Visitor

**Event ID:** `farid_an_extremely_distinguished_visitor`
**Trigger:** Day 35+, during the consultant's visiting week. Manual trigger, once only.
**Place:** academy_courtyard
**Image:** farid_an_extremely_distinguished_visitor.jpg large
**NPC Emotion:** farid — neutral
**Invitation:** Farid is about to greet a visitor from his former school.

## Text

The Academy's distinguished visitor has arrived. You accompany Farid across the courtyard, where he assures you that he intends to maintain an entirely professional attitude towards his former training partner.

"Farid!"

The visitor greets him with a broad smile and a hearty embrace. Farid's preparations for a dignified handshake prove somewhat inadequate.

"Still terrorizing respectable Hordes players, I hope?"

Introductions are made, and the visitor seems delighted to discover that you regularly play against Farid.

"Has he told you about the deck he built with nine different ways to win?"

"An exceptionally versatile creation," Farid interjects.

"And eleven different ways to lose."

"Most of those were statistically insignificant."

Within minutes, the two are reminiscing about memorable matches, eccentric professors and a particularly successful practical joke involving their old instructor's collection of meticulously organized cards. Farid seems to have quite forgotten his determination to remain professionally indifferent.

Eventually, the visitor explains that he will be conducting a few informal sessions on deck evaluation and competitive preparation during his stay.

"You should come, Farid. I'm sure we could all benefit from hearing why my methods are fundamentally misguided."

"Well, if you insist."

Farid catches himself smiling and makes a somewhat belated effort to look serious.

## Options

### Option A: What was it like training together at your old school?

**Text:**

The visitor explains how they used to prepare for competitive matches together. He would spend hours studying possible openings and evaluating the efficiency of different cards, while Farid had an extraordinary talent for discovering interactions that nobody had thought to account for.

"He was terribly useful," the visitor admits. "Whenever I thought I'd considered every possibility, he'd turn up with something absurd that proved otherwise."

"And whenever I discovered something brilliant," Farid adds, "he would very helpfully explain why it only worked once in seventeen matches."

"Someone had to."

You listen to a few more of their stories. Whatever happened between them, you get the distinct impression that they once made a rather formidable team.

**Outcomes:**

- Farid friendship +1.
- Farid respect +1.

### Option B: You should see some of Farid's latest creations.

**Text:**

"Oh? What are you working on these days?"

"Arabian cards, mostly," Farid replies with carefully maintained nonchalance. "A few experiments with summoning and board manipulation. Nothing particularly conventional."

"Good. I'd be disappointed if it were."

The visitor asks Farid a few increasingly technical questions about his deck. Farid answers with growing enthusiasm before abruptly deciding that he would rather keep some of its details a surprise.

"You'll have to see it in action."

"I look forward to it."

There is a familiar competitive sparkle in both men's eyes.

**Outcomes:**

- Farid respect +1.

### Option C: I'll leave you two to catch up.

**Text:**

You excuse yourself, leaving the two former friends to their reunion.

As you cross the courtyard, you hear Farid vigorously disputing the visitor's account of a match they apparently played several years ago.

Some things, it seems, have not changed at all.

**Outcomes:**

- None.

## Implementation notes

- The Academy's visiting week begins on day 35 and lasts seven days, independently of Antonio's participation in this event.
- This is an optional introductory encounter, not a prerequisite for the consultant's subsequent sessions.
- Replace the visiting consultant NPC placeholder with his actual character key once his design is finalized.
- Do not require completion of `farid_a_letter_with_a_familiar_seal`.
- Farid's Arabian deck exists regardless of Antonio's involvement in previous deck-building events.
- This event does not increment `farid_deck_building`.
- Neither character addresses the circumstances of Farid's departure directly. Their underlying disagreement remains unresolved.
