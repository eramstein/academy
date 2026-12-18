# Event: Fifty Matches, Apparently

**Event ID:** `farid_fifty_matches_apparently`
**Trigger:** Day 16+
**Place:** library
**Invitation:** Farid is explaining the merits of his latest deck to Emma.
**Iamge** farid_fifty_matches_apparently.jpg, large

## Text

"...and then, entirely by chance, I summon precisely the creature I need. My unfortunate opponent has just spent the preceding turn preparing for something completely different. You should have seen his face!"

Farid is recounting a particularly memorable victory with _The Uninvited Guests_, his new summoning deck. Emma listens with genuine interest.

"And how often does that happen?"

"Well, it happened on that particular occasion."

"Yes, Farid. I gathered that."

He laughs and shows her the cards in question. Emma suggests trying a series of different summoning outcomes and making a note of how many produce a reasonable position.

"Fifty ought to give us some idea."

"Fifty matches?"

"Fifty summons. I do have other things to do."

Farid is quite willing to test the deck, although he would rather discover what can be done with an awkward summon than simply count it as a failure. Emma concedes that this is a perfectly reasonable observation. They look at you, apparently hoping for a third opinion.

## Effects

- Move Emma to `library`.

## Options

### Option A: Let's try several different summons and see what we can do with each.

**Text:**

You arrange a few representative board positions and test the possible summons against them. Emma makes a note of which outcomes leave Farid in a promising position, while you and Farid consider alternative uses for the less fortunate results.

At one point, Emma is about to mark a particularly feeble creature as a failure when Farid points out that it could occupy a vacant row and give him time to deal with a more dangerous unit elsewhere.

"Ah, yes," Emma says, reconsidering the position. "That might actually work. Provided you've got something worthwhile to do with the extra turn."

Together, you identify a handful of cards that could help in several of these situations. Farid is delighted to discover that some of his apparently disappointing summons are worth considerably more than he had thought.

Emma looks over her notes. "Well. Your deck is still quite ridiculous, but I must admit it's rather more interesting than I expected."

Farid beams. "I'll take that as a compliment."

"It was intended as one."

**Outcomes:**

- Farid respect +1.
- Emma respect +1.
- Increment story tag `farid_deck_building` by 1.
- Add story tag `farid_helped_summoning_tests`.
- Gain 10 red knowledge points.
- Add memory `farid_memory_summoning_experiment` for farid: "Do you remember that little experiment with Emma?" Farid asks. "I'm particularly fond of the moment when one of my thoroughly unremarkable creatures earned a revision in her notes."
- Add memory `emma_memory_farid_summoning_tests` for emma: Emma smiles. "I rather enjoyed testing Farid's summoning deck with you. He has an admirable ability to look at an unfortunate position and see an opportunity. The challenge, of course, is persuading him to prepare for the unfortunate positions in the first place."

### Option B: Why don't we test it in a real match?

**Text:**

"An excellent suggestion!" Farid declares, gathering up his cards.

Emma closes her notebook. "Very well. I'll watch. But I insist on hearing about the ideas that don't work as well as the ones that do."

The three of you settle at a practice table, and Farid shuffles his deck with considerable enthusiasm.

**Outcomes:**

- Start a normal Hordes practice match against Farid using opponent deck `the_uninvited_guests` (_The Uninvited Guests_).
- On completion of the match, regardless of the result, continue to node `post_match`.

### Option C: I'll leave you two to it.

**Text:**

Emma nods and resumes examining the cards.

"Now, Farid, suppose you summon something completely useless."

"Surely you mean something whose usefulness we have yet to discover?"

You leave them to their discussion. They should be quite capable of keeping each other occupied for the rest of the afternoon.

**Outcomes:**

- None.

## Nodes

### Node: post_match

**Text:**

After the match, Emma asks Farid to reconstruct a position in which a random summon might make a considerable difference. The three of you consider what he could do if the creature that appeared were nothing like the one he wanted.

You suggest that even a weak creature could be useful in an undefended row, buying time for Farid to prepare an attack somewhere else. Farid considers the idea, then begins moving cards around the table.

"Yes! And instead of wasting resources trying to rescue it, I could concentrate everything on the attack on this side."

Emma studies the resulting position and adds a few lines to her notes. "That's actually quite a good answer to my original question. It's not merely a matter of what you summon, but how many useful decisions you're still able to make afterwards."

The discussion continues for a little while. By the time you part company, you have a much better understanding of how to exploit the unpredictable nature of red magic.

**On enter:**

- Farid rivalry +1.
- Farid respect +1.
- Add story tag `farid_practice_match`.
- Increment story tag `farid_deck_building` by 1.
- Add story tag `farid_helped_summoning_tests`.
- Gain 10 red knowledge points.
- Add memory `farid_memory_summoning_match` for farid: "I liked going over the possibilities after our summoning match," Farid tells you. "A creature doesn't necessarily have to be impressive to be useful. Of course, all else being equal, I'd still prefer it to be impressive."

End event.

## Implementation notes

- The opening establishes an offscreen victory by Farid with his new deck, whether or not Antonio helped develop it.
- Option A is a narrative exercise in evaluating hypothetical outcomes, not fifty actual game sessions.
- Option B rewards Antonio only after completing the real match and subsequent discussion. The post-match text does not assume who won, or that a particular random summon occurred.
- Both constructive options grant 10 red knowledge points and one deck-progress increment, once only. No additional event-specific card or gold reward.
- The tests improve Farid's ability to exploit unpredictable circumstances without removing the randomness from his deck.
