<script lang="ts">
  import { getUiIconPath, isPaintedUiIcon } from '@/lib/_utils/asset-paths';

  let { name, tone = 'brass' }: { name: string; tone?: 'brass' | 'inherit' } = $props();

  const painted = $derived(isPaintedUiIcon(name));
  const icon = $derived(getUiIconPath(name));
</script>

<span
  class="data-icon"
  class:painted
  class:brass={tone === 'brass'}
  style="--icon: url('{icon}')"
  aria-hidden="true"
></span>

<style>
  .data-icon {
    display: block;
    width: var(--data-icon-size, 1.35rem);
    height: var(--data-icon-size, 1.35rem);
    flex-shrink: 0;
    background: currentColor;
    mask: var(--icon) center / contain no-repeat;
    -webkit-mask: var(--icon) center / contain no-repeat;
  }

  .data-icon.brass {
    color: var(--color-brass);
  }

  .data-icon.painted {
    background: var(--icon) center / contain no-repeat;
    mask: none;
    -webkit-mask: none;
  }
</style>
