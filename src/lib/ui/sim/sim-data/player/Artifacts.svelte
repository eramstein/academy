<script lang="ts">
  import type {
    Artifact,
    ArtifactTool,
    ArtifactTrinket,
    Attributes,
    CardCraftingSkills,
  } from '@/lib/_model';
  import { gs } from '@/lib/_state/main.svelte';
  import { getColorIconPath, getUiIconPath } from '@/lib/_utils/asset-paths';
  import { getArtifactPieceCosts, type ArtifactPieceCostView } from '@/lib/sim/actions';
  import {
    canChangeEquippedArtifacts,
    daysUntilArtifactEquipAvailable,
    getLoadedArtifact,
    isArtifactEquipped,
    toggleEquippedArtifact,
  } from '@/lib/sim/artifacts';
  import DataIcon from '@/lib/ui/sim/DataIcon.svelte';
  import { titleWord } from '@/lib/ui/sim/labels';
  import ResourceIcon from '@/lib/ui/sim/ResourceIcon.svelte';
  import ArtifactThumb from './ArtifactThumb.svelte';
  import PlayerDetail from './PlayerDetail.svelte';

  let { onBack }: { onBack: () => void } = $props();

  const canEquip = $derived(canChangeEquippedArtifacts());
  const equipCooldownDays = $derived(daysUntilArtifactEquipAvailable());
  const equipCooldownLabel = $derived(
    equipCooldownDays === 0
      ? ''
      : equipCooldownDays === 1
        ? 'Equipment can be changed again tomorrow.'
        : `Equipment can be changed again in ${equipCooldownDays} days.`
  );

  type OwnedEntry = {
    artifact: ArtifactTool | ArtifactTrinket;
    kind: 'Tool' | 'Trinket';
  };

  type PatternEntry = {
    artifact: Artifact;
    kind: 'Tool' | 'Trinket';
    pieces: ArtifactPieceCostView[];
    filled: number[];
    requiredNames: string[];
  };

  const owned = $derived.by((): OwnedEntry[] => {
    const tools = (gs.player.artifacts?.tools ?? []).map((artifact) => ({
      artifact,
      kind: 'Tool' as const,
    }));
    const trinkets = (gs.player.artifacts?.trinkets ?? []).map((artifact) => ({
      artifact,
      kind: 'Trinket' as const,
    }));
    return [...tools, ...trinkets].sort((a, b) => a.artifact.name.localeCompare(b.artifact.name));
  });

  const ownedKeys = $derived(new Set(owned.map((entry) => entry.artifact.patternKey)));

  const patterns = $derived.by((): PatternEntry[] => {
    const known = [...new Set(gs.player.artifacts?.patterns ?? [])];
    return known
      .filter((key) => key && !ownedKeys.has(key))
      .flatMap((patternKey) => {
        const artifact = getLoadedArtifact(patternKey);
        if (!artifact) return [];
        return [
          {
            artifact,
            kind: artifactKind(artifact),
            pieces: getArtifactPieceCosts(artifact),
            filled: filledCounts(artifact),
            requiredNames: (artifact.requiredPatterns ?? []).map(
              (key) => getLoadedArtifact(key)?.name ?? key
            ),
          },
        ];
      })
      .sort((a, b) => a.artifact.name.localeCompare(b.artifact.name));
  });

  function artifactKind(artifact: Artifact): 'Tool' | 'Trinket' {
    return 'attributeBonuses' in artifact ? 'Trinket' : 'Tool';
  }

  function filledCounts(artifact: Artifact): number[] {
    const saved = gs.player.artifactProgress?.find((entry) => entry.key === artifact.patternKey);
    return artifact.colorCost.map((entry, index) => {
      const cell = saved?.colorCost[index];
      if (!cell || cell.color !== entry.color) return 0;
      return Math.max(0, Math.min(entry.cost, cell.cost));
    });
  }

  function effectLines(artifact: Artifact): string[] {
    if ('skillBonuses' in artifact) {
      return Object.entries((artifact as ArtifactTool).skillBonuses ?? {})
        .filter(
          (entry): entry is [keyof CardCraftingSkills, number] => typeof entry[1] === 'number'
        )
        .filter(([, value]) => value !== 0)
        .map(([key, value]) => `${value > 0 ? '+' : ''}${value} ${titleWord(key)}`);
    }
    if ('attributeBonuses' in artifact) {
      return Object.entries((artifact as ArtifactTrinket).attributeBonuses ?? {})
        .filter((entry): entry is [keyof Attributes, number] => typeof entry[1] === 'number')
        .filter(([, value]) => value !== 0)
        .map(([key, value]) => `${value > 0 ? '+' : ''}${value} ${titleWord(key)}`);
    }
    return [];
  }

  function progressLabel(filled: number[], artifact: Artifact): string {
    const need = artifact.colorCost.reduce((sum, bar) => sum + bar.cost, 0);
    const have = filled.reduce((sum, count) => sum + count, 0);
    if (need === 0 || have === 0) return '';
    return `${have}/${need} cells`;
  }
</script>

{#snippet artifactCard(
  artifact: Artifact,
  kind: 'Tool' | 'Trinket',
  opts?: {
    pieces?: ArtifactPieceCostView[];
    filled?: number[];
    requiredNames?: string[];
    pattern?: boolean;
    equippable?: boolean;
    equipLocked?: boolean;
    equipped?: boolean;
    onToggle?: () => void;
  }
)}
  {@const effects = effectLines(artifact)}
  {@const progress = opts?.filled ? progressLabel(opts.filled, artifact) : ''}
  {@const interactive = !!opts?.equippable && !opts?.equipLocked}
  <li>
    <svelte:element
      this={opts?.equippable ? 'button' : 'div'}
      type={opts?.equippable ? 'button' : undefined}
      class="card"
      class:equippable={interactive}
      class:equip-locked={opts?.equippable && opts?.equipLocked}
      class:equipped={opts?.equipped}
      aria-pressed={opts?.equippable ? !!opts.equipped : undefined}
      disabled={opts?.equippable && opts?.equipLocked ? true : undefined}
      title={opts?.equippable && opts?.equipLocked ? equipCooldownLabel : undefined}
      onclick={interactive ? opts.onToggle : undefined}
    >
      <ArtifactThumb
        patternKey={artifact.patternKey}
        image={artifact.image}
        size="md"
        muted={opts?.pattern}
        selected={opts?.equipped}
      />
      <div class="copy">
        <div class="headline">
          <span class="name">{artifact.name}</span>
          <span class="kind">{opts?.pattern ? 'Pattern' : kind}</span>
          {#if opts?.equipped}
            <span class="equipped-label">Equipped</span>
          {/if}
        </div>
        {#if artifact.description}
          <p class="desc">{artifact.description}</p>
        {/if}
        {#if effects.length > 0}
          <p class="effects">{effects.join(' · ')}</p>
        {/if}
        {#if opts?.pattern && artifact.colorCost.length > 0}
          <ul class="colors">
            {#each artifact.colorCost as bar, index (`${bar.color}-${index}`)}
              {@const filled = opts?.filled?.[index] ?? 0}
              <li class="color">
                <img src={getColorIconPath(bar.color)} alt="" />
                <span>{filled}/{bar.cost}</span>
              </li>
            {/each}
          </ul>
        {/if}
        {#if opts?.pieces && opts.pieces.length > 0}
          <ul class="pieces">
            {#each opts.pieces as piece (piece.name)}
              <li class="piece" class:short={!piece.enough}>
                <span class="piece-name">{piece.name}</span>
                <span class="piece-alts">
                  {#each piece.alternatives as alt, altIndex (altIndex)}
                    {#if altIndex > 0}
                      <span class="or">or</span>
                    {/if}
                    <span class="alt" class:short={!alt.enough}>
                      {#each alt.lines as line, lineIndex (line.key)}
                        {#if lineIndex > 0}<span class="plus">+</span>{/if}
                        <span class="cost" class:short={!line.enough}>
                          {#if line.key === 'gold'}
                            <img src={getUiIconPath('coin')} alt="" />
                          {:else}
                            <span class="cost-icon">
                              <ResourceIcon type={line.key} />
                            </span>
                          {/if}
                          <span class="cost-amount">{line.need}</span>
                        </span>
                      {/each}
                    </span>
                  {/each}
                </span>
              </li>
            {/each}
          </ul>
        {/if}
        {#if opts?.requiredNames && opts.requiredNames.length > 0}
          <p class="meta">Requires {opts.requiredNames.join(', ')}</p>
        {/if}
        {#if progress}
          <p class="meta">In progress · {progress}</p>
        {/if}
      </div>
    </svelte:element>
  </li>
{/snippet}

<PlayerDetail title="Artifacts" {onBack}>
  <section class="section">
    <h3>
      <DataIcon name="spiral" />
      Owned
    </h3>
    {#if owned.length === 0}
      <p class="empty">None yet.</p>
    {:else}
      {#if equipCooldownLabel}
        <p class="cooldown">{equipCooldownLabel}</p>
      {/if}
      <ul class="cards">
        {#each owned as entry, index (`owned-${entry.artifact.patternKey}-${index}`)}
          {@const equipped = isArtifactEquipped(entry.artifact, entry.kind)}
          {@render artifactCard(entry.artifact, entry.kind, {
            equippable: true,
            equipLocked: !canEquip,
            equipped,
            onToggle: () => toggleEquippedArtifact(entry.artifact, entry.kind),
          })}
        {/each}
      </ul>
    {/if}
  </section>

  <section class="section">
    <h3>
      <DataIcon name="book" />
      Patterns
    </h3>
    {#if patterns.length === 0}
      <p class="empty">No uncrafted patterns.</p>
    {:else}
      <ul class="cards">
        {#each patterns as entry (entry.artifact.patternKey)}
          {@render artifactCard(entry.artifact, entry.kind, {
            pieces: entry.pieces,
            filled: entry.filled,
            requiredNames: entry.requiredNames,
            pattern: true,
          })}
        {/each}
      </ul>
    {/if}
  </section>
</PlayerDetail>

<style>
  .section {
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }

  .section + .section {
    margin-top: 1.25rem;
  }

  h3 {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    margin: 0;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-brass);
    --data-icon-size: 1.15rem;
  }

  .empty {
    margin: 0;
    font-size: 0.92rem;
    color: var(--color-muted-label);
  }

  .cooldown {
    margin: 0;
    font-size: 0.88rem;
    line-height: 1.45;
    color: var(--color-muted-label);
  }

  .cards {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
  }

  .card {
    display: grid;
    grid-template-columns: 4.5rem minmax(0, 1fr);
    gap: 0.75rem;
    align-items: start;
    width: 100%;
    margin: 0;
    padding: 0.45rem 0.5rem;
    box-sizing: border-box;
    text-align: left;
    font: inherit;
    color: inherit;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 4px;
  }

  .card.equippable {
    cursor: pointer;
  }

  .card.equippable:hover {
    background: var(--color-data-hover);
  }

  .card.equip-locked {
    cursor: not-allowed;
    opacity: 0.72;
  }

  .card.equipped {
    border-color: rgba(191, 161, 74, 0.55);
    background: rgba(26, 36, 51, 0.65);
  }

  .card.equippable:focus-visible {
    outline: 1px solid var(--color-golden);
    outline-offset: 2px;
  }

  .copy {
    display: flex;
    flex-direction: column;
    gap: 0.28rem;
    min-width: 0;
  }

  .headline {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.45rem 0.65rem;
  }

  .name {
    color: var(--color-cream);
    font-size: 1.02rem;
  }

  .kind {
    font-size: 0.66rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-muted-label);
  }

  .equipped-label {
    font-size: 0.66rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-golden);
  }

  .desc,
  .meta {
    margin: 0;
    font-size: 0.88rem;
    line-height: 1.45;
    color: var(--color-muted-label);
  }

  .effects {
    margin: 0;
    font-size: 0.92rem;
    color: var(--color-golden);
  }

  .colors,
  .pieces {
    margin: 0.1rem 0 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem 0.85rem;
  }

  .pieces {
    flex-direction: column;
    gap: 0.35rem;
  }

  .color,
  .cost,
  .piece,
  .alt {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.88rem;
    color: var(--color-cream);
  }

  .piece {
    flex-wrap: wrap;
    align-items: baseline;
  }

  .piece-name {
    min-width: 4.5rem;
    color: var(--color-muted-label);
    font-size: 0.78rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .piece-alts {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem 0.45rem;
  }

  .or,
  .plus {
    color: var(--color-muted-label);
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .color img,
  .cost img,
  .cost-icon {
    width: 1.15rem;
    height: 1.15rem;
    object-fit: contain;
  }

  .cost-icon {
    display: block;
    flex-shrink: 0;
  }

  .cost-amount {
    color: var(--color-muted-label);
    font-variant-numeric: tabular-nums;
  }

  .piece.short .piece-name,
  .alt.short,
  .cost.short,
  .cost.short .cost-amount {
    color: #c9897a;
  }
</style>
