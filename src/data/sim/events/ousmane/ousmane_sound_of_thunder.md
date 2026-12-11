# Event: The Sound of Thunder

**Event ID:** `ousmane_sound_of_thunder`

**Trigger:** Day ≥ 12, Ousmane friendship ≥ 2, Ousmane present at academy_workshop, evening.

**Invitation:** A loud explosion interrupts Ousmane's work in the Academy workshop.

**Image:** Large

**Place:** academy_workshop

## Text

The workshop is in its usual state of organized chaos. Frank is hammering something into submission, a pair of students are arguing over the proper temperature for melting mithril, and Ousmane is bent over an intricate device, humming cheerfully to himself.

"Antonio! Come and see this. A little improvement to the stabilizer. If my calculations are correct, it should make the whole mechanism nearly impossible to overload."

He adjusts a small copper dial. There is a faint whistling sound.

"If my calculations are _incorrect_, however—"

**BANG!**

A flash of light, a deafening crack, and a cloud of blue smoke engulf the workbench. You instinctively duck.

Ousmane moves even faster. In an instant he is crouched behind a heavy cabinet, one arm raised protectively over his head. His other hand reaches for something at his hip that isn't there.

For a moment, he seems not to recognize his surroundings.

Then Frank's voice booms across the workshop.

"WHO BLEW UP MY WORKBENCH?"

The smoke begins to clear. Nothing seems seriously damaged, except perhaps Ousmane's calculations. The other students are already laughing.

Ousmane slowly straightens. His face is pale, and his usual broad smile is nowhere to be seen.

"Well," he says at last, brushing imaginary dust from his coat. "I suppose we can consider the overload protection thoroughly tested."

He attempts a laugh. It doesn't quite work.

You notice that his hands are trembling.

## Options

### Option A: Are you all right?

**Text:**

You approach him quietly.

"Ousmane? Are you all right?"

"Of course! A little explosion never hurt anyone." He glances at the scorched remains of his device. "Except my professional reputation, perhaps."

You don't look convinced.

Ousmane studies your face for a moment, then sighs.

"Ah, Antonio. You have the unfortunate habit of noticing things."

He pulls up a stool, sits down, and takes a slow breath.

"There was a time when a sound like that meant something rather different. You learn to react quickly. Sometimes your body remembers what your mind would prefer to forget."

He looks toward the workshop windows.

"Funny thing, isn't it? You spend years learning to survive a war. Then you spend years teaching yourself that it is over."

You sit beside him for a while. Eventually, his breathing settles.

"Don't look so worried, little brother. I've faced worse things than a faulty stabilizer." He pauses. "Though I confess I've seldom faced one so poorly constructed."

**Outcomes:**

- Ousmane friendship +1.
- Increase story tag `ousmane_military_trauma` by 2.
- Add character discovery: Ousmane sometimes experiences involuntary reactions to sounds that remind him of his military service, although he rarely speaks about it.

**Next node:** A Soldier's Gift

### Option B: Give him some space.

**Text:**

You recognize that something is wrong, but decide not to question him in front of the others.

Instead, you help Frank clear the debris, offering Ousmane a chance to recover without attracting further attention.

A few minutes later, Ousmane joins you at the workbench.

"Thank you, Antonio."

"For cleaning up?"

"For not asking questions."

He examines a twisted piece of copper.

"Some memories are stubborn creatures. You can lock them away for years, and they still find a way to make themselves heard."

You nod, leaving him the freedom to continue.

He doesn't, but he gives your shoulder a grateful squeeze.

"Come, little brother. Let's see whether we can salvage anything. I refuse to let a piece of copper defeat two perfectly respectable artificers."

**Outcomes:**

- Ousmane friendship +1.
- Increase story tag `ousmane_military_trauma` by 1.
- Add character discovery: Certain loud noises seem to bring back unpleasant memories of Ousmane's military service.

**Next node:** A Soldier's Gift

### Option C: Help him regain his composure.

**Text:**

You pull up a stool beside him and examine the wreckage.

"Well, I believe I've identified the problem."

Ousmane looks at you.

"Have you?"

"Yes. The mechanism appears to have exploded."

He stares at you for a moment, then lets out an unexpected laugh.

"Remarkable! Such keen powers of observation. The Academy is fortunate to have you."

You grin, but keep your voice low.

"Seriously, though. You gave me quite a fright."

His smile fades a little.

"Forgive me. Old habits. There were times when a loud noise meant you had perhaps a second to react. You don't easily forget that lesson."

He rubs his forehead.

"I suppose I must look rather foolish."

"Actually, you were behind cover before I even realized something had happened."

"Ha! You see? Still faster than you, little brother."

His smile is genuine this time, if a little weary.

**Outcomes:**

- Ousmane friendship +1.
- Increase story tag `ousmane_military_trauma` by 1.
- Add character discovery: Ousmane's military experience left him with reflexes and memories that sometimes intrude upon his peaceful life.
- Add chat topic `ousmane_memory_mechanism_exploded` (memory; known by ousmane): "The mechanism appears to have exploded," Ousmane says, solemnly. "Your diagnosis. I have been quoting it to Frank. He was not amused." The smile reaches his eyes this time. "You also noticed I was behind cover first. Still faster than you, little brother. Some lessons stay in the legs."

**Next node:** A Soldier's Gift

---

## Node: A Soldier's Gift

**Text:**

Once the workshop has returned to its customary level of controlled destruction, Ousmane rummages through his belongings and produces a card.

"Here. I want you to have this."

You examine it. The illustration depicts a small company of soldiers holding a narrow mountain pass against a much larger force.

**The Rearguard.**

"One of my earlier creations," he explains. "I made it when I first began studying artificery. It's a defensive card. Not especially glamorous, but dependable."

He smiles faintly.

"That's something they teach you in the army. Everyone admires the glorious charge, but sometimes the most important soldier is the one who stays behind and makes sure everyone else gets home."

He places the card in your hand.

"Take good care of it, Antonio. And remember: there's no shame in knowing when to take cover."

From the other side of the workshop, Frank bellows:

"OUSMANE! ARE YOU GOING TO HELP ME FIX THIS TABLE OR NOT?"

Ousmane closes his eyes.

"On the other hand, there are battles from which retreat is impossible."

He gets to his feet, claps you on the shoulder, and marches bravely toward his fate.

**On enter:**

- Give Antonio the card the_rearguard.
- Add chat topic `frank_memory_who_blew_up_the_workbench` (memory; known by frank_artifact_master): "Who blew up my workbench?" Frank asks, though the smoke has been gone for days. "Tempeli's stabilizer. The bench survived. His calculations did not." He snorts. "He tried to laugh, then he came and helped me fix the table. That's the part I care about. Tell him to bring a better sum next time."
- Add chat topic `academy_lore_stabilizer_bang` (lore; exclude ousmane, frank_artifact_master; use once): "There was a bang in the workshop," your companion says. "Tempeli's stabilizer. He was behind a cabinet before anyone else had moved, and Frank wanted to know who blew up the workbench." A pause. "The workbench is mostly fine. The calculations, I am told, were thoroughly tested."
- Add memory `ousmane_memory_sound_of_thunder`, known by Ousmane:

  "You know, Antonio," Ousmane remarks, "I've been thinking about that unfortunate stabilizer experiment." You ask whether he's finally discovered what went wrong. "Oh, certainly. I made the elementary mistake of trusting my own calculations." He smiles. "And thank you, by the way. For how you handled things afterward. I appreciated it."
