# Event: The Unlikely Bodyguard

**Event ID:** `ousmane_unlikely_bodyguard`  
**Trigger:** Day ≥ 8, Ousmane friendship ≥ 1, afternoon.  
**Invitation:** Ousmane is accompanying a nervous first-year student through town, looking unusually solemn.
**NPC:** ousmane
**Emotion:** Proud
**Place:** town-square

## Text

You spot Ousmane walking through the town square alongside a young student who looks as though he is being escorted to his own execution. Ousmane has one hand on the fellow's shoulder and is delivering what appears to be a military briefing.

"Remember. Shoulders back, eyes forward. Speak clearly, and never apologize unless you've actually done something wrong."

The young man nods miserably.

"And above all, don't let him smell fear."

You approach them. "Who are we fighting?"

"Nobody!" Ousmane beams. "Our young friend here is about to negotiate the return of a defective artificery tool. The merchant refuses to refund him."

The student looks at you with desperate eyes. "It cost me forty gold."

"A scandal," Ousmane declares. "Now, have you eaten? One should never enter negotiations on an empty stomach."

Apparently, Ousmane has adopted another younger brother. At this rate, he may soon have enough for a regiment.

"So!" He claps his hands. "Antonio, perfect timing. Perhaps you'd like to contribute to the young man's education?"

## Effects

- Add chat topic `ousmane_memory_smell_fear` (memory; known by ousmane): "Don't let him smell fear," Ousmane says, perfectly serious. "That is what I told the boy, before a negotiation over forty gold and a defective tool." You ask who the enemy was. "A merchant. There is always an army, Antonio. Sometimes it sells tongs." He grins. "Shoulders back. Eyes forward. And never apologize unless you have actually done something wrong."
- Add chat topic `academy_lore_smell_fear` (lore; exclude ousmane; use once): "Tempeli was drilling a first-year in the town square," your companion says. "Shoulders back. Eyes forward. Do not let him smell fear." A pause. "The opponent was a merchant who would not refund a tool. The boy looked as if he were being marched to his own execution. Tempeli asked whether he had eaten."

## Options

### Option A: Let the boy fight his own battle

**Text:**

You suggest that the student should handle the negotiation himself. Ousmane looks delighted.

"Excellent! That's precisely what I've been telling him. Confidence is a muscle, and the only way to strengthen it is to exercise it."

The student takes a deep breath, squares his shoulders, and marches into the shop.

A few minutes later, he emerges, clutching a small pouch of coins with an expression of utter astonishment.

"He gave me my money back!"

"Of course he did!" Ousmane bellows, slapping him on the back. "You see? A little courage, a little determination, and the world opens its doors!"

The young man looks rather pleased with himself. You suspect this may be the first time he's ever successfully complained about anything.

Ousmane watches him disappear down the street, smiling.

"Good lad. He'll be fine."

**Outcomes:**

- Ousmane friendship +1.
- Ousmane respect +1.
- Add known trait for Ousmane: _Ousmane takes younger students under his wing, helping them build confidence and stand up for themselves._
- Add chat topic `ousmane_memory_confidence_muscle` (memory; known by ousmane): "Confidence is a muscle," Ousmane says. "The boy exercised it. He walked in, and he walked out holding forty gold as if the coins might escape." Real pleasure crosses his face. "Good lad. He'll be fine. I suspect it was the first time he has successfully complained about anything. A historic campaign."

### Option B: Show him how it's done

**Text:**

You volunteer to negotiate on the student's behalf.

Ousmane raises an eyebrow. "Ah! My young apprentice wishes to demonstrate his talents. By all means."

**Charisma check — Medium**

**On success:**

You enter the shop and emerge shortly afterward with the refund, plus a small discount voucher for future purchases.

Ousmane examines your spoils approvingly.

"Very good! Firm, courteous, and effective. I may yet make a diplomat out of you."

The student thanks you profusely.

"Though," Ousmane adds, "our young friend was supposed to learn how to handle these matters himself. You have saved him forty gold, but perhaps deprived him of a valuable lesson."

A fair point. Still, the discount voucher is rather nice.

**Outcomes (success):**

- Ousmane respect +1.
- Gain 20 gold (a small reward offered by the grateful student, which Antonio can politely accept).
- Add known trait for Ousmane: _Ousmane enjoys mentoring younger students and believes confidence is learned through experience._
- Add chat topic `ousmane_memory_make_a_diplomat` (memory; known by ousmane): "I may yet make a diplomat of you," Ousmane says. "Firm, courteous, and effective. The merchant surrendered the gold and a discount." His smile turns wry. "You also did the boy's work for him. Forty gold saved, and a lesson postponed." He taps your shoulder. "Next time, perhaps, we let the student speak. You may keep the voucher."

**On failure:**

You return from the shop considerably less triumphant than anticipated.

"The merchant says the damage was caused by improper handling."

The student looks crushed.

Ousmane considers this for a moment, then bursts into laughter.

"Well! We have established that there are two students in need of instruction."

He enters the shop himself. The next several minutes involve animated discussion, much laughter, and what sounds suspiciously like an invitation to dinner.

He emerges with the refund.

"Never underestimate the power of a friendly conversation," he says, handing the money to the student. "Or the importance of knowing when to stop arguing and start listening."

**Outcomes (failure):**

- Ousmane friendship +1.
- Add memory `ousmane_memory_negotiation_lessons`, known by ousmane: Ousmane grins when you mention merchants. "Ah, Antonio! Shall we attempt another negotiation? I promise to remain nearby this time. For the merchant's protection, naturally."

### Option C: Tease Ousmane about his growing family

**Text:**

"How many younger brothers have you adopted now, Ousmane? Should the Academy prepare a separate dormitory?"

He laughs heartily.

"An excellent idea! Though I fear I would spend all my time breaking up arguments and reminding them to wash."

The student manages a nervous smile.

"You really do take this seriously, don't you?" you ask.

Ousmane's expression softens a little.

"Of course. When I first arrived at the Academy, everything was strange to me. New customs, new people, new expectations. I was fortunate enough to find a few good souls willing to help."

He shrugs, his usual grin returning.

"And besides, what is the point of being the older and wiser man if one cannot occasionally enjoy the privilege of giving unsolicited advice?"

"You forgot modest."

"Naturally. My greatest virtue."

The student laughs, genuinely this time. Ousmane seems pleased.

"Now then, off you go. And remember: if the merchant refuses, ask to speak to his supervisor!"

The young man departs with considerably more confidence than he arrived with.

**Outcomes:**

- Ousmane friendship +2.
- Add known trait for Ousmane: _Behind his jovial manner, Ousmane is genuinely protective of younger students and enjoys helping them find their footing._
- Add memory `ousmane_memory_adopted_brothers`, known by ousmane: Ousmane gives you an expansive smile. "Ah, my favorite younger brother! Don't worry, Antonio. I haven't forgotten you among my many responsibilities. Though I must say, you're proving considerably more expensive to educate than the others."

## Follow-up Node: An Offer Between Brothers

**Entry:** After any of the three options.

As the student disappears around the corner, Ousmane turns back to you.

"You know, Antonio, I spend so much time giving advice that I sometimes forget to offer something genuinely useful."

He strokes his moustache thoughtfully.

"You're making good progress with your artificery. But there's much more to learn, particularly when it comes to artifacts. My grandfather always said that a craftsman who works alone learns from one pair of hands, while two craftsmen learn from four."

You consider the arithmetic. It seems sound enough.

"I usually work at the Academy workshop on Wednesday evenings," Ousmane continues. "Why don't you join me? We can study together, exchange techniques, perhaps build something interesting."

He gives you a mischievous grin.

"And if you're very fortunate, I might even teach you how to speak to a woman without looking as though you're negotiating a surrender."

**On enter:**

- Add chat topic `ousmane_memory_negotiating_surrender` (memory; known by ousmane): "Negotiating a surrender," Ousmane says, grinning. "That is the face you wear, according to me, when you speak to a woman. I offered to correct it on Wednesday evenings, along with the artificery." You ask whether the promise not to lecture still holds. "Unless you ask." He looks proud. "A generous loophole. I am very fond of it."

## Options

### Option A: Accept the invitation

**Text:**

"That sounds like a good idea. I'd be glad to join you."

Ousmane beams.

"Excellent! Wednesday evenings, then. Bring your tools, your curiosity, and preferably your sense of humor. Artificery is a serious discipline, but there's no reason we should suffer unnecessarily."

He gives your shoulder a friendly squeeze.

"And don't worry. I promise not to lecture you about women."

A pause.

"Unless you ask."

You suspect the promise contains a rather generous loophole.

**Outcomes:**

- Ousmane friendship +1.
- Schedule recurring **Study** activity with Ousmane at `academy_workshop`, every Wednesday evening.
- Add story tag `ousmane_study_partner`.
- Add memory `ousmane_memory_study_partner`, known by ousmane: Ousmane greets you with a grin. "Ah, my fellow craftsman! Remember, Wednesday evenings are sacred. The tools are prepared, the workshop awaits, and I have several brilliant ideas that Frank insists are dangerous. Clearly, we must investigate."

### Option B: Perhaps another time

**Text:**

You thank him for the offer, but explain that your evenings are rather busy at present.

Ousmane waves away your apology.

"Of course, of course! A young man has many demands upon his time. Studies, friends, the occasional romantic catastrophe..."

He gives you a knowing look.

"The offer stands, Antonio. Come and find me when you have an evening to spare. I should be delighted to work with you."

**Outcomes:**

- Ousmane friendship +1.
- No recurring activity scheduled.
- Add story tag `ousmane_study_offer_pending`, allowing a later event or conversation to accept the invitation.
- Add chat topic `ousmane_memory_romantic_catastrophe` (memory; known by ousmane): "The offer stands," Ousmane says. "Wednesday evenings. Tools, curiosity, and a sense of humor, if you can spare one." You mention that your evenings are full. "Studies. Friends. The occasional romantic catastrophe." He does not look discouraged. "Come when you have an hour. I should be delighted to work beside you."
