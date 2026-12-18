Event: Last Rites, Please
Event ID: farid_last_rites_please
Trigger: Day 6 min
Invitation: Farid is looking for an opponent to try out his new red deck.
Text
Farid is waiting at one of the practice tables, shuffling his cards. He gestures towards the empty seat opposite him.

{{introduction}}

"There is a particular combination I'd very much like to try. I'd explain how it works, but then you'd spend the entire match preventing me from doing it."

He considers this for a moment, then smiles. "Actually, I rather hope you do."
Conditional passages
introduction
When: farid_funeral_committee has occurred.

"Fibonacci! The Funeral Committee is ready to begin its deliberations. Would you care to attend?"

Otherwise:

"I've been experimenting with enrage. The idea is to lose a considerable number of creatures and make a few surviving ones very, very angry." He taps his deck. "I call it the Funeral Committee."
Options
Option A: Let the proceedings commence.
Text:

You take your seat and get out your deck. Farid wishes you a good match with genuine enthusiasm.

Outcomes:

- Start a normal Hordes practice match against Farid using his enrage deck, The Funeral Committee.
- On completion of the match, regardless of the result, continue to node post_match.
  Option B: Maybe another time.
  Text:

"A pity. I've got a rather splendid collection of doomed creatures waiting to make their acquaintance with yours."

Farid gathers his deck and looks around for another opponent.

Outcomes:

- None. End event.
  Nodes
  Node: post_match
  On enter:
- Farid rivalry +1.
- Add story tag `farid_practice_match`.
  Text:

{{matchReaction}}

Farid leaves his cards on the table and picks through a few of them. "I've been thinking about the timing of the whole thing. I wonder if I could have arranged the attacks differently. Have you got a minute?"

Conditional passages:
matchReaction
When: Antonio won this event's match.

Farid looks at the board and exhales through his nose. "Well played, Fibonacci. I had a magnificent turn planned at one point. You were rather inconsiderate about it."

He grins as he shakes your hand.

When: Antonio lost this event's match.

Farid sits back, looking extremely pleased with himself. "Now, wasn't that a most enjoyable match?" He glances at you. "From my seat, certainly."

He shakes your hand and begins gathering the cards.

Otherwise: (Other completed result, if supported.)

Farid surveys the board thoughtfully. "An intriguing little experiment. Not quite what I had planned, but all the more interesting for it."
Options
Option A: Let's go over the match.
Text:

The two of you reconstruct a few positions from the match. You work out that the important part isn't merely how many of Farid's creatures die, but how many of the survivors still have an attack available when the enrage bonuses kick in. Losing three creatures is of remarkably little use if the rather angry fellow they leave behind has already attacked.

Farid takes out two of his cheap units and rearranges them on the table. "So if I make these two attack first, I might get another death out of the exchange before this one does anything. Oh, that's lovely."

You spend a little longer discussing the possibilities, and come away with a much better understanding of red essence interactions yourself.

Outcomes:

- Farid respect +1.
- Increment story tag farid_deck_building by 1.
- Add story tag farid_helped_enrage_timing.
- Gain 10 red knowledge points.
- Add memory farid_memory_last_rites for farid: "You know what I appreciated about our little Funeral Committee experiment?" Farid asks. "We ended up spending nearly as much time going over the match as we did playing it. There are opponents who simply pack up their cards and leave. Rather a waste of an interesting match, if you ask me."
  Option B: Let's leave the dead in peace for today.
  Text:

Farid laughs. "Very well. They've served their purpose."

He puts his cards away, promises you a rematch and asks what you make of the name of the deck. Apparently, this is a matter of almost equal importance to its performance.

Outcomes:

- Farid friendship +1.
