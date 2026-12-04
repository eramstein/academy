import { getRandomFromArray } from '@/lib/_utils/random';
import { loadFlavorTemplates } from '../flavor-templates';
import {
  MATCH_SCORE_THRESHOLD,
  eligibleFlavorPool,
  findBestFlavor,
  maxFlavorMatchScore,
  passesMatchThreshold,
  rankBestFlavor,
  requiredMatchScore,
} from './match';
import type { FlavorTemplate, GameplayTemplate } from './types';
import { getUsedFlavorImageNames, markFlavorUsed } from './used-flavors';

export interface UsedFlavorsBatch {
  names: Set<string>;
  images: Set<string>;
}

/** Progressive hooks while resolving flavor from the catalog. */
export type FlavorResolveProgress =
  | { stage: 'reuse'; flavor: FlavorTemplate }
  | { stage: 'fallback'; flavor: FlavorTemplate };

export interface ResolveFlavorOptions {
  batch?: UsedFlavorsBatch;
  onProgress?: (event: FlavorResolveProgress) => void;
}

const LOG_PREFIX = '[flavor-resolve]';

function excludeUsed(
  templates: FlavorTemplate[],
  usedImageNames: Set<string>,
  batch?: UsedFlavorsBatch
): FlavorTemplate[] {
  return templates.filter((template) => {
    if (usedImageNames.has(template.imageName)) return false;
    if (batch?.images.has(template.imageName)) return false;
    if (batch?.names.has(template.name)) return false;
    return true;
  });
}

function catalogFallback(
  unused: FlavorTemplate[],
  all: FlavorTemplate[],
  gameplay: GameplayTemplate
): FlavorTemplate {
  const bestUnused = findBestFlavor(unused, gameplay);
  if (bestUnused) return bestUnused;

  const poolUnused = eligibleFlavorPool(unused, gameplay);
  if (poolUnused.length) return getRandomFromArray(poolUnused);

  const poolAll = eligibleFlavorPool(all, gameplay);
  if (poolAll.length) return getRandomFromArray(poolAll);

  throw new Error('No flavor templates available');
}

/**
 * Match an unused catalog flavor, or fall back to the best available catalog entry.
 * Always marks the returned flavor as used in IndexedDB.
 */
export async function resolveFlavorTemplate(
  gameplay: GameplayTemplate,
  batchOrOptions?: UsedFlavorsBatch | ResolveFlavorOptions
): Promise<FlavorTemplate> {
  const options = normalizeResolveOptions(batchOrOptions);
  const { batch, onProgress } = options;

  const all = loadFlavorTemplates();
  const usedImageNames = await getUsedFlavorImageNames();
  const unused = excludeUsed(all, usedImageNames, batch);
  const ranked = rankBestFlavor(unused, gameplay);
  const maxScore = maxFlavorMatchScore(gameplay);
  const requiredScore = requiredMatchScore(gameplay);
  const passesThreshold = !!ranked && passesMatchThreshold(ranked.score, gameplay);

  console.log(LOG_PREFIX, 'Gameplay query', {
    cardType: gameplay.cardType,
    colors: gameplay.colors,
    powerLevel: gameplay.powerLevel,
    keywords: gameplay.keywords ?? [],
    unitTypes: gameplay.unitTypes ?? [],
    actions: gameplay.actions ?? [],
  });
  console.log(LOG_PREFIX, 'Catalog pool', {
    total: all.length,
    unused: unused.length,
    usedInDb: usedImageNames.size,
    batchBlocked: (batch?.images.size ?? 0) + (batch?.names.size ?? 0),
    thresholdRatio: MATCH_SCORE_THRESHOLD,
    requiredScore,
    maxScore,
  });

  if (ranked) {
    console.log(LOG_PREFIX, 'Best unused candidate', {
      name: ranked.template.name,
      imageName: ranked.template.imageName,
      score: ranked.score,
      maxScore: ranked.maxScore,
      ratio: ranked.ratio,
      thresholdRatio: MATCH_SCORE_THRESHOLD,
      requiredScore,
      passesThreshold,
      breakdown: ranked.breakdown,
      candidate: {
        colors: ranked.template.colors,
        unitSize: ranked.template.unitSize,
        keywords: ranked.template.keywords,
        unitTypes: ranked.template.unitTypes ?? [],
        actions: ranked.template.actions ?? [],
      },
    });
  } else {
    console.log(LOG_PREFIX, 'No unused candidates in pool');
  }

  let flavor: FlavorTemplate | null = passesThreshold && ranked ? ranked.template : null;
  let decision: 'reuse' | 'fallback' = flavor ? 'reuse' : 'fallback';

  if (flavor) {
    console.log(LOG_PREFIX, 'Decision: REUSE existing template (ratio >= threshold)', {
      name: flavor.name,
      score: ranked!.score,
      maxScore: ranked!.maxScore,
      ratio: ranked!.ratio,
      thresholdRatio: MATCH_SCORE_THRESHOLD,
    });
    onProgress?.({ stage: 'reuse', flavor });
  } else {
    console.log(LOG_PREFIX, 'Decision: FALLBACK (catalog only)', {
      bestScore: ranked?.score ?? null,
      bestRatio: ranked?.ratio ?? null,
      thresholdRatio: MATCH_SCORE_THRESHOLD,
      requiredScore,
    });
    flavor = catalogFallback(unused, all, gameplay);
    decision = 'fallback';
    console.log(LOG_PREFIX, 'Using catalog fallback', {
      name: flavor.name,
      imageName: flavor.imageName,
    });
    onProgress?.({ stage: 'fallback', flavor });
  }

  console.log(LOG_PREFIX, 'Resolved', {
    decision,
    name: flavor.name,
    imageName: flavor.imageName,
  });

  await markFlavorUsed(flavor.imageName, flavor.name);
  return flavor;
}

function normalizeResolveOptions(
  batchOrOptions?: UsedFlavorsBatch | ResolveFlavorOptions
): ResolveFlavorOptions {
  if (!batchOrOptions) return {};
  if ('names' in batchOrOptions && 'images' in batchOrOptions) {
    return { batch: batchOrOptions };
  }
  return batchOrOptions;
}
