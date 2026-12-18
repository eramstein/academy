# Event: Farid's Exhibition, Offscreen

**NPC:** farid
**Event ID:** `farid_exhibition_offscreen`
**Trigger:** Day 41 or later, evening; `farid_a_very_educational_match` has not occurred; `farid_showcase_won` has not occurred; `farid_showcase_impressed` has not occurred; `farid_showcase_failed` has not occurred.
**Silent:** true.

## Effects

- Add story tag `farid_showcase_resolved`

When: farid_deck_building is at least 6

- Add story tag `farid_showcase_won`
- Level up Farid by 1.
- Add lore `farid_lore_exhibition_won`: "Have you heard how Farid's exhibition match went? He beat the visiting student with that rather peculiar deck of his. Apparently his opponent spent quite a while afterwards asking him how it worked."

When: farid_deck_building is at least 3
When: farid_deck_building is less than 6

- Add story tag `farid_showcase_impressed`
- Add lore `farid_lore_exhibition_impressed`: "Farid nearly beat the visiting student in their exhibition match. He lost in the end, but some of his combinations made quite an impression. Apparently the two of them had plenty to discuss afterwards."

When: farid_deck_building is less than 3

- Add story tag `farid_showcase_failed`
- Add lore `farid_lore_exhibition_failed`: "The visiting student beat Farid rather convincingly in their exhibition. It seems Farid's new deck produced a few more unforeseen consequences than he'd bargained for. I shouldn't be surprised if he's already working on a rematch."
