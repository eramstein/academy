<script lang="ts">
  import type { Character } from '@/lib/_model';
  import { gs } from '@/lib/_state/main.svelte';
  import { getUiIconPath } from '@/lib/_utils/asset-paths';
  import CharacterPortrait from '../characters/CharacterPortrait.svelte';
  import { characterName } from '../names';

  const season = $derived(gs.league.season);
  const rankings = $derived(
    [...gs.league.rankings].sort(
      (a, b) => b.points - a.points || a.characterKey.localeCompare(b.characterKey)
    )
  );
  /** Competition ranking: ties share a place; next place skips (1, 1, 3). */
  const displayRanks = $derived.by(() => {
    const ranks: number[] = [];
    for (let i = 0; i < rankings.length; i++) {
      if (i > 0 && rankings[i].points === rankings[i - 1].points) {
        ranks.push(ranks[i - 1]);
      } else {
        ranks.push(i + 1);
      }
    }
    return ranks;
  });
  const trophyIcon = getUiIconPath('trophy');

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

  function characterForKey(key: string): Character | undefined {
    if (key === gs.player.key) return gs.player;
    return gs.characters[key];
  }
</script>

<div class="league">
  <header class="mast">
    <span class="title-icon" style="--icon: url('{trophyIcon}')" aria-hidden="true"></span>
    <div class="title-block">
      <h3 class="title">League standings</h3>
      {#if season > 0}
        <p class="season">Season {roman(season)}</p>
      {:else}
        <p class="season">Awaiting first season</p>
      {/if}
    </div>
  </header>

  {#if rankings.length === 0}
    <p class="empty">No rankings yet.</p>
  {:else}
    <div class="standings" role="table" aria-label="League standings">
      <div class="cols" role="row">
        <span class="col-rank" role="columnheader">Rank</span>
        <span class="col-player" role="columnheader">Player</span>
        <span class="col-wins" role="columnheader">Victories</span>
      </div>

      <ol class="rankings">
        {#each rankings as entry, i (entry.characterKey)}
          {@const rank = displayRanks[i]}
          {@const isLeader = rank === 1}
          {@const isPlayer = entry.characterKey === gs.player.key}
          {@const character = characterForKey(entry.characterKey)}
          <li
            class="ranking"
            class:alt={i % 2 === 1}
            class:player={isPlayer}
            role="row"
          >
            <span class="rank" role="cell">
              {#if isLeader}
                <span
                  class="rank-trophy"
                  style="--icon: url('{trophyIcon}')"
                  aria-label="Rank 1"
                ></span>
              {:else}
                {rank}
              {/if}
            </span>

            <span class="player-cell" role="cell">
              <span class="portrait-frame" class:player-portrait={isPlayer} aria-hidden="true">
                {#if character}
                  <CharacterPortrait {character} zoom={1.25} />
                {:else}
                  <span class="portrait-fallback"></span>
                {/if}
              </span>
              <span class="player-meta">
                <span class="name">{characterName(entry.characterKey)}</span>
                {#if isPlayer}
                  <span class="you">You</span>
                {/if}
              </span>
            </span>

            <span class="points" role="cell">{entry.points}</span>
          </li>
        {/each}
      </ol>
    </div>
  {/if}
</div>

<style>
  .league {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    color: var(--color-cream);
    font-family: var(--font-narrative);
    padding: 0.35rem 0.35rem 0.25rem;
  }

  .mast {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
  }

  .title-icon {
    display: block;
    width: 1.35rem;
    height: 1.35rem;
    margin-top: 0.12rem;
    flex-shrink: 0;
    background: var(--icon) center / contain no-repeat;
  }

  .title-block {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 0;
  }

  .title {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--color-cream);
    line-height: 1.2;
  }

  .season {
    margin: 0;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-muted-label);
  }

  .empty {
    margin: 0;
    font-size: 0.95rem;
    color: var(--color-muted-label);
  }

  .standings {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .cols {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr) 4.5rem;
    align-items: center;
    gap: 0.65rem;
    padding: 0 0.55rem 0.2rem;
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-muted-label);
  }

  .col-wins {
    text-align: right;
  }

  .rankings {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.28rem;
  }

  .ranking {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr) 4.5rem;
    align-items: center;
    gap: 0.65rem;
    padding: 0.4rem 0.55rem;
    border-radius: 5px;
    border: 1px solid transparent;
    background: color-mix(in srgb, var(--color-data-hover) 55%, transparent);
  }

  .ranking.alt {
    background: color-mix(in srgb, var(--color-data-active) 70%, transparent);
  }

  .ranking.player {
    background: color-mix(in srgb, var(--color-golden) 16%, var(--color-data-hover));
    border-color: var(--color-golden);
  }

  .rank {
    display: grid;
    place-items: center;
    color: var(--color-muted-label);
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;
  }

  .rank-trophy {
    display: block;
    width: 1.15rem;
    height: 1.15rem;
    background: var(--icon) center / contain no-repeat;
  }

  .player-cell {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    min-width: 0;
  }

  .portrait-frame {
    flex: 0 0 2.15rem;
    width: 2.15rem;
    height: 2.15rem;
    overflow: hidden;
    border-radius: 4px;
    border: 1px solid color-mix(in srgb, var(--color-brass) 70%, transparent);
    background: var(--color-data-active);
  }

  .portrait-frame.player-portrait {
    border-color: var(--color-golden);
  }

  .portrait-frame :global(.character-portrait) {
    border-radius: 0;
  }

  .portrait-fallback {
    display: block;
    width: 100%;
    height: 100%;
    background: color-mix(in srgb, var(--color-brass) 35%, var(--color-data));
  }

  .player-meta {
    display: flex;
    flex-direction: column;
    gap: 0.05rem;
    min-width: 0;
  }

  .name {
    color: var(--color-cream);
    font-size: 0.95rem;
    line-height: 1.25;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .you {
    color: var(--color-muted-label);
    font-size: 0.7rem;
    letter-spacing: 0.04em;
    line-height: 1.2;
  }

  .points {
    text-align: right;
    color: var(--color-cream);
    font-size: 1.2rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }

  .ranking.player .rank,
  .ranking.player .name {
    color: var(--color-golden);
  }

  .ranking.player .points {
    color: var(--color-cream);
  }
</style>
