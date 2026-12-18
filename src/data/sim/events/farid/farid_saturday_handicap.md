# Event: The Saturday Handicap

**Event ID:** `farid_saturday_handicap`
**Trigger:** Day 7+ evening
**Invitation:** Farid is doing some exercises on the Academy grounds.
**Invitation:** academy courtyard

## Text

You encounter Farid on the Academy grounds, just as he finishes a short run. He looks rather pleased with himself, although he takes a moment to catch his breath before greeting you.

{{introduction}}

He has, naturally, devised a system of points for running around the Academy grounds. One point for each lap, an additional point for reaching the gate before one's opponent, and a handicap to be determined according to the players' respective abilities.

"Although I've just realized that the person with the longer stride has a rather considerable advantage. I'll have to give that some thought."

Farid takes a drink of water and looks at you with a smile. "Actually, would you care to join me on Saturday mornings? We could make a regular thing of it. I find this considerably more entertaining when there's somebody else about."

## Conditional passages

### introduction

**When:** `farid_ball_game` has occurred.

"That little ball game with Molly was something of a revelation. It's difficult to implement a sound strategic plan when you can no longer breathe. I intend to correct that particular deficiency."

**Otherwise:**

"I've been spending rather too much time sitting in front of Hordes boards. It's getting to the point where walking up the library stairs constitutes a significant athletic achievement."

## Options

### Option A: All right. Saturday mornings it is!

**Text:**

"Splendid!" Farid says, offering you his hand. "There'll be no need to drag ourselves out of bed quite as early as Molly does, thank goodness."

He suggests meeting on the Academy grounds and leaving themselves enough time for a decent breakfast afterwards. The finer points of his scoring system can, apparently, wait until Saturday.

**Outcomes:**

- Farid friendship +2.
- Offer to schedule weekly training with Farid on Saturday morning at the Academy grounds. Schedule the activity if accepted and the slot is available.
- Add memory `farid_memory_saturday_agreement` for farid: "I'm rather glad you agreed to train with me, Antonio," Farid says. "It's nice having something to look forward to that doesn't involve sitting across a Hordes board. Although I make no promises about not discussing Hordes while we run."

### Option B: I can't commit to every Saturday, but I'll join you today.

**Text:**

Farid is quite happy to have your company. You set off together and spend a little while running around the Academy grounds, experimenting with his rather elaborate scoring system. It becomes increasingly difficult to keep track of the points while also keeping track of the conversation.

By the last lap, Farid has abandoned the arithmetic altogether. You slow down and walk back together, discussing a few of the more amusing things that have happened in class.

"Much more enjoyable than doing that on my own," he remarks. He offers you one of his spare Hordes cards in thanks for the company.

**Outcomes:**

- Farid friendship +1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_training_once` for farid: "Remember when we went running together?" Farid asks. "We had an excellent little scoring system, right up until we got distracted by the conversation. I suspect that was the better part of the exercise anyway."

### Option C: Thanks, but I've got other plans.

**Text:**

"Fair enough. I'll have to find another means of providing myself with opposition."

Farid gives you a friendly wave and sets off in the direction of the Academy gate.

**Outcomes:**

- None.

## Implementation notes

- The ball-game event is not a prerequisite.
- The recurring Saturday morning activity offer is available only through this event. Use the normal scheduling flow and do not overwrite existing scheduled activities if the slot is occupied. If the slot is unavailable, the one-off training and decline options remain available.
- The one-off training is resolved through the event narrative. No separate skill check or additional vitality increase is awarded.
- Recurring training activities award their usual gameplay rewards. This event does not advance `farid_deck_building`.
