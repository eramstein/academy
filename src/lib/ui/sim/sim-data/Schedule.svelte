<script lang="ts">
  import {
    ActivityType,
    ClassType,
    DayPeriod,
    isClassActivity,
    type Character,
    type ScheduledActivity,
  } from '@/lib/_model';
  import { gs } from '@/lib/_state/main.svelte';
  import { getUiIconPath } from '@/lib/_utils/asset-paths';
  import { titleWord } from '../labels';
  import { placeName } from '../names';
  import { periodIconPath } from '../period-icon';

  const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const periods = [DayPeriod.Morning, DayPeriod.Afternoon, DayPeriod.Evening];

  type SlotWhen = 'past' | 'now' | 'future';
  type ActivityTone =
    | 'artificery'
    | 'enchanting'
    | 'social'
    | 'date'
    | 'study'
    | 'work'
    | 'training'
    | 'ceremony'
    | 'event';

  const TONE_ORDER: ActivityTone[] = [
    'artificery',
    'enchanting',
    'social',
    'date',
    'study',
    'work',
    'training',
    'ceremony',
    'event',
  ];

  const TONE_LABEL: Record<ActivityTone, string> = {
    artificery: 'Artificery',
    enchanting: 'Enchanting',
    social: 'Social',
    date: 'Date',
    study: 'Study',
    work: 'Work',
    training: 'Training',
    ceremony: 'Ceremony',
    event: 'Event',
  };

  /** Weeks relative to the current game week's Monday. */
  let weekOffset = $state(0);

  /** Monday of the week containing `day` (day 1 = Monday). */
  function mondayOfWeek(day: number): number {
    const dow = ((day % 7) + 7) % 7; // 0=Sun, 1=Mon, … 6=Sat
    return dow === 0 ? day - 6 : day - (dow - 1);
  }

  function roman(value: number): string {
    if (value < 1 || value > 40) return String(value);
    const digits: [number, string][] = [
      [10, 'X'],
      [9, 'IX'],
      [5, 'V'],
      [4, 'IV'],
      [1, 'I'],
    ];
    let rest = value;
    let out = '';
    for (const [amount, glyph] of digits) {
      while (rest >= amount) {
        out += glyph;
        rest -= amount;
      }
    }
    return out;
  }

  function activityTitle(activity: ScheduledActivity): string {
    if (isClassActivity(activity)) return titleWord(activity.classType);
    return titleWord(activity.type);
  }

  function activityIconName(activity: ScheduledActivity): string {
    if (isClassActivity(activity)) {
      if (activity.classType === ClassType.Enchanting) return 'gem';
      if (activity.classType === ClassType.Artificery) return 'metal_bar';
      return 'book';
    }
    switch (activity.type) {
      case ActivityType.Social:
      case ActivityType.Hangout:
        return 'mug';
      case ActivityType.Date:
        return 'heart';
      case ActivityType.Study:
      case ActivityType.Exam:
        return 'book';
      case ActivityType.Work:
        return 'coin';
      case ActivityType.Training:
      case ActivityType.Sports:
      case ActivityType.Adventure:
        return 'boot';
      case ActivityType.Tournament:
      case ActivityType.LeagueCeremony:
        return 'trophy';
      case ActivityType.Event:
        return 'calendar';
      default:
        return 'star';
    }
  }

  function activityTone(activity: ScheduledActivity): ActivityTone {
    if (isClassActivity(activity)) {
      return activity.classType === ClassType.Enchanting ? 'enchanting' : 'artificery';
    }
    switch (activity.type) {
      case ActivityType.Social:
      case ActivityType.Hangout:
        return 'social';
      case ActivityType.Date:
        return 'date';
      case ActivityType.Study:
      case ActivityType.Exam:
        return 'study';
      case ActivityType.Work:
        return 'work';
      case ActivityType.Training:
      case ActivityType.Sports:
      case ActivityType.Adventure:
        return 'training';
      case ActivityType.Tournament:
      case ActivityType.LeagueCeremony:
        return 'ceremony';
      default:
        return 'event';
    }
  }

  /** Gatherings read richer than a routine class or chore. */
  function isSpecial(activity: ScheduledActivity): boolean {
    const tone = activityTone(activity);
    return tone === 'social' || tone === 'date' || tone === 'ceremony' || tone === 'event';
  }

  /** Drop a leading class name so "Artificery Classroom" reads as a room line. */
  function placeLabel(activity: ScheduledActivity): string {
    const place = placeName(activity.placeKey);
    const title = activityTitle(activity);
    const label = place.toLowerCase().startsWith(title.toLowerCase())
      ? place.slice(title.length).trim() || place
      : place;
    return label.replace(/class room/i, 'Classroom');
  }

  function participantsOf(activity: ScheduledActivity): Character[] {
    const people: Character[] = [];
    for (const key of activity.participants) {
      if (key === gs.player.key) continue;
      const character = gs.characters[key];
      if (character) people.push(character);
    }
    return people;
  }

  function companyLabel(people: Character[]): string {
    if (people.length === 0) return '';
    if (people.length === 1) return people[0].name;
    if (people.length === 2) return `${people[0].name} & ${people[1].name}`;
    return `${people.length} NPCs`;
  }

  function slotWhen(day: number, period: DayPeriod): SlotWhen {
    if (day < gs.time.day) return 'past';
    if (day > gs.time.day) return 'future';
    const delta = periods.indexOf(period) - periods.indexOf(gs.time.period);
    if (delta < 0) return 'past';
    if (delta > 0) return 'future';
    return 'now';
  }

  const weekStart = $derived(mondayOfWeek(gs.time.day) + weekOffset * 7);
  const weekEnd = $derived(weekStart + 6);
  const weekNumber = $derived(Math.floor((weekStart - 1) / 7) + 1);
  const weekDays = $derived(Array.from({ length: 7 }, (_, i) => weekStart + i));
  const canGoPrev = $derived(weekStart - 7 >= 0);

  const activityGrid = $derived(
    periods.map((period) =>
      weekDays.map((day) =>
        gs.scheduledActivities.filter(
          (activity) => activity.day === day && activity.period === period
        )
      )
    )
  );

  const legend = $derived.by(() => {
    const present = new Set<ActivityTone>();
    for (const activity of gs.scheduledActivities) {
      if (activity.day < weekStart || activity.day > weekEnd) continue;
      present.add(activityTone(activity));
    }
    return TONE_ORDER.filter((tone) => present.has(tone));
  });
</script>

<div class="schedule">
  <header class="mast">
    <div class="title-block">
      <h2 class="title">Academy Schedule</h2>
      <p class="week-label">Week {roman(weekNumber)} · Days {weekStart}–{weekEnd}</p>
    </div>

    <div class="nav">
      {#if canGoPrev}
        <button
          type="button"
          class="nav-btn nav-back"
          aria-label="Previous week"
          onclick={() => weekOffset--}
        >
          ‹
        </button>
      {/if}
      <button type="button" class="nav-btn" onclick={() => weekOffset++}>
        Next week <span aria-hidden="true">›</span>
      </button>
    </div>
  </header>

  <div class="board">
    <div class="period-gap" aria-hidden="true"></div>
    {#each periods as period (period)}
      <div class="period">
        <span class="period-icon" style="--icon: url('{periodIconPath(period)}')" aria-hidden="true"
        ></span>
        <span class="period-name">{period}</span>
      </div>
    {/each}

    {#each weekDays as day, di (day)}
      {@const isToday = day === gs.time.day}
      <section
        class="day"
        class:today={isToday}
        class:past={day < gs.time.day}
        aria-current={isToday ? 'date' : undefined}
      >
        <header class="day-head">
          <span class="dow">{dayLabels[di]}</span>
          <span class="num">{day}</span>
          {#if isToday}
            <span class="today-mark">Today</span>
          {/if}
        </header>

        {#each periods as period, pi (period)}
          {@const activities = activityGrid[pi][di]}
          {@const when = slotWhen(day, period)}
          <div class="cell" class:past={when === 'past'} class:now={when === 'now'}>
            {#if activities.length === 0}
              {#if when === 'past'}
                <span class="dash" aria-label="Nothing scheduled">—</span>
              {:else}
                <span class="free">Free time</span>
              {/if}
            {:else}
              {#each activities as activity, ai (`${day}-${period}-${ai}`)}
                {@const people = participantsOf(activity)}
                {@const company = companyLabel(people)}
                {@const special = isSpecial(activity)}
                <article
                  class="slot"
                  class:special
                  class:past={when === 'past'}
                  class:now={when === 'now'}
                  data-tone={activityTone(activity)}
                  aria-current={when === 'now' ? 'true' : undefined}
                  title="{activityTitle(activity)} — {placeName(activity.placeKey)}{company
                    ? ` · ${company}`
                    : ''}"
                >
                  <img
                    class="slot-icon"
                    src={getUiIconPath(activityIconName(activity))}
                    alt=""
                    draggable="false"
                  />
                  <div class="slot-copy">
                    <div class="slot-name">{activityTitle(activity)}</div>
                    <div class="slot-meta">
                      {#if when === 'now'}
                        <span class="now-flag">Now</span>
                      {/if}
                      <span class="place">{placeLabel(activity)}</span>
                      {#if company}
                        <span class="company">{company}</span>
                      {/if}
                    </div>
                  </div>
                </article>
              {/each}
            {/if}
          </div>
        {/each}
      </section>
    {/each}
  </div>

  {#if legend.length > 0}
    <ul class="legend">
      {#each legend as tone (tone)}
        <li class="legend-item" data-tone={tone}>
          <i aria-hidden="true"></i>
          <span>{TONE_LABEL[tone]}</span>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .schedule {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    width: 100%;
    min-width: 0;
    color: var(--color-cream);
    font-family: var(--font-narrative);
    container-type: inline-size;
  }

  .schedule,
  .nav-btn,
  .day,
  .cell,
  .slot,
  .period {
    box-sizing: border-box;
  }

  .mast {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.55rem 1rem;
    border-bottom: 1px solid color-mix(in srgb, var(--color-brass) 55%, transparent);
  }

  .title-block {
    min-width: 0;
  }

  .title {
    margin: 0;
    color: var(--color-golden);
    font-size: clamp(1.05rem, 4.2cqi, 1.28rem);
    font-weight: 600;
    letter-spacing: 0.01em;
    line-height: 1.15;
    text-shadow: 0 1px 0 rgba(0, 0, 0, 0.45);
  }

  .week-label {
    margin: 0.18rem 0 0;
    color: var(--color-muted-label);
    font-size: 0.84rem;
    letter-spacing: 0.01em;
  }

  .nav {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 0.4rem;
  }

  .nav-btn {
    height: 2rem;
    padding: 0 0.8rem;
    border: 1px solid color-mix(in srgb, var(--color-brass) 85%, var(--color-golden));
    border-radius: 5px;
    background: color-mix(in srgb, var(--color-data-active) 80%, transparent);
    color: var(--color-cream);
    font-family: inherit;
    font-size: 0.84rem;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
  }

  .nav-back {
    width: 2rem;
    padding: 0;
    font-size: 1.15rem;
  }

  .nav-btn:hover {
    border-color: var(--color-golden);
    background: var(--color-data-hover);
  }

  .nav-btn:focus-visible {
    outline: 1px solid var(--color-golden);
    outline-offset: 2px;
  }

  .board {
    display: grid;
    grid-template-columns: 3.35rem repeat(3, minmax(0, 1fr));
    column-gap: 0.38rem;
    width: 100%;
    min-width: 0;
  }

  .period {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    padding: 0.62rem 0.2rem 0.35rem;
  }

  .period-icon {
    width: 1.05rem;
    height: 1.05rem;
    background: var(--icon) center / contain no-repeat;
  }

  .period-name {
    color: var(--color-cream);
    font-size: 0.92rem;
    letter-spacing: 0.02em;
    text-transform: capitalize;
    white-space: nowrap;
  }

  .day {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    align-items: center;
    min-width: 0;
    padding: 0.48rem 0.15rem;
    border-bottom: 1px solid color-mix(in srgb, var(--color-brass) 28%, transparent);
  }

  .day.today {
    margin: 0.16rem 0;
    padding-right: 0.35rem;
    padding-left: 0.15rem;
    border-bottom-color: transparent;
    border-radius: 6px;
    background: color-mix(in srgb, var(--color-golden) 11%, transparent);
  }

  .day-head {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.02rem;
    min-width: 0;
    text-align: center;
  }

  .dow {
    color: var(--color-cream);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    line-height: 1.1;
    text-transform: uppercase;
  }

  .num {
    color: var(--color-cream);
    font-size: 1.28rem;
    font-variant-numeric: tabular-nums;
    line-height: 1.05;
  }

  .today-mark {
    margin-top: 0.08rem;
    color: var(--color-golden);
    font-size: 0.58rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    line-height: 1.2;
    text-transform: uppercase;
  }

  .day.today .dow,
  .day.today .num {
    color: var(--color-golden);
  }

  .day.past .dow,
  .day.past .num {
    color: color-mix(in srgb, var(--color-cream) 46%, transparent);
  }

  .cell {
    display: flex;
    min-width: 0;
    min-height: 2.55rem;
    flex-direction: column;
    align-items: stretch;
    justify-content: center;
    gap: 0.32rem;
  }

  .free,
  .dash {
    display: block;
    text-align: center;
  }

  .free {
    color: var(--color-muted-label);
    font-size: 0.82rem;
    font-style: italic;
  }

  .dash {
    color: color-mix(in srgb, var(--color-muted-label) 55%, transparent);
    font-size: 0.95rem;
  }

  .cell.past .dash {
    opacity: 0.8;
  }

  [data-tone='artificery'] {
    --panel: color-mix(in srgb, var(--color-wood-mid) 58%, var(--color-brass));
    --swatch: var(--color-brass);
  }

  [data-tone='enchanting'] {
    --panel: color-mix(in srgb, var(--color-blue) 22%, var(--color-data-hover));
    --swatch: color-mix(in srgb, var(--color-blue) 62%, var(--color-cream));
  }

  [data-tone='social'] {
    --panel: #453246;
    --swatch: #b08aaa;
  }

  [data-tone='date'] {
    --panel: color-mix(in srgb, var(--color-red) 24%, var(--color-ink));
    --swatch: color-mix(in srgb, var(--color-red) 58%, var(--color-cream));
  }

  [data-tone='study'] {
    --panel: color-mix(in srgb, var(--color-navy) 72%, var(--color-data-hover));
    --swatch: var(--color-muted-label);
  }

  [data-tone='work'] {
    --panel: color-mix(in srgb, var(--color-brass) 22%, var(--color-data-active));
    --swatch: var(--color-brass);
  }

  [data-tone='training'] {
    --panel: color-mix(in srgb, var(--color-green) 18%, var(--color-data-active));
    --swatch: color-mix(in srgb, var(--color-green) 68%, var(--color-cream));
  }

  [data-tone='ceremony'] {
    --panel: color-mix(in srgb, var(--color-golden) 24%, var(--color-ink));
    --swatch: var(--color-golden);
  }

  [data-tone='event'] {
    --panel: #3a3048;
    --swatch: #9a8ab8;
  }

  .slot {
    display: flex;
    align-items: center;
    gap: 0.42rem;
    min-width: 0;
    min-height: 2.55rem;
    padding: 0.38rem 0.55rem;
    border: 1px solid color-mix(in srgb, var(--color-cream) 8%, transparent);
    border-radius: 5px;
    background: var(--panel);
  }

  .slot.special {
    min-height: 2.85rem;
    padding: 0.46rem 0.6rem 0.46rem 0.7rem;
    border-color: color-mix(in srgb, var(--swatch) 42%, transparent);
    box-shadow: inset 3px 0 0 var(--swatch);
  }

  .slot.now {
    border-color: var(--color-golden);
    background: color-mix(in srgb, var(--color-golden) 18%, var(--panel));
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--color-golden) 50%, transparent);
  }

  .slot.now.special {
    box-shadow:
      inset 3px 0 0 var(--color-golden),
      0 0 0 1px color-mix(in srgb, var(--color-golden) 50%, transparent);
  }

  .slot.past {
    opacity: 0.5;
    filter: saturate(0.55);
  }

  .slot-icon {
    width: 0.95rem;
    height: 0.95rem;
    flex: 0 0 auto;
    object-fit: contain;
  }

  .slot.special .slot-icon {
    width: 1.15rem;
    height: 1.15rem;
  }

  .slot-copy {
    min-width: 0;
  }

  .slot-name {
    overflow: hidden;
    color: var(--color-cream);
    font-size: 0.9rem;
    font-weight: 600;
    line-height: 1.15;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .slot-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
    margin-top: 0.05rem;
    color: color-mix(in srgb, var(--color-cream) 62%, var(--color-muted-label));
    font-size: 0.7rem;
    font-style: italic;
    line-height: 1.2;
  }

  .place,
  .company {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .slot.now .place,
  .slot.now .now-flag {
    color: var(--color-golden);
    font-style: normal;
  }

  .now-flag {
    font-size: 0.62rem;
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0.1em;
    line-height: 1.15;
    text-transform: uppercase;
  }

  .company {
    font-style: normal;
    color: var(--color-cream);
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.35rem 1rem;
    margin: 0.55rem 0 0;
    padding: 0;
    list-style: none;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--color-muted-label);
    font-size: 0.72rem;
  }

  .legend-item i {
    width: 0.42rem;
    height: 0.42rem;
    flex: 0 0 auto;
    border-radius: 50%;
    background: var(--swatch);
  }

  @container (max-width: 560px) {
    .board {
      column-gap: 0.28rem;
    }

    .period-name {
      font-size: 0.78rem;
    }

    .period-icon {
      width: 0.85rem;
      height: 0.85rem;
    }

    .num {
      font-size: 1.05rem;
    }

    .slot {
      gap: 0.28rem;
      padding: 0.32rem 0.38rem;
    }

    .slot-name {
      font-size: 0.78rem;
    }

    .slot-meta {
      font-size: 0.66rem;
    }

    .nav-btn {
      padding: 0 0.55rem;
      font-size: 0.76rem;
    }
  }
</style>
