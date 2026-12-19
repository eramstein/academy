<script lang="ts">
  import { gs } from '@lib/_state';
  import { getAssetPath, getCardImagePath } from '@lib/_utils/asset-paths';
  import { resumeBattleAfterLegendaryIntro } from '@/lib/battle/init';
  import OrnateButton from '@/lib/ui/OrnateButton.svelte';

  const quests = $derived(gs.ongoingBattle?.legendaryQuests ?? []);
  const tablePath = getAssetPath('images/ui/backgrounds/table.jpg');
  const parchmentPath = getAssetPath('images/ui/backgrounds/parchment.png');
</script>

{#if quests.length > 0}
  <div class="overlay" role="presentation">
    <div
      class="frame"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legendary-quest-title"
      style="--table: url('{tablePath}'); --parchment: url('{parchmentPath}')"
    >
      <div class="panel">
        <p id="legendary-quest-title" class="title">Legendary quest</p>
        {#each quests as offer (offer.cardName + offer.prompt)}
          <div class="offer">
            <img
              class="card-art"
              src={getCardImagePath(offer.card.imageFileName)}
              alt={offer.card.name}
            />
            <p class="prompt">{offer.prompt}</p>
          </div>
        {/each}
      </div>
      <footer class="actions">
        <OrnateButton onclick={resumeBattleAfterLegendaryIntro}>Begin the match</OrnateButton>
      </footer>
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0, 0, 0, 0.72);
    box-sizing: border-box;
  }

  .frame {
    position: relative;
    width: min(360px, 100%);
    max-height: 92vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 10px 10px 8px;
    background: var(--color-wood) var(--table) center / cover;
    border: 2px solid var(--color-deep-brown);
    border-radius: 4px;
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.55);
    box-sizing: border-box;
  }

  .panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.85rem;
    background: var(--color-parchment) var(--parchment) center / cover;
    background-blend-mode: multiply;
    color: var(--color-ink);
    padding: 18px 22px 20px;
    box-sizing: border-box;
    font-family: var(--font-narrative);
    border-radius: 3px;
  }

  .title {
    margin: 0;
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-align: center;
    color: var(--color-ink);
  }

  .offer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
  }

  .card-art {
    display: block;
    width: min(240px, 100%);
    height: auto;
    object-fit: cover;
    border: 2px solid var(--color-brown-border);
    border-radius: 6px;
    box-shadow: 0 6px 18px rgba(44, 37, 29, 0.35);
  }

  .prompt {
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.7;
    text-align: center;
    color: var(--color-ink);
  }

  .actions {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 3.2rem;
    padding: 10px 8px 4px;
  }
</style>
