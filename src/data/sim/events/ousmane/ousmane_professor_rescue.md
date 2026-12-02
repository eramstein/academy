# Event: The Rescue of Professor Glützenbaum

**Event ID:** `ousmane_professor_rescue`

**Trigger:** Saturday or Sunday, day ≥ 8, Ousmane present, event not yet occurred. Optional event.

**Invitation:** Ousmane is looking for volunteers for an urgent expedition into the Forest of Schlupak.

## Text

You find Ousmane in the courtyard, studying a map with the solemn expression of a general preparing to invade a neighboring kingdom. Several routes have been marked in red ink, along with what appears to be a drawing of a mushroom.

"Antonio! Excellent timing. I've been entrusted with a rescue mission. Professor Glützenbaum went into the Forest of Schlupak yesterday to conduct some research and hasn't returned. The Academy wants someone to find him."

He folds the map with military precision. "Naturally, they asked me. I'm putting together a small expedition, and I could use a reliable second-in-command. Interested?"

You glance at the enormous pack at his feet. It contains enough supplies to sustain a regiment for a fortnight.

"Don't worry," he adds cheerfully. "I'll carry the weapons. You carry everything else."

## Options

### Option A: "Count me in, General."

**Text:**

"That's the spirit!" Ousmane claps you on the shoulder. "We'll make a soldier of you yet."

He hands you the pack. Your knees briefly reconsider their career choices.

**Outcomes:**

- Move Antonio and Ousmane to `schlupak_forest`.
- Continue to node `forest_expedition`.

### Option B: "I think I'll leave this to the professionals."

**Text:**

"Very well. A wise commander knows when to delegate." Ousmane shoulders his equipment. "If I'm not back by supper, tell the cafeteria staff I died thinking fondly of their pudding."

He departs with a cheerful wave, apparently quite capable of rescuing the professor without you.

**Outcomes:**

- Ousmane undertakes the rescue independently.
- Story tag `ousmane_rescue_declined`.
- Event ends.

---

# Node: Into the Forest

**Node ID:** `forest_expedition`

## Text

The Forest of Schlupak greets you with towering pines, damp earth, and an astonishing variety of fungi. Ousmane leads the way, studying the map and occasionally stopping to inspect tracks.

"Rule number one of reconnaissance," he explains. "Always know where you are."

"And do we?"

"Approximately."

After an hour of marching, you reach a fork in the trail. Ousmane examines the map, turns it upside down, and examines it again.

"An interesting development."

"We're lost, aren't we?"

"Certainly not. We've merely discovered that the terrain disagrees with our intelligence."

Before you can discuss this troubling insubordination, a distant voice echoes through the trees.

"HELLO? IS ANYONE THERE?"

Ousmane straightens immediately. "That's our man. Come on!"

## Options

### Option A: Follow the voice.

**Text:**

You push through the undergrowth toward the shouting, Ousmane leading with renewed confidence. His military instincts are considerably more reliable than his cartography.

**Outcomes:**

- Continue to node `professor_rescue`.

---

# Node: A Scholar in Distress

**Node ID:** `professor_rescue`

## Text

You emerge into a small clearing containing the ruins of an old stone watchtower. A wooden observation platform hangs precariously above a deep ditch, supported by a contraption of ropes, pulleys, and ancient iron brackets.

Professor Glützenbaum is stranded on it, clutching a notebook.

"Ah! Students! Wonderful! I was beginning to think I'd have to spend another night here."

"What happened, Professor?" Ousmane calls.

"I discovered a fascinating old lifting mechanism! Still operational, remarkably enough. Unfortunately, it appears to have been designed with considerably more thought given to raising things than lowering them."

The platform gives an ominous creak.

Ousmane studies the contraption. His jovial expression gives way to something more focused.

"We need to secure that platform before it collapses. Antonio, I have a rope and a plan."

From above, Glützenbaum adds, "If it isn't too much trouble, I'd prefer a plan that doesn't involve dropping me."

"An excellent preference, Professor. I shall take it into consideration."

## Options

### Option A: Follow Ousmane's rescue plan.

**Text:**

Ousmane takes command with practiced efficiency. He anchors a rope around a sturdy tree, then directs you through the steps of securing the platform.

For once, there is no teasing, no grand speech. His instructions are short, precise, and reassuring. You begin to understand why men once trusted him with their lives.

Working together, you stabilize the platform long enough for Glützenbaum to descend.

The professor reaches solid ground, dusts himself off, and immediately makes a note in his journal.

"Remarkable! An excellent practical demonstration of load distribution."

Ousmane looks at the ruined mechanism. "I would have preferred a less practical demonstration."

**Outcomes:**

- Ousmane friendship +1.
- Ousmane respect +1.
- Continue to node `rescue_reward`.

### Option B: Examine the mechanism and find a better solution.

**Skill check:** Intelligence, medium.

**On success:**

You notice that the mechanism's locking pawl is still intact. With a little adjustment, the platform could be lowered safely using its original winding system.

Ousmane listens to your explanation, then grins.

"Very good, little brother. I was about to solve this problem with a rope and a great deal of muscle. Your way is considerably more civilized."

A few careful adjustments later, the professor descends gracefully to the ground.

"Excellent!" Glützenbaum exclaims. "And you've preserved the mechanism! I shall be able to continue my observations!"

Ousmane places a firm hand on his shoulder. "You shall be able to continue them from the ground, Professor."

**Outcomes:**

- Ousmane respect +2.
- Continue to node `rescue_reward`.

**On failure:**

You spend several minutes examining the rusted gears before a particularly important-looking cog comes away in your hand.

The platform drops several inches.

"FASCINATING!" shouts Glützenbaum, with rather less enthusiasm than before.

Ousmane calmly takes the cog from you. "A valuable contribution to our understanding of the problem. We now know which part not to touch."

He secures the platform with his rope and guides the professor down.

**Outcomes:**

- Ousmane friendship +1.
- Continue to node `rescue_reward`.

### Option C: Attempt a daring rescue.

**Skill check:** Vitality, hard.

**On success:**

With Ousmane holding the safety rope, you scramble up the ruined stonework and reach the platform.

"Antonio!" Ousmane calls. "That is either very brave or very stupid!"

"Can't it be both?"

"Of course! Most military decorations are awarded for precisely that combination!"

You secure the professor, and Ousmane lowers you both to safety. Glützenbaum is delighted. Ousmane looks relieved, although he makes a considerable effort to hide it.

"Well done, brother. Next time, however, we'll try something that doesn't shorten my life expectancy."

**Outcomes:**

- Ousmane friendship +1.
- Ousmane respect +1.
- Continue to node `rescue_reward`.

**On failure:**

You get halfway up the stonework before your foothold gives way.

Ousmane's rope catches you immediately, leaving you dangling above the ditch in a position of considerable indignity.

"An impressive maneuver!" he calls. "Though traditionally the objective is to rescue the professor, not join him."

He hauls you back to safety, secures the platform himself, and lowers Glützenbaum without further incident.

**Outcomes:**

- Ousmane friendship +1.
- Continue to node `rescue_reward`.

---

# Node: The Spoils of Victory

**Node ID:** `rescue_reward`

## Text

With Professor Glützenbaum safely returned to solid ground, the three of you begin the journey back to the Academy.

The professor is in excellent spirits. He has apparently recorded enough observations to write an entire paper on the ancient mechanism, its historical significance, and the interesting consequences of standing on it.

"I really must thank you both," he says. "And I believe I can offer something useful for your trouble."

He opens his field satchel. Alongside his notebooks are several carefully sealed containers of local ingredients and a small collection of Hordes cards.

"Take your pick! The forest has been wonderfully productive, despite the minor inconvenience."

Ousmane leans toward you. "Go on, brother. You've earned it. Though personally, I think he should have to pay us extra for listening to his lecture on the way home."

## Options

### Option A: Take the Schlupak honey.

**Text:**

You accept a generous supply of golden honey collected from the forest's unusual hives.

"An excellent choice!" Glützenbaum declares. "Its properties are quite remarkable."

Ousmane eyes the jars thoughtfully. "I wonder whether the cafeteria would accept some as payment for a second helping of pudding."

**Outcomes:**

- Add 5 `schlupak_honey`.
- Story tag `ousmane_professor_rescued`.

### Option B: Take the Schlupak spores.

**Text:**

You select several carefully sealed containers of rare fungal spores.

Glützenbaum launches into an explanation of their extraordinary properties, which you manage to interrupt before he reaches the third taxonomic classification.

Ousmane examines one of the containers. "Very useful for artificery. Less useful for dinner. Unless you're feeling exceptionally adventurous."

**Outcomes:**

- Add 5 `schlupak_spores`.
- Story tag `ousmane_professor_rescued`.

### Option C: Take one of the professor's cards.

**Text:**

You examine the professor's small collection of Hordes cards. Some of them are rather unusual, and he seems pleased that you appreciate their craftsmanship.

"An excellent selection, my boy! Though I must admit, I have rather more enthusiasm for studying cards than for playing them."

Ousmane grins. "Fortunately, Antonio has enough enthusiasm for both."

**Outcomes:**

- Offer a choice of 1 card from 3 randomly selected cards in pool `ousmane,base`.
- Story tag `ousmane_professor_rescued`.

---

**Final narrative (after reward selection):**

As the Academy comes into view, Ousmane gives your shoulder an affectionate squeeze.

"Not a bad day's work, eh? We rescued a distinguished scholar, survived the Forest of Schlupak, and even brought home some loot."

Behind you, Glützenbaum is still explaining the mechanical properties of his discovery.

Ousmane lowers his voice.

"Next time, remind me to volunteer for a mission involving someone less talkative. A missing librarian, perhaps."

You suspect the Academy has rarely seen a rescue operation in which the rescued party was quite so reluctant to stop discussing the circumstances of his rescue.
