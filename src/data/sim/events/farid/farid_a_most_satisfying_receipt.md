# Event: A Most Satisfying Receipt

**NPC:** farid
**Event ID:** `farid_a_most_satisfying_receipt`
**Trigger:** Day 41 or later; `farid_showcase_resolved` has occurred. Once only.
**Place:** academy-workshop
**Emotion:** happy
**Invitation:** Farid is sorting through his notes from the exhibition match.

## Text

{{visitor}}

{{exhibition}}

Farid looks down at his collection of notes with a rather contented smile. "You know, I spent quite a long time imagining how satisfying it would be to send them news of something I'd achieved here. It hadn't really occurred to me that I'd be looking forward to hearing what he made of it."

He starts gathering the relevant sheets. "Anyway, I think I'll send him the details of a few cards. It'll be interesting to see what he does with them. And if he happens to improve one of my designs, all the more reason to come back and show me."

{{credit}}

{{honorarium}}

## Conditional passages

visitor

When: day 41

You find Farid and his former training partner in the workshop. The visitor is about to leave the Academy and is asking Farid to send him the details of some of his more unusual card designs. They exchange a few parting remarks, shake hands warmly, and agree to keep in touch.

"Do try to write legibly," the visitor says as he picks up his bag.

"I'll endeavor not to make things unnecessarily difficult for you," Farid promises. His friend gives him a skeptical smile and takes his leave.

Otherwise:

Farid is in the workshop, leafing through a sheaf of notes. He looks up as you approach. "Ah, Antonio. I've got a little correspondence to attend to. Our distinguished visitor asked me to send him the details of a few of my cards before he left. Apparently he'd quite like us to keep exchanging ideas."

He indicates a slip of paper with his friend's postal address written on it. "He did make a rather pointed remark about my handwriting, but I think we can overlook that."

exhibition

When: farid_showcase_won has occurred

"He'd particularly like to know how I put together the combination that beat him. I must say, I've derived an almost unreasonable amount of pleasure from being asked that question."

When: farid_showcase_impressed has occurred

"He wants to have a go at reproducing one of the combinations from our match. Rather gratifying, considering that he beat me. I still intend to win the next one, naturally."

When: farid_showcase_failed has occurred

"After the performance I gave, I rather expected him to recommend a completely different deck. Instead, he's asked me to let him know how it develops. I think he's genuinely curious to see whether I can make the thing work. So am I, for that matter."

credit

When: farid_helped_elegant_theory has occurred

Farid turns to you. "I've made sure he knows you helped me with the Arabian deck. I'll include the work we did together in what I send him. It would be a bit much to claim all the credit for myself, even by my standards."

When: farid_helped_summoning_tests has occurred

"Incidentally, I've told him about some of the work we did on those random summons. Particularly the business of finding something useful to do with the ones we hadn't wanted in the first place. I've found that quite valuable."

When: farid_helped_enrage_timing has occurred

"I also mentioned that little experiment of ours with the Funeral Committee. The part about the timing of the attacks, particularly. It seems quite a long time ago now, doesn't it?"

When: farid_deck_building is at least 1

"And thank you for the help you've given me with my experiments, Antonio. I've made a point of mentioning it to him, too."

Otherwise:

He puts the selected notes aside, evidently quite pleased to have another reason to continue his experiments.

honorarium

When: farid_deck_building is at least 6

"Oh, and before I forget." Farid produces a purse, a small selection of cards and a pearl. "The Academy paid me an honorarium for the demonstration. Three hundred gold for you, and I'd like you to have one of these cards. The pearl is from my own collection. You've spent a considerable amount of time helping me with all this, and I think you ought to have something to show for it."

He pushes the gifts towards you, smiling. "Preferably something more substantial than the pleasure of my company."

When: farid_deck_building is at least 3

"Oh, and the Academy paid me an honorarium for the demonstration. It seems only fair that you should have a share."

Farid offers you a purse containing three hundred gold, along with a small selection of his spare cards. "For your contributions to my experiments, Antonio. Thank you."

Otherwise:

Farid settles back into his chair, evidently in no hurry to get on with his correspondence just yet.

## Effects

When: farid_deck_building is at least 3

- Gain 300 gold.
- Card gift: choose one of three cards drawn from the `farid,base` pools.

When: farid_deck_building is at least 6

- Gain 1 `farid_pearls`.

## Options

### Option A1: So, what's next for the Ministry?

**Only if:** `farid_deck_building` is at least 3.

**Text:**

Farid tells you about a few ideas he's been looking into. Some concern the Arabian deck, while others are liable to turn into entirely different projects. It seems unlikely that his collection of unfinished experiments will diminish significantly in the near future.

"I have to admit, I'm rather enjoying myself here," he says. "There's always somebody doing something interesting. And nobody seems particularly horrified when I turn up with an idea I haven't quite worked out yet."

The two of you spend a little longer discussing the possibilities. Farid seems in exceptionally good spirits.

**Outcomes:**

- Farid friendship +2.
- Farid respect +1.
- Add memory `farid_memory_most_satisfying_receipt` for farid: "We've got quite a lot to look forward to here, you know," Farid remarks. "I find I'm no longer quite as interested in what the people at my old school are working on as I am in what we're going to come up with next. Though I'll still be reading the letters, naturally."

### Option A2: So, what's next for the Ministry?

**Only if:** `farid_deck_building` is less than 3.

**Text:**

Farid tells you about a few ideas he's been looking into. Some concern the Arabian deck, while others are liable to turn into entirely different projects. It seems unlikely that his collection of unfinished experiments will diminish significantly in the near future.

"I have to admit, I'm rather enjoying myself here," he says. "There's always somebody doing something interesting. And nobody seems particularly horrified when I turn up with an idea I haven't quite worked out yet."

He shows you a few of his spare cards and offers you one, in case it gives you some ideas for experiments of your own.

**Outcomes:**

- Farid friendship +2.
- Farid respect +1.
- Card gift: choose one of three cards drawn from the `farid,base` pools.
- Add memory `farid_memory_most_satisfying_receipt` for farid: "We've got quite a lot to look forward to here, you know," Farid remarks. "I find I'm no longer quite as interested in what the people at my old school are working on as I am in what we're going to come up with next. Though I'll still be reading the letters, naturally."

### Option B: Well, perhaps you should start preparing for your next match against me.

**Text:**

Farid looks up from his notes, delighted. "Oh, I haven't forgotten you, Fibonacci. I was merely giving you the opportunity to become complacent."

He suggests that the next time you play, you should both bring something the other hasn't seen before. From the look on his face, you suspect he may already have something in mind.

"It's a pleasure to have a worthy opponent who's conveniently located within walking distance."

**Outcomes:**

- Farid rivalry +2.
- Farid friendship +1.
- Add memory `farid_memory_next_challenge` for farid: "You haven't forgotten our little challenge, I trust?" Farid grins. "I'm very much in favor of a long and prosperous rivalry. Particularly one that provides a good excuse for making more cards."

## Implementation notes

- The exhibition result is read from the persisted tags `farid_showcase_won`, `farid_showcase_impressed` or `farid_showcase_failed`. The event waits for `farid_showcase_resolved`, which those exhibition events stamp. No result is rerolled here.
- The visiting consultant still has no NPC key. Day 41 uses the departing-visitor passage; day 42 or later uses the correspondence passage. This event does not move the visitor.
- Day has no upper bound in the trigger schema, so the invitation stays available after day 45 until it is played once.
- Specific credit uses the branch tags recorded by the contributing choices: `farid_helped_elegant_theory`, `farid_helped_summoning_tests` and `farid_helped_enrage_timing`. Generic thanks use `farid_deck_building` only when none of those tags match first.
- The high-progress gifts are root effects conditional on deck progress, independent of result and player choice: 300 gold + one card gift for progress 3+, plus one `farid_pearls` for progress 6+. Apply each eligible gift once; do not make A1 award a second card.
- A1 and A2 share a player-facing title but are mutually exclusive. Below progress 3, only A2 awards a card, and neither gold nor pearl is awarded.
- The competitive option suggests a future friendly challenge; it does not start a match or create a mandatory scheduled activity.
- No deck-progress increment, NPC level-up or new public lore is added here. The match's public result lore already exists from exhibition resolution.
