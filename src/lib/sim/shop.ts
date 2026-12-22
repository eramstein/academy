import { PLACES } from '@/data/sim/places';
import type { Place } from '@/lib/_model';
import type { ResourceType } from '@/lib/_model/enums-sim';
import { gs } from '@/lib/_state';

const RESTOCK_INTERVAL_DAYS = 7;

export function shopWeek(day: number): number {
  return Math.floor((Math.max(1, day) - 1) / RESTOCK_INTERVAL_DAYS);
}

function catalogStock(placeKey: string): Place['itemsOnSale'] | undefined {
  return PLACES[placeKey]?.itemsOnSale;
}

/** Copy catalog shop stock onto runtime places so purchases never mutate authored data. */
export function initShopStock(): void {
  for (const place of Object.values(gs.places)) {
    const stock = catalogStock(place.key);
    if (!stock) continue;
    place.itemsOnSale = structuredClone(stock);
  }
  gs.time.shopRestockWeek = shopWeek(gs.time.day);
}

/** Fill missing shop stock on older saves without resetting remaining counts. */
export function ensureShopStock(): void {
  for (const place of Object.values(gs.places)) {
    const stock = catalogStock(place.key);
    if (!stock) continue;
    if (!place.itemsOnSale) {
      place.itemsOnSale = structuredClone(stock);
      continue;
    }
    if (stock.resources) {
      place.itemsOnSale.resources ??= {};
      for (const [type, item] of Object.entries(stock.resources) as [
        ResourceType,
        { price: number; count: number } | undefined,
      ][]) {
        if (!item) continue;
        if (!place.itemsOnSale.resources[type]) {
          place.itemsOnSale.resources[type] = { ...item };
        }
      }
    }
    if (stock.possessions) {
      place.itemsOnSale.possessions ??= [];
      for (const item of stock.possessions) {
        const exists = place.itemsOnSale.possessions.some(
          (owned) => owned.type === item.type && owned.name === item.name
        );
        if (!exists) {
          place.itemsOnSale.possessions.push({ ...item });
        }
      }
    }
  }
  if (typeof gs.time.shopRestockWeek !== 'number') {
    gs.time.shopRestockWeek = shopWeek(gs.time.day);
  }
}

export function restockShops(): void {
  initShopStock();
}

export function maybeRestockShops(): void {
  const week = shopWeek(gs.time.day);
  if (typeof gs.time.shopRestockWeek !== 'number') {
    gs.time.shopRestockWeek = week;
    return;
  }
  if (week > gs.time.shopRestockWeek) {
    restockShops();
  }
}
