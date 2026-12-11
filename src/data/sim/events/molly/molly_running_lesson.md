Event: The Running Lesson
NPC: molly
Event ID: molly_running_lesson
Invitation: Students are running laps, and Molly is among them.
Trigger: day >= 4; afternoon
Image: large

Text
The Academy apparently believes that a sound mind requires sound legs. Today's afternoon lesson therefore takes place in the courtyard, where a physical-training instructor has ordered the students to run laps around the grounds. You join the procession, trying to decide whether this counts as education or an elaborate punishment.

A few strides ahead, Molly is in magnificent spirits. She runs with an easy, springy gait, chatting to Emma as though the two of them were enjoying a leisurely walk through a garden.

"And then I told the stable boy that of course he could bring the foal indoors, just until the rain stopped—oh, Antonio! Hello! Isn't this lovely?"

She waves enthusiastically and, without noticing, picks up the pace. Emma follows with considerably less enthusiasm. Her face is composed, but her breathing suggests that composing it is taking a heroic effort.

"Lovely," Emma manages. "An inspired word for... running in circles."

Molly laughs. "Oh, you'll feel wonderful afterward! It's just a matter of finding your rhythm."

Emma looks at you. It is a remarkable look: simultaneously a request for mercy and a warning not to enjoy this too much.

Effects

- Add chat topic `molly_memory_running_circles` (memory; known by molly): "Isn't running lovely?" Molly says, and then laughs at herself. "That's what I asked you, in the middle of the laps. Emma said lovely was an inspired word for running in circles." She considers this. "I think she was joking. I'm still not completely sure. She did look as if she needed a slower circle."
- Add chat topic `emma_memory_running_circles` (memory; known by emma): "Lovely," Emma says, with dangerous calm. "An inspired word for running in circles. Molly used it while discussing a foal, and then went faster." You ask whether the afternoon improved. "My opinion of correspondence courses improved. My opinion of laps did not."
- Add chat topic `academy_lore_running_circles` (lore; exclude molly, emma; use once): "Physical training was a garden stroll, if you ask Molly Moreno," your companion says. "She discussed a foal and the rain while running laps, and sped up without noticing. Emma Delamain followed. Correspondence courses were mentioned. I don't think they were a compliment."

Options
Option A: Challenge Molly to a race
Check: vitality hard

On success:

Text:

"Race you to the gate, Molly!"

Her eyes light up. "Really? Oh, splendid!"

She surges forward. You follow, somehow finding another reserve of speed, and the two of you thunder past the fountain almost shoulder to shoulder. At the gate you make one final, desperate effort and reach the stone post a fraction ahead of her.

Molly stops, breathless and delighted. "Antonio! That was wonderful! I didn't know you could run like that!" She gives your shoulder an approving squeeze. "We absolutely must train together. I run on Monday evenings, here in the courtyard. You should come!"

Behind you, Emma arrives at a more dignified pace. "Congratulations," she says between breaths. "You've both successfully reached a gate. Truly, a historic day for scholarship."

Outcomes:

On success:

- Molly respect +1.
- schedule activity: sport, Monday evenings, academy-courtyard, with Molly.
- Add story tag molly_sport_unlocked.
- Add memory molly_memory_running_race, known by molly: Molly greets you with a grin. "I still think about that race to the gate, Antonio. You were fast! Next time I'm not letting you sneak ahead in the last few steps." She looks rather pleased at the prospect of a rematch.

  On failure:

- schedule activity: sport, Monday evenings, academy-courtyard, with Molly.
- Add story tag molly_sport_unlocked.
- Add memory molly_memory_running_race, known by molly: Molly greets you with a grin. "I still think about that race to the gate, Antonio. You were not so bad!" She looks rather pleased at the prospect of a rematch.

Text:

"Race you to the gate, Molly!"

"Oh! All right!" Molly brightens immediately, and then—rather alarmingly—accelerates.

For several glorious seconds you keep up. Then your lungs begin making objections that your legs can no longer ignore. By the time you reach the gate, Molly is already waiting, bouncing lightly on her heels.

"That was fun!" she declares, entirely without condescension. "You started so quickly! Perhaps we should work on keeping that pace. I run here on Monday evenings. Come train with me!"

Emma catches up, takes one look at you, and produces a small, exhausted smile. "Well. At least one of us had the sense to stop competing with her."

Outcomes:

- schedule activity: sport, Monday evenings, academy-courtyard, with Molly.
- Add story tag molly_sport_unlocked.
- Add memory molly_memory_running_race, known by molly: Molly waves cheerfully. "Have you recovered from our race? I hope I didn't go too fast. Come along on Monday—we'll get you into splendid shape." Her expression suggests that this is a promise, not a threat.

  Option B: Give Molly a gentle hint
  Text:

You fall into step beside Molly and lower your voice. "I think Emma might appreciate a slightly more leisurely pace."

Molly glances over her shoulder. Emma is several strides back, pursuing the conversation with the grim determination of someone pursuing an escaping carriage.

"Oh!" Molly slows at once. "Emma, I'm so sorry! I didn't even notice!"

"No apology necessary," Emma says, drawing alongside you. "I was merely considering whether the Academy offers correspondence courses in physical education."

Molly giggles, then turns to you with an appreciative smile. "Thank you for telling me, Antonio. I do get carried away. You know, I run here on Monday evenings. Would you like to join me sometime? We could go at whatever pace suits you."

Emma gives you the faintest nod of gratitude. It's the sort of gesture that might be missed by anyone who hadn't just saved her from another lap at Molly's preferred speed.

Outcomes:

- Molly friendship +1.
- schedule activity: sport, Monday evenings, academy-courtyard, with Molly.
- Add story tag molly_sport_unlocked.
- Add memory molly_memory_running_kindness, known by molly: "I'm glad you told me to slow down for Emma that day," Molly says. "Sometimes I get so excited that I forget other people aren't enjoying themselves quite as much as I am." She smiles. "Although I do hope you enjoyed it a little!"

  Option C: Encourage Emma, in your own way
  Text:

You drift back beside Emma. "Come on, Delamain. I thought you excelled at everything. Don't tell me a few laps have finally uncovered your weakness."

She gives you a murderous sideways glance, somewhat spoiled by the fact that she is too short of breath to accompany it with a proper reply.

"I'm... conserving... my brilliance," she says at last. "For pursuits... that matter."

"Then perhaps we should enter you in the Academy's slowest-moving carriage competition."

"Fibonacci, when I can breathe again, you are going to regret this."

Molly drops back beside you, looking from one to the other. "Oh, don't tease her! Emma's doing wonderfully!" She pauses, then her face brightens. "Actually, I have a marvelous idea. I run here on Monday evenings. Why don't you both come? It would be much more fun together!"

Emma stares at her. Then at you. "Wonderful," she says flatly. "A conspiracy."

Molly beams. Apparently that settles it.

Outcomes:

- Emma rivalry +1.
- Unlock schedulable activity: sport, Monday evenings, academy-courtyard, with Molly and Emma.
- Add story tags molly_sport_unlocked and molly_sport_with_emma.
- Add memory molly_memory_running_emma, known by molly: "Are you coming running with us again?" Molly asks brightly. "Emma says she's only doing it to prove a point." A brief pause. "I'm not quite sure what point, but I'm very proud of her."
- Add memory emma_memory_running_tease, known by emma: Emma regards you with a cool smile. "Ah, Fibonacci. Come to make another contribution to my athletic education? I assure you my stamina has improved. My tolerance for your commentary remains unchanged."
