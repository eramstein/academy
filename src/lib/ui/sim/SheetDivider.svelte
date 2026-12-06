<div class="divider" aria-hidden="true">
  <span class="rule"></span>
  <span class="diamond"></span>
  <span class="rule"></span>
</div>

<style>
  .divider {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 0.45rem;
    margin-bottom: var(--sheet-divider-gap, 0);
    color: var(--color-brass);
  }

  .rule {
    height: 1px;
    background: currentColor;
    opacity: 0.38;
  }

  .diamond {
    width: 7px;
    height: 7px;
    background: currentColor;
    opacity: 0.55;
    clip-path: polygon(50% 0%, 65% 35%, 100% 50%, 65% 65%, 50% 100%, 35% 65%, 0% 50%, 35% 35%);
  }
</style>
