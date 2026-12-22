# Event: A Matter of Perspective

**Event ID:** `emma_a_matter_of_perspective`
**Trigger:** Morning; at least 1 completed hangout with Emma;
**Place:** academy_hall
**NPC Emotion:** emma — happy
**Image:** large emma_a_matter_of_perspective.jpg
**Invitation:** Emma seems absorbed

## Text

As you leave class for lunch, you come across Emma
standing before a large painting in the hall. It depicts
a stately building overlooking a river valley, with
distant mountains disappearing into a wonderfully blue
haze. Emma seems quite absorbed in it.

{{first_impression}}

"Good morning, Antonio," she says, without taking her
eyes off the painting. "I've walked past this every day
for weeks. I only just noticed how cleverly it's composed.
What do you make of it?"

## Conditional passages

### first_impression

**When:** Relation tag `EmmaSmitten` is present.

She is wearing a rather elegant blouse and a pair of
well-tailored trousers today. You spend a moment
appreciating the Academy's many fine aesthetic offerings,
before remembering that there is, in fact, a painting
on the wall.

**Otherwise:**

It's rather pleasant to discover Emma taking an interest
in something that won't be on the next examination.

## Options

### Option A: Offer an insightful interpretation

**Skill Check:** Intelligence — Hard.

**Success:**

You point out how the winding river, the bridge and even
the direction of the clouds seem to draw the eye towards
the building on the hill. The painter has managed to
dictate precisely where you look without making you aware
of it. You suggest that there might be applications for
such a principle in the crafting of blue illusions.

Emma turns to you with a pleasantly surprised expression.
"Oh, that's interesting. I hadn't thought of applying it
to artificery." She studies the painting again. "You've
just given me something to think about over lunch.
How inconsiderate of you."

**Outcomes:**

- Emma respect +1.

**Failure:**

You offer what you hope is a sophisticated observation
about the symbolism of the castle, its commanding
position over the valley and the painter's apparent
fascination with power.

"That's an abbey," Emma remarks.

Ah. A minor setback for a promising career in art
criticism.

"Though I suppose the abbot may well have had delusions
of grandeur," she adds, smiling.

**Outcomes:**

- Add memory `emma_memory_art_critic` for emma:
  "I saw a rather nice painting the other day," Emma
  tells you. "A castle, I think. But I thought I'd consult
  our resident expert on the matter before drawing any
  rash conclusions."

**After the skill check (both outcomes):**

Emma traces the course of the painted river with her
finger in the air, then takes a card from her collection.
"See how the eye follows the lines of the landscape?
Look at the illustration on this card. Same principle.
You can keep it, if you like."

**Outcomes (both outcomes):**

- Give 1 card reward from `emma,base`.

### Option B: Ask her what makes the painting so interesting

**Text:**

Emma points out the distant mountains. "They're almost
the same blue as the sky. Notice how little detail there
is compared with the trees in the foreground? Your brain
interprets that as distance, even though everything is
painted on the same flat surface."

She explains how the painter uses colour, contrast and
perspective to create the illusion of depth, and how
similar principles can be exploited when working with
blue essence. You find yourself paying rather more
attention than you did in class.

By the time the two of you head off to lunch, you have
acquired a little knowledge of illusion crafting and the
unsettling suspicion that Emma might be a better teacher
than some of your professors.

**Outcomes:**

- Blue knowledge +5.
