# Event: A Perfectly Safe Expedition

**Event ID:** `ousmane_mithril_expedition`

**Trigger:** Day ≥ 8, Ousmane friendship ≥ 1, afternoon or evening.

**Location:** Gray Mountains

**Invitation:** Ousmane proposes an expedition into the Gray Mountains in search of rare crafting materials.

## Text

"I know a place," Ousmane announces with a broad grin. "An old mountain trail. Hardly anyone uses it anymore. Excellent prospects for rare minerals, and the scenery is magnificent."

You ask whether he knows the way.

"Antonio, I spent years leading soldiers through hostile territory. I think I can manage a pleasant walk in the mountains."

Three hours later, you are standing at the bottom of a ravine, examining a suspiciously familiar rock formation.

"Remarkable," Ousmane observes. "That is the third rock we've seen today that looks exactly like this one."

You suggest that it might, in fact, be the same rock.

"Nonsense. We're conducting a thorough reconnaissance. Now, help me up this slope."

As you scramble over the loose stones, something catches your eye: a silvery glint beneath a patch of moss. You brush away the dirt and uncover several small fragments of mithril.

Ousmane kneels beside you, his expression suddenly serious.

"Well, well. That's quite a find. And look at these fragments — they haven't traveled far. There could be a vein somewhere above us."

He glances toward the steep, rocky hillside, then back at the path home.

"We could take what we've found and call it a successful expedition. Or we could follow the trail and see where this came from. Your call, young brother."

## Options

### Option A: A bird in the hand

**Text:**

You suggest that twenty pieces of mithril are quite enough reward for an afternoon's walking.

"Prudent! Sensible! A man after my own heart," Ousmane declares, already stuffing the fragments into his bag.

You point out that prudence was not exactly his guiding principle when he led you into this ravine.

"That was reconnaissance, Antonio. Entirely different matter."

The return journey takes considerably less time, once you discover the proper trail. Ousmane maintains that he knew where it was all along.

**Outcomes:**

- Gain 20 mithril.
- Ousmane friendship +1.
- Add chat topic `ousmane_memory_reconnaissance` (memory; known by ousmane): "Reconnaissance," Ousmane says firmly. "An entirely different matter from being lost. We saw that rock three times because I was being thorough." You mention the trail home was rather more direct. "I knew where it was all along." He grins. "Twenty pieces of mithril, and nobody fell off anything important. A disciplined retreat."

### Option B: Follow the silver trail

**Text:**

You suggest investigating the hillside. Ousmane's face lights up.

"Ha! That's the spirit! Fortune favors the bold. And occasionally the foolish, which is why I enjoy its company."

The two of you climb along the ravine, following scattered fragments of mithril through the scree. After a strenuous ascent, you discover a narrow opening concealed behind a tumble of rocks.

Inside, a natural cavern stretches into the mountain. Thin veins of mithril shimmer along the walls.

Ousmane whistles appreciatively.

"Now _that_ is worth getting lost for."

You remind him that the expedition was supposed to be perfectly safe.

"And it has been! We haven't fallen off anything important."

You mark the location carefully. Extracting the ore will require proper equipment and repeated visits, but you've discovered something considerably more valuable than a handful of loose fragments.

On the way back, Ousmane insists upon calling the discovery the _Tempeli-Fibonacci Expedition_. You suspect he'll be telling this story for years, with increasingly improbable details.

**Outcomes:**

- Unlock place `mithril_mine` in the Gray Mountains region.
- Ousmane friendship +1.
- Ousmane respect +1.
- Add memory `ousmane_memory_mithril_discovery`, known by Ousmane: Ousmane greets you with a conspiratorial grin. "Antonio! My trusted expedition companion! Remember our little mountain adventure? I've been telling people how we discovered that mithril mine." You ask whether his version still includes getting lost. "Lost? My dear boy, a great explorer never gets lost. He merely discovers places he wasn't looking for."
- Add chat topic `academy_lore_tempeli_fibonacci` (lore; exclude ousmane; use once): "The Tempeli-Fibonacci Expedition has found a mithril vein in the Gray Mountains," your companion says. "Tempeli is very clear that they were not lost." A grin. "They were conducting reconnaissance. One rock was inspected three times. A great explorer, he says, merely discovers places he was not looking for."
