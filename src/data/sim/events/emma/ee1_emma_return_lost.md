# Event: The Road Home — Defeat Route

**NPC:** emma  
**Event ID:** `emma_return_lost`  
**Invitation:** The ride home from Falkenheim is very quiet.
**Trigger:** Follow-up only (queued by `emma_falkenheim_tournament` defeat endings).  
**Image:** `emma_return_lost.jpg` large  
**Emotion:** disappointed

## Node 1 — The Long Road Home

The carriage rolls out of Falkenheim beneath a grey afternoon sky.

At least the organizers have had the decency to provide transportation home. You and Emma sit opposite each other on comfortable upholstered benches, surrounded by a silence considerably less comfortable than the seats.

Emma has been staring out of the window for the better part of twenty minutes.

"Well," she says at last. "That was humiliating."

You consider pointing out that you made it remarkably far in a tournament filled with some of the Academy's finest players. Unfortunately, Emma has already begun a detailed reconstruction of your defeat.

"If I'd played the third turn differently... No, that wouldn't have worked either. Unless we'd changed the opening sequence. Or perhaps—"

"Emma."

"—if we'd anticipated their counterspell, we could have—"

"Emma."

She turns toward you.

"What?"

"The tournament's over."

She gives you a look that suggests this is an exceptionally unhelpful observation.

"Yes, Fibonacci. I had noticed."

"And we lost."

"Thank you. Do go on. Your analysis is fascinating."

"And we're still here."

Emma opens her mouth, then closes it.

You gesture vaguely between the two of you.

"We're both alive. We learned a few things. We even made some rather good cards. All things considered, I think we could have done worse."

She looks at you for a moment.

"That is a remarkably generous interpretation of events."

"One of my many talents."

"Alongside losing tournaments?"

"Especially that one."

Despite herself, she lets out a short laugh.

It's not much, but it's the first time she's smiled since the final match.

## Options

### Option A: Remind her how far you've come

**Next:** the_carriage_ride

**Text:**

"We weren't even sure we'd qualify when we started. Look how far we got."

Emma considers that.

"True. Our preparation was rather effective, all things considered."

"Rather effective?"

"Don't fish for compliments, Fibonacci. It's undignified."

But she smiles again, and this time it lasts.

**Outcomes:**

- Emma respect +1.
- Add chat topic `emma_memory_dont_fish` (memory; known by emma): "Don't fish for compliments, Fibonacci," Emma says. "It is undignified." You mention that reaching the late rounds at Falkenheim was rather effective. She almost smiles. "That was the compliment. You are not getting a second one for noticing it."

### Option B: Promise to do better next time

**Next:** the_carriage_ride

**Text:**

"Well, there's only one thing to do now."

Emma raises an eyebrow.

"Which is?"

"Come back next year and make them regret ever learning to play."

Her eyes brighten.

"Now _that_ is a sensible proposal."

She settles back against her seat, already looking considerably more like herself.

"And this time, Fibonacci, we're going to prepare properly."

You stare at her.

"What exactly would you call the last few weeks?"

"An encouraging preliminary effort."

**Outcomes:**

- Emma rivalry +1.
- Add chat topic `emma_memory_preliminary_effort` (memory; known by emma): "An encouraging preliminary effort," Emma says, savoring it. "That is what I called several weeks of preparation, after we lost." You ask what a proper effort would look like. "Coming back, and making them regret the lesson." Her eyes are bright. "I have already started the list."

### Option C: Suggest that she deserves a break

**Next:** the_carriage_ride

**Text:**

"You know, Emma, I think you've earned the right to be disappointed. But you might also have earned an afternoon without thinking about cards."

She looks genuinely perplexed.

"What would I think about instead?"

"The scenery? The weather? The extraordinary luxury of not having to defeat anyone for several hours?"

She glances out the window.

"Hm. I suppose the countryside is rather pretty."

A pause.

"And I suppose the company could be worse."

"High praise indeed."

"Don't let it go to your head."

**Outcomes:**

- Emma friendship +1.
- Add chat topic `emma_memory_worse_company` (memory; known by emma): "The company could be worse," Emma says, as if granting a concession. "I believe that was my review of the ride home." You call it high praise. "Don't let it go to your head." She glances aside, almost smiling. "The countryside was rather pretty. I am prepared to admit that much, and no more."

---

## Node: the_carriage_ride

**Title:** A Quiet Journey  
**Image:** `emma_falkenheim_carriage_evening.jpg` large  
**Emotion:** neutral

The carriage follows the winding road through fields and wooded hills. Little by little, the disappointment of the tournament begins to loosen its grip.

Emma eventually puts away her notes. This alone feels like a significant achievement.

For a while, you talk about the matches, the opponents, and the rather extraordinary things people are willing to do in pursuit of a trophy. Then the conversation wanders elsewhere, and finally fades into a comfortable silence.

Emma takes a book from her bag and begins reading.

Every now and then, she shares a passage she finds interesting, followed by an explanation that assumes you possess approximately twice your actual knowledge of the subject.

"You really ought to read more, Antonio."

"You really ought to recommend shorter books."

"Philistine."

But she is smiling.

As the afternoon fades, exhaustion catches up with you. You close your eyes for what you intend to be a moment.

When you wake, the carriage is dark except for the lantern swaying above the driver's seat.

A blanket has been draped over you.

Emma is still reading, though her book rests lower in her lap now. She notices you're awake and closes it.

"Feeling better?"

"A little. How long was I asleep?"

"Long enough for me to enjoy several hours of uninterrupted intellectual peace."

"You're welcome."

She gives you a small smile.

"Actually, it was rather nice."

You aren't entirely sure whether she means the peace or the company.

Perhaps both.

The carriage slows as the Academy's lights appear ahead.

"Well," Emma says, gathering her things. "Home again."

## Option A: Continue to the Academy

**Next:** a_practical_arrangement

**Text:**

You climb down from the carriage and help Emma with her bag. She thanks the driver, then looks up at the illuminated windows of the Academy.

"Come along, Fibonacci. I believe we have some unfinished business."

"For tonight?"

"No, you idiot." She smiles. "In general."

**Outcomes:**

- No additional game-state effects.

---

## Node: a_practical_arrangement

**Title:** A Perfectly Practical Arrangement  
**Image:** `emma_falkenheim_farewell.jpg` large  
**Emotion:** happy

**On enter:**

- Add story tag `emma_trusted_companion`.
- Add to Emma's known traits: **A companion beyond competition:** Emma enjoys Antonio's company even when there is no match to win or work to finish. She has begun to value their partnership independently of its results.

The Academy's entrance hall is almost deserted at this hour. Your footsteps echo across the marble floor as you and Emma make your way toward the stairs.

"Well, Fibonacci," she says. "Not quite the glorious return we'd imagined."

"No. But at least we didn't have to walk."

"A modest consolation."

She pauses at the foot of the stairs.

"Listen, Antonio. I wanted to say something."

Her sudden seriousness catches you off guard.

"I know how much work you put into this tournament. And I know I wasn't always the easiest person to work with."

"Really? I hadn't noticed."

"Don't push your luck."

She smiles, then looks down for a moment.

"My parents made considerable sacrifices so I could enter. I wanted so badly to make it worthwhile."

For once, she doesn't try to hide the disappointment in her voice.

"I'm sorry we couldn't win," you say.

"So am I."

She takes a breath.

"But you know what? I don't regret going. Not even a little."

She looks up at you.

"We made a rather good team, didn't we?"

"I thought so."

"And it would be a terrible waste to stop now."

Her expression brightens as an idea takes shape.

"How about a regular study evening? My place, every Tuesday?"

She adopts her most businesslike tone.

"We could refine our crafting techniques, work on new cards, review our mistakes. An entirely sensible arrangement. Mutually beneficial, obviously."

She smiles.

But beneath that confident little speech, you notice a trace of nervousness.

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

"Next time, we're winning."

You grin.

"Naturally."

**Outcomes:**

- Emma friendship +1.
- Add story tag `emma_weekly_studies_accepted`.
- Unlock recurring Tuesday evening activity: **Study with Emma**, at her room, from 19:00.

### Option B: Accept with a little teasing

**Text:**

"Every Tuesday? Are you sure you can tolerate me that often?"

"I've endured an entire tournament with you, Fibonacci. I believe I have a reasonable understanding of the risks."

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
- Unlock recurring Tuesday evening activity: **Study with Emma**, at her room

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

She pauses.

"I couldn't have asked for a better partner."

With a final smile, she heads toward the stairs.

**Outcomes:**

- Add story tag `emma_weekly_studies_offered`.
