Event: The Gentle Art of Wrestling
NPC: molly
Event ID: molly_gentle_art_wrestling
Invitation: Molly has just finished wrestling practice in the courtyard.
Trigger: day >= 10; Molly friendship >= 1
Image: large
Emotion: happy
Text
You encounter Molly in the Academy courtyard just as she's finishing an afternoon of exercise. Her hair has escaped its ribbon, her cheeks are pink, and she looks entirely too pleased with herself for someone who has apparently spent the last hour being thrown about on a patch of grass.

"Antonio!" She hurries over and takes your hand in greeting. Her grip is firm. Very firm. For one alarming instant, you wonder whether the Academy has secretly installed a mechanical hand beneath her sleeve.

"Good heavens, Molly. Do you crack walnuts with that thing?"

"Sometimes!" She laughs. "Well, not often. It's rather messy."

She notices you flexing your fingers and looks suddenly apologetic. "Oh! Did I squeeze too hard? I'm sorry. I've been practicing wrestling since I was little. My father's guards taught me. They said I was too small to manage the larger boys, so naturally I had to prove them wrong."

Her embarrassment gives way to a mischievous smile. "Actually, I think I could take you."

You look at this cheerful young woman, considerably smaller than you, with her loose hair and innocent expression. One doesn't often receive such a generous invitation to make a fool of oneself.

"Would you like to try?" she asks eagerly. "Just a friendly bout! First to pin the other's shoulders, and no rough stuff."

Effects

- Add chat topic `molly_memory_walnut_grip` (memory; known by molly): "Sometimes I do crack walnuts," Molly says, quite seriously. "You asked, after I shook your hand. It's rather messy, so I don't do it often." She looks at your fingers with sudden concern. "I didn't hurt you, did I? I forget how hard I hold on. The guards said I was too small. I had to prove them wrong."

Options
Option A: Accept the challenge
Check: vitality hard

On success:

Next: dinner_invitation

Text:

You agree, and Molly immediately shows you where to stand. She's surprisingly serious about the rules: no striking, no dangerous holds, and the moment either of you taps out, the match ends. Then she offers a bright smile. "Ready?"

You are barely ready before she comes at you. Her first move is so quick that you stumble, and only a desperate shift of balance keeps you upright. Molly laughs, delighted, and tries to take your leg. This time you anticipate her, turn with the movement, and manage to bring her down onto the grass.

For a moment you find yourselves in an absurd tangle of limbs. Molly attempts to escape with a strength that seems altogether unreasonable for her size, but you manage to pin both shoulders before she can roll free.

"Oh!" She blinks up at you, then bursts out laughing. "You got me! Properly got me!"

You release her and help her up. She accepts your hand with a grin, brushes grass from her clothes, and shakes yours solemnly—as though the two of you have just concluded an important international treaty.

"I owe you a prize!" She rummages through the small satchel beside the practice ground and produces a card. "There. A victory deserves something. And don't think this means I won't ask for a rematch."

Outcomes:

- Gift Antonio one card (molly, base).
- Add story tag molly_wrestling_won.
- Add memory molly_memory_wrestling_win, known by molly: Molly beams when she sees you. "I've been practicing that move you used against me, Antonio. You won't catch me with it twice!" She thinks for a moment. "Well. Probably not twice."
  On failure:

Next: dinner_invitation

Text:

You agree, and Molly carefully explains the rules: no striking, no dangerous holds, and an immediate stop if either person taps out. "All right? Good! Ready?"

She takes hold of your arm. The next few seconds are difficult to reconstruct. The sky rotates. Your feet appear in a place where your head had been a moment earlier. And then you are lying on the grass with Molly firmly but harmlessly pinning your shoulders.

"One, two, three!" she announces triumphantly.

She realizes how close your faces are, and a blush rises to her cheeks. "Oh. Hello!"

"Hello," you reply. From this position, dignity is proving difficult to maintain.

Molly scrambles up and offers you her hand. "Sorry! I got a bit carried away. Are you all right?" She helps you to your feet, still smiling. "You nearly had me at the beginning, you know. If you learn to keep your balance when I turn, you'll be much harder to throw."

You're not entirely certain you were nearly anywhere except on the ground, but her encouragement is sincere.

Outcomes:

- Add story tag molly_wrestling_lost.
- Add memory molly_memory_wrestling_loss, known by molly: Molly gives you an encouraging smile. "You really must wrestle with me again sometime! I've thought of a few things we can practice so you don't go flying quite so quickly." She pauses. "Sorry. That sounded worse than I meant it."
  Node: dinner_invitation
  Title: An Invitation
  Emotion: happy

Molly retrieves her belongings and glances toward the Academy buildings. "All this exercise has made me terribly hungry. Oh! Why don't you come to dinner with me? I live at the Royal Pigeon Inn. Their dining room is wonderful, and the cook makes the most marvelous roast potatoes."

She gives your arm an affectionate squeeze. "The next evening we're both free. My treat! We can celebrate our match, and you can tell me how your studies are going."

She looks at you expectantly. The invitation seems entirely sincere, with none of Emma's carefully calculated ambiguity. Of course, whether it is only dinner is another question.
Option A: Accept dinner with a friend
Text:

"I'd love to. Especially if the roast potatoes are as good as you say."

"Oh, they are!" Molly's face lights up. "I'll ask them to save us a nice table. And you must try the chocolate pudding! Actually, perhaps we should start with that. No, that would be silly."

She considers the matter with great seriousness.

"We'll see how hungry we are."

You leave her happily planning a meal that threatens to require more endurance than the wrestling match.

Outcomes:

- Molly friendship +1.
- Schedule a Social activity with Molly at royal-pigeon-inn on the next evening when both Antonio and Molly are free.
- Add story tag molly_wrestling_dinner_social.
- Add chat topic `molly_memory_chocolate_first` (memory; known by molly): "I've been thinking about the chocolate pudding," Molly says, with great seriousness. "After we wrestled, I said we might start dinner with it, and then I said that would be silly." She nods, as if settling a debate. "I still haven't decided. It depends how hungry we are. Roast potatoes are also very important."
  Option B: Make it a date
  Check: charisma hard

On success:

Text:

"I'd be delighted," you say. "Although I was rather hoping you might let me take you to dinner as a date. A proper one."

Molly stops adjusting the strap of her satchel. "A date? With me?"

For once, she seems unable to decide what to do with her hands. Then she smiles, a little shyly but with unmistakable pleasure.

"Oh, Antonio. Yes, I'd like that very much." She glances at you, and a mischievous spark returns to her eyes. "Although I should warn you, if you intend to impress me by wrestling again, I may insist on a rematch before dessert."

Outcomes:

- Schedule a Date activity with Molly at royal-pigeon-inn on the next evening when both Antonio and Molly are free.
- Add story tag molly_wrestling_dinner_date.
- Add memory molly_memory_wrestling_date, known by molly: Molly looks at you with a shy, delighted smile. "You know, I thought we were just going to have dinner after our wrestling match. I didn't expect you to ask me on a proper date." She laughs softly. "I'm very glad you did."
  On failure:

Text:

"I'd be delighted. In fact, perhaps we could make it a date?"

Molly blinks. Her smile doesn't disappear, but she takes a moment before answering.

"Oh! That's sweet of you, Antonio." She blushes. "I really would like to have dinner together. I'm just not quite ready to call it a date. We haven't known each other very long, have we?"

She touches your arm reassuringly. "But please do come! I'd hate for you to miss those roast potatoes on account of a misunderstanding."

You agree that roast potatoes deserve to be considered on their own merits.

Outcomes:

- Molly friendship +1.
- Schedule a Social activity with Molly at royal-pigeon-inn on the next evening when both Antonio and Molly are free.
- Add story tag molly_wrestling_dinner_social.
- Add chat topic `molly_memory_roast_potatoes` (memory; known by molly): "I'm glad you still came to dinner," Molly says, a little shy. "I wasn't ready to call it a date. We hadn't known each other very long." She smiles. "But the roast potatoes didn't deserve to suffer for that. You agreed. I thought that was very fair."
