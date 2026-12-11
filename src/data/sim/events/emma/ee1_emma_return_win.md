# Event: The Road Home

**NPC:** emma  
**Event ID:** `emma_return_win`  
**Invitation:** The carriage is leaving Falkenheim, and Emma is not done talking about it.
**Trigger:** Follow-up only (queued by `emma_falkenheim_tournament` victory endings).  
**Image:** `emma_return_win.jpg` large  
**Emotion:** angry

## Text

"Can you believe them? All airs and graces until someone gives them a proper thrashing, and then their true colors come out! Miserable scoundrels! Blackguards! Unspeakable little weasels!"

Well. You've never seen Emma quite like this. Your impeccably mannered, perpetually composed Emma, apparently equipped with an entire vocabulary of insults you've never heard her use before. You make a mental note never to get on her bad side.

{{flushedCheeks}}

"Don't worry, Emma. We'll figure something out," you assure her, cradling a trophy so enormous that the sight of you carrying it is becoming faintly ridiculous.

"Of course we'll figure something out. But without any money, we'll need to be a little inventive. Perhaps—"

Emma stops. Her gaze settles on a farmer's cart, piled high with vegetables, trundling toward the city gates in the direction of the Academy.

"Ah, yes," she mutters. "The triumphant return of the conquering heroes."

She motions for you to stay put and strides toward the driver.

Half a minute later, she beckons you over. The farmer has apparently agreed to take her along for free. Judging by the look of wonder on his face, this has required remarkably little persuasion.

The wonder fades into resignation when he sees you approaching, trophy and all.

"Right, you two. I'll take you to that school of whatever-it-is, but I've got two conditions. First, no funny business in my cart! I know what you young lovebirds are like."

Emma draws herself up, visibly outraged. Unfortunately for her, you recover first.

"Not to worry, sir. My wife is perfectly capable of controlling her passions. Most of the time."

Emma turns very slowly toward you.

You'll pay for that later. Absolutely worth it.

"And second," the farmer continues, pointing his thumb at a mountainous stack of crates, "you help me load up."

## Conditional passages

### flushedCheeks

**When:** `emma_smitten`

Although, you have to admit, the flushed cheeks rather suit her.

**Otherwise:**

A fascinating discovery. Apparently, Emma Delamain is capable of losing her composure after all.

## Effects

- Add chat topic `emma_memory_cart_wife` (memory; known by emma): "My wife," Emma repeats, and the words are still an accusation. "You told a farmer I was perfectly capable of controlling my passions. Most of the time." You maintain that it got you both onto the cart. "It got you a debt. I am still calculating the interest."

## Options

### Option A: Offer to handle the crates

**Next:** the_champions_return

**Text:**

"I'll handle the crates. Emma, could you look into how we collect our prize money?"

Emma's expression darkens at the first sentence.

"You don't think I'm capable of lifting a few boxes?"

"Of course you are. But I suspect the tournament regulations are considerably more complicated than a pile of vegetables, and I'd rather leave the difficult part to you."

She considers this, then gives an approving nod.

"A sensible division of labor, Fibonacci. You may yet have a future in management."

She retrieves the tournament documents while you set about discovering precisely how many vegetables one farmer can own.

**Outcomes:**

- Emma respect +1.
- Add chat topic `emma_memory_vegetable_management` (memory; known by emma): "A future in management," Emma says. "You took the vegetables and left me the tournament regulations. A sensible division of labor, I believe I called it." You ask whether the crates were as simple as they looked. "There were more of them than the regulations. I have decided not to hold that against you."

### Option B: Enlist your darling wife

**Next:** the_champions_return

**Text:**

"Of course! Come along, darling. A little honest work will do us both good."

"Keep calling me that, Fibonacci, and I'll give you some honest work to remember."

Nevertheless, she rolls up her sleeves and joins you. Between the two of you, the crates disappear into the cart at a respectable pace, accompanied by increasingly inventive threats concerning your immediate future.

The farmer watches the exchange with a knowing smile.

"Young love," he remarks.

Emma nearly drops a cabbage.

**Outcomes:**

- Emma friendship +1.
- Add chat topic `emma_memory_young_love_cabbage` (memory; known by emma): "Young love," Emma says, in the farmer's voice, and has to stop. "He said it while we were loading cabbages, and I nearly dropped one on your foot." You remind her of the threats. "Those were sincere. The cabbage was an accident. I am still deciding which of the two I prefer to remember."

### Option C: Appeal to the farmer's sense of history

**Next:** the_champions_return

**Text:**

"Certainly, sir. But first, might I introduce you to the heroes of Falkenheim?"

You gesture grandly toward the trophy.

The farmer examines it, scratches his beard, and asks whether it's made of real gold.

"Not entirely," Emma admits.

"Shame. Could've paid for a proper carriage, then."

Emma closes her eyes. You decide this is an excellent moment to start lifting crates.

A little later, as you wrestle with a particularly stubborn sack of potatoes, Emma murmurs, "The heroes of Falkenheim. Defeated by root vegetables."

"History will remember our sacrifice."

"History will be very selective."

**Outcomes:**

- Emma friendship +1.
- Add chat topic `emma_memory_root_vegetables` (memory; known by emma): "The heroes of Falkenheim," Emma says. "Defeated by root vegetables." You suggest history will remember the sacrifice. "History will be very selective. It generally is, when potatoes are involved."

---

## Node: the_champions_return

**Title:** The Champions' Triumphant Return  
**Image:** `emma_falkenheim_cart.jpg` large  
**Emotion:** amused

"Ah."

You and Emma stare into the back of the cart.

It is packed to the brim with vegetables. There is barely room for two people, let alone two people and a trophy the size of a small child. Emma, who has been gazing at the latter with undisguised affection ever since the award ceremony, suddenly seems rather less enamored of it.

"Would you prefer to sit on the carrots or the potatoes, darling?"

"Oh, give it a rest. He can't hear you anymore."

"I know, my love."

Emma rolls her eyes and climbs aboard.

To your surprise, she reveals a remarkable talent for logistics. Within moments, a few crates have been shifted, several sacks rearranged, and a small, reasonably comfortable nest has emerged between a wall of cabbages and a heap of apples.

She settles into it, draws her knees up, and pats the floor beside her.

The smile on her face suggests that revenge is imminent.

"Don't be shy, sweetheart."

Oh, no.

Forty centimeters. At most.

You swallow and sit down as far from her as physically possible, which turns out to mean pressed firmly against her side, with the enormous trophy balanced across your knees.

"Not going to faint on me, are you, Fibonacci?"

You brace yourself for several hours of merciless teasing.

But, unexpectedly, Emma merely gives you a peaceful little smile. The cart lurches forward, and she turns to watch the countryside roll past.

No sarcastic remarks. No clever observations at your expense.

Well.

Here you are, then.

Lovely weather, isn't it?

And, er...

Oh, for heaven's sake, _say something._

You risk a glance at Emma. She's watching the distant hills, looking almost dreamy. Several minutes pass. She doesn't appear troubled by the silence in the slightest.

Then she turns toward you.

Quick. Think of something.

But she only smiles, very slightly, before looking away again.

Eventually, she takes a book from her bag and begins reading. Every now and then, she comes across a passage she particularly enjoys and reads it aloud to you, supplying a scholarly commentary that is considerably longer than the passage itself.

Naturally, this also presents opportunities to remind you that a little more reading would do you a world of good.

The hours slip by. The afternoon light softens. The sun sinks toward the horizon.

After the madness of the past week, exhaustion begins to catch up with you.

You really ought to stay awake. It would be terribly embarrassing to—

When you open your eyes again, it is dark.

Someone has tucked a blanket around you.

That's... rather nice, actually.

Wait.

Something isn't quite right.

Your head.

Oh.

{{shoulderRealization}}

Very slowly, you lift it. Straighten your back. Fix your eyes on the darkness ahead.

Whatever you do, don't look at her.

The cart rattles to a stop.

"Sleep well?"

Emma is pressing her lips together, plainly struggling not to laugh.

Mercifully, she says nothing more.

"Come on. We're here."

**Passages:**

### shoulderRealization

**When:** `emma_smitten`

Oh, no.

With a peculiar mixture of overwhelming happiness and mortal terror, you realize you've been sleeping with your head resting on Emma's shoulder.

**Otherwise:**

You've been sleeping with your head resting on Emma's shoulder.

For how long? Did you snore? Worse, did you _drool_? You can already imagine how much entertainment Emma will extract from this once she decides to mention it.

### Option A: Continue to the Academy

**Next:** a_practical_arrangement

**Text:**

You climb down from the cart, grateful for the darkness concealing your expression. Emma follows, stretches her stiff legs, and thanks the farmer with considerably more warmth than she showed the Falkenheim organizers.

Then she looks at you, at the trophy, and at the Academy's distant lights.

"Well, Fibonacci. One last heroic effort."

You pick up the trophy.

Of course.

**Outcomes:**

- No additional game-state effects.

---

## Node: a_practical_arrangement

**Title:** A Perfectly Practical Arrangement  
**Image:** `emma_falkenheim_farewell.jpg` large  
**Emotion:** happy

**On enter:**

- Add story tag `emma_trusted_companion`.
- Add to Emma's known traits: **A companion beyond competition:** Emma enjoys Antonio's company even when there is no match to win or work to finish. Beneath her ambitious, demanding manner, she has begun to make room for companionship in her life.

By the time you've carried the trophy into the Academy's entrance hall, the night is well advanced. You set it down beneath the chandeliers, where it looks almost respectable again.

"Well, Fibonacci," Emma says, surveying it with satisfaction. "That's one thing successfully accomplished."

"Yes. I think we've earned ourselves a little rest."

Emma gives you a questioning look, as though the word _rest_ belongs to some obscure foreign language.

But then her expression changes.

"Listen, Antonio. I wanted to..."

She pauses, her gaze drifting toward the trophy, where both your names are engraved.

"I wanted to thank you. I don't know if I could have won without you."

There's an unfamiliar softness in her eyes. For an instant, you wonder if they might even be a little damp.

No. Not Emma. Must be the candlelight.

"You would have found a way," you tell her. "You always do."

"Perhaps." She smiles faintly. "But I'm rather glad I didn't have to."

She looks back at the engraved names.

"My parents gave everything they could to help me enter that tournament," she says quietly. "So I rather had to win."

For a moment, she says nothing more. You can almost see the familiar calculations turning behind her eyes: expenses, expectations, obligations, all the things she never quite manages to put aside.

Then she takes a breath, and something of her usual energy returns.

"You know what, Antonio? We make far too good a team to leave it at that. How about a regular study evening? My place, every Tuesday?"

She tilts her head, already adopting the air of someone presenting an entirely sensible academic proposal.

"It would be mutually beneficial, obviously. We could review our crafting techniques, compare strategies, perhaps work on a few new cards. There's no reason to let such a productive partnership go to waste."

Her eyes are smiling.

But there's a trace of nervousness there, too.

## Options

### Option A: Accept warmly

**Text:**

"I'd like that, Emma."

For an instant, her face lights up with unmistakable delight.

Then she straightens, all business again.

"Excellent. It's a deal, Fibonacci. Tuesdays, seven o'clock. Bring your books. You already know where I live."

She turns to leave, then looks back over her shoulder.

"And Antonio?"

"Yes?"

"Don't be late."

You watch her disappear up the stairs, looking rather pleased with herself.

For once, you suspect it has nothing to do with the trophy.

**Outcomes:**

- Emma friendship +1.
- Add story tag `emma_weekly_studies_accepted`.
- Unlock recurring Tuesday evening activity: **Study with Emma**, at her room, from 19:00.

### Option B: Accept with a little teasing

**Text:**

"Every Tuesday? Are you sure you can tolerate me that often?"

"I've endured an entire week of you, Fibonacci. I believe I have a reasonable understanding of the risks."

"And yet you're proposing to make it a regular occurrence."

"A calculated risk."

"Naturally."

She smiles, but doesn't look away.

"Well? Is that a yes?"

"Of course it is."

"Good."

The word comes out a little too quickly. She clears her throat.

"Excellent, then. Tuesdays, seven o'clock. Bring your books, and do try to arrive with something useful between your ears."

She starts toward the stairs, then pauses.

"And Antonio? I did enjoy working with you."

Before you can answer, she adds, "Despite the considerable disadvantages."

There she is.

**Outcomes:**

- Emma friendship +1.
- Emma rivalry +1.
- Add story tag `emma_weekly_studies_accepted`.
- schedule recurring Tuesday evening activity: **Study with Emma**, at her room

### Option C: Decline the regular arrangement, for now

**Text:**

"Thank you, Emma. I'd like to, but I don't think I can promise every Tuesday."

"Oh."

The disappointment crosses her face before she can conceal it.

"Of course. I understand. We both have rather a lot on our plates."

She adjusts the strap of her bag, suddenly very interested in making sure it sits properly on her shoulder.

"Well. The offer stands, should your schedule become less troublesome."

"Thanks, Emma."

She looks at you again, her expression softening.

"And Antonio? I meant what I said. About the tournament."

She glances toward the trophy.

"I couldn't have asked for a better partner."

With a final smile, she heads toward the stairs.

**Outcomes:**

- Add story tag `emma_weekly_studies_offered`.
