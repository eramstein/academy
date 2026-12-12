# Event: A Legacy of His Own

**Event ID:** `ousmane_masterpiece`

**Trigger:** Ousmane friendship ≥ 8. Saturday afternoon.

**Invitation:** Ousmane is working on an ambitious artifact and could use an extra pair of hands.

## Text

You find Ousmane at the workshop, surrounded by an impressive collection of tools, mechanical components, and what appears to be the remains of several unsuccessful experiments. He is bent over a complicated brass mechanism, his usual cheerful expression replaced by intense concentration.

"Antonio! Excellent timing. Come, come. You're about to witness history. Or a moderately expensive disaster. Either way, I could use a witness."

He proudly shows you his latest creation: an intricate artificery device combining brass gears, mithril filaments, and a delicate arrangement of enchanted crystals. He calls it the **Tempeli Gambit**, a tactical artifact designed to anticipate the movements of enchanted cards during a Hordes match, helping its owner identify opportunities that might otherwise go unnoticed.

"My grandfather created some of the finest artifacts the world has ever seen," he explains. "For years I've studied his methods, reproduced his designs, tried to understand what made him so extraordinary. But this..." He gestures toward the device. "This is mine. My own invention."

He activates the mechanism. A blue crystal glows, several tiny gears begin turning, and a miniature illusion of a Hordes board appears above the device.

For approximately three seconds, everything works beautifully.

Then a sharp crack echoes through the workshop. The illusion disappears, a thin column of smoke rises from the mechanism, and a small spring shoots across the room.

Ousmane watches it bounce beneath a cabinet.

"Progress," he announces. "Yesterday, it exploded."

He examines the damage with a practiced eye. The central assembly is unstable, and several delicate components have been ruined. He's confident he can finish the device, but replacing the damaged materials will be costly. Alternatively, a skilled pair of hands might be able to repair the existing mechanism.

He looks at you with a hopeful grin.

"Well, little brother? Would you care to participate in the creation of a masterpiece?"

## Options

### Option A: Finance the repairs

**Requirement:** 500 gold.

**Text:**

You offer to cover the cost of replacing the damaged components.

Ousmane stares at you for a moment, then bursts into laughter.

"Five hundred gold! Antonio, for that price I could have bought myself a very respectable collection of perfectly ordinary cards. But where would be the glory in that?"

He hesitates, clearly reluctant to accept such a substantial contribution. You remind him that he's helped you often enough, and that you're rather curious to see whether his invention can survive longer than three seconds.

"Fair enough. But I warn you, if this works, I'll become unbearable."

You observe that this would constitute a remarkably small change in his personality.

**Outcomes:**

- Spend 500 gold.
- Ousmane respect +1.
- Ousmane friendship +1.
- Add story tag `ousmane_masterpiece_helped`.

### Option B: Provide rare materials

**Requirement:** 10 mithril.

**Text:**

You examine the damaged mechanism and suggest replacing the unstable filaments with high-quality mithril from your own supplies.

Ousmane's eyes widen as you produce the precious metal.

"Ten pieces of mithril? Antonio, you really must stop carrying around such valuable things. Someone might take advantage of your generosity."

You give him a meaningful look.

"Ah. Yes. Quite."

He takes the materials with genuine gratitude and immediately begins sketching an improved arrangement for the internal mechanism.

**Outcomes:**

- Spend 10 mithril.
- Ousmane respect +1.
- Ousmane friendship +1.
- Add story tag `ousmane_masterpiece_helped`.

### Option C: Attempt a delicate repair

**Requirement:** Dexterity test — Hard.

**Text (success):**

You offer to repair the damaged assembly yourself. Ousmane hands you a set of precision tools and watches as you carefully dismantle the mechanism.

The work is painstaking. One misplaced movement could ruin the entire assembly, but your fingers remain steady as you reconnect the filaments and realign the tiny gears.

At last, you tighten the final screw.

Ousmane examines your handiwork, then lets out an appreciative whistle.

"Remarkable! I knew you were useful for something besides losing arguments with Emma."

**Outcomes (success):**

- Ousmane respect +1.
- Ousmane friendship +1.
- Add story tag `ousmane_masterpiece_helped`.

**Text (failure):**

You carefully examine the damaged assembly, confident that you can restore it.

Unfortunately, the mechanism proves even more delicate than expected. As you attempt to reconnect a filament, a tiny gear slips from its housing, followed by a rather discouraging snapping sound.

You freeze.

Ousmane looks over your shoulder.

"Hmm. Well, that's certainly one way to disassemble it."

He takes the tools from you, still smiling.

"Don't worry, little brother. I've made precisely that mistake six times. The seventh time, I invented an entirely new mistake."

**Outcomes (failure):**

- No relationship changes.
- Continue to the next node.

### Option D: Let the master work

**Text:**

You admit that the device is beyond your expertise and offer Ousmane your moral support instead.

"Excellent! Moral support is an essential ingredient of great artificery. Sadly, I've yet to discover how to bind it to a crystal."

He rolls up his sleeves and returns to work.

**Outcomes:**

- No relationship changes.

---

## Node: The Tempeli Gambit

**On enter:** All options lead here.

### Text

The repairs take considerably longer than expected. Ousmane works with astonishing patience, carefully testing each component and making small adjustments to the enchantment.

{{assistance}}

At last, he places the completed artifact on the workbench and activates it.

The brass gears turn smoothly. The crystals glow with a steady blue light, and a miniature Hordes battlefield materializes above the mechanism. Tiny spectral units move across the board, their possible movements branching into delicate lines of light.

Ousmane studies the projection, then makes a small adjustment. The device responds immediately, highlighting a tactical opportunity that would have been difficult to notice without it.

For several seconds, he says nothing.

Then a broad smile spreads across his face.

"Ha! It works! By all the ancestors, it actually works!"

He lifts the device triumphantly, then quickly sets it down again when one of the gears makes an alarming noise.

"Careful. Greatness is still somewhat fragile."

He looks at the artifact with unmistakable pride.

"My grandfather would have understood every part of this machine. But I don't think he would have designed it quite this way." He pauses, smiling to himself. "Good. That's rather the point, isn't it?"

Ousmane turns toward you, his customary exuberance returning in full force.

"Of course, a device like this needs proper field testing. And I happen to know a promising young artificer who desperately needs more practice at Hordes."

You suspect he's referring to you.

"Every Sunday afternoon, here in the workshop. We'll play matches, test new strategies, and see what my little invention can really do. Think of it as training. For both of us."

He offers you his hand.

"Besides, little brother, one day you might even manage to beat me consistently. I consider it my duty to prepare myself for that remote possibility."

### Conditional passages

#### assistance

**When:** Story tag `ousmane_masterpiece_helped` exists.

With your assistance, the damaged assembly is soon restored, allowing Ousmane to concentrate on the final enchantment. He occasionally asks for your opinion, treating you less like an apprentice and more like a fellow artificer.

**Otherwise:**

Despite the setbacks, Ousmane eventually finds a solution. His years of experience show in the methodical way he rebuilds the mechanism, patiently working through each difficulty until the troublesome components finally cooperate.

### Effects

- Ousmane successfully crafts **The Tempeli Gambit**, a unique personal artifact (Totem) that improves his tactical capabilities in Hordes matches. The artifact belongs to Ousmane, not Antonio.
- Add story tag `ousmane_masterpiece_completed`.
- Unlock recurring **Sunday afternoon training with Ousmane** at `academy_workshop`.
- Scheduled activity: `ousmane_training`, activity type Training, Sunday afternoons, Academy workshop.
- Add character-sheet discovery for Ousmane: _Ousmane has finally created an original masterpiece, the Tempeli Gambit, a tactical artifact that reflects his own ingenuity rather than merely reproducing his grandfather's legendary work._
- Add memory `ousmane_memory_masterpiece`, known by Ousmane: "Ah, Antonio!" Ousmane greets you with his familiar broad smile. "Have I thanked you properly for your company during the creation of my masterpiece? I believe I have. Several times, in fact. Still, it bears repeating." He looks particularly pleased with himself. "The Tempeli Gambit is performing beautifully. My grandfather would have been proud. Or possibly jealous. I rather like that possibility."

## Options

### Option A: Accept the invitation

**Text:**

You accept Ousmane's invitation, remarking that a few more training matches certainly wouldn't hurt.

"Wonderful! Sunday afternoons, then. And don't worry, I'll try not to humiliate you too badly."

He considers this for a moment.

"At least not in front of an audience."

**Outcomes:**

- Ousmane friendship +1.
- Add story tag `ousmane_training_accepted`.

### Option B: A little friendly competition

**Text:**

You suggest that perhaps Ousmane is the one who needs more practice, especially now that he has such an impressive device to compensate for his shortcomings.

He stares at you in delighted disbelief.

"Antonio! Such insolence! Such disrespect for your elders!"

Then he bursts into laughter and claps you on the shoulder.

"Excellent. Sunday afternoons. I shall enjoy proving you wrong."

**Outcomes:**

- Ousmane rivalry +1.
- Ousmane friendship +1.
- Add story tag `ousmane_training_accepted`.
