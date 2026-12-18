# Event: A Favor Freely Given

**Event ID:** `farid_a_favor_freely_given`
**Trigger:** Day 14+, after Antonio loses a league match, in a subsequent period. Manual trigger, once only.
**Place:** cafeteria
**NPC Emotion:** farid — thoughtful
**Invitation:** Farid has something to discuss with you about your recent league match.

## Text

Farid waves you over as you enter the cafeteria.

"I heard about your match, Antonio. Tough luck."

He asks you a few questions about how it went, listening with considerably more attention than you've come to expect from someone who is usually so eager to discuss his own matches.

"You know, I used to make a rather silly mistake whenever I found myself in a bad position. I'd devote all my resources to saving the row in which I was losing, as though my opponent would politely ignore everything else on the board."

He takes out a few cards and illustrates an alternative: threatening an undefended row could force the opponent to divert resources, while accepting the loss of a creature might allow you to make a more favorable exchange elsewhere.

"I've got a few spare cards that might be useful to you, actually. Would you like one?"

## Options

### Option A: I'd appreciate your advice. Let's look at my deck.

**Text:**

You take out your deck, and the two of you spend a little while examining your options. Farid is particularly good at finding opportunities in positions where the obvious course of action seems to be defending yourself.

He suggests a few cards that might give you greater flexibility, then offers you a choice from his collection. You ask what he wants in exchange.

"Nothing." He looks at you with mild surprise. "Is my reputation really quite that bad?"

He smiles and pushes the cards towards you.

**Outcomes:**

- Farid friendship +2.
- Farid respect +1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_freely_given` for farid: "You know, Antonio, I rather enjoyed going over your deck with you. It's a pleasant change to spend some time thinking about how to make somebody else's cards more dangerous. Although I may come to regret it next time we play."

### Option B: How about a rematch? I'd rather learn by playing against you.

**Text:**

Farid's face lights up. "Now there's a proposition I can wholeheartedly endorse."

He insists that you choose one of his spare cards before your next match.

"Take something useful. I'd hate to hear that you lost because you didn't have a particular card. And if you beat me with it..." He pauses, looking rather pleased at the prospect. "Well, that would be quite funny, actually."

**Outcomes:**

- Farid rivalry +2.
- Farid friendship +1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_friendly_rematch` for farid: Farid grins. "I hope you're putting that card I gave you to good use, Fibonacci. Preferably against somebody else, but I understand that one can't always have everything one wants."

### Option C: Thanks, Farid. I think I'll work it out on my own.

**Text:**

"Fair enough," Farid says, putting his cards away. "Sometimes it's more satisfying to discover these things for yourself."

He offers you a smile. "In any case, one lost match is hardly the end of the world. There are plenty more to look forward to."

**Outcomes:**

- Farid friendship +1.

## Implementation notes

- The trigger refers to a real earlier league defeat. Do not invent a specific board position or mistake Antonio made during that match. If precise recent-loss tracking is unavailable, the event can instead follow a recorded competitive encounter, with the opening adapted accordingly.
- The rematch is a friendly proposal for the future, not an immediate mandatory match or a scheduled activity.
- All gifts are freely given. Accepting one creates no new favor or obligation, and does not settle any outstanding favor from the day-two wager.
- This event does not advance `farid_deck_building`.
