import {
  ActionType,
  EventEffectType,
  PossessionType,
  ResourceType,
  SubscriptionType,
} from '@/lib/_model/enums-sim';
import type { Action } from '@/lib/_model/model-sim';
import { gs } from '@/lib/_state';
import { applyEffect } from '@/lib/sim/effects';
import { addPossession } from '@/lib/sim/effects/possessions';
import { narrateTransaction } from '../narration';

export enum TransactionType {
  Subscription = 'subscription',
  Purchase = 'purchase',
}

export interface TransactionParameters {
  cost: number;
  transactionType: TransactionType;
  items?: {
    resources?: Partial<Record<ResourceType, number>>;
    possessions?: Partial<Record<PossessionType, string>>;
  };
}

export interface ShopPossession {
  type: PossessionType;
  name: string;
  price: number;
  count: number;
}

const MATERIAL_SHOP_PLACE_KEY = 'metarials-shop';
const MATERIAL_SHOP_DISCOUNT = 0.9;

function shopDiscountMultiplier(): number {
  const placeKey = gs.player.placeKey;
  const discountActive =
    placeKey === MATERIAL_SHOP_PLACE_KEY &&
    (gs.player.subscriptions[SubscriptionType.MaterialShop] ?? 0) > 0;
  return discountActive ? MATERIAL_SHOP_DISCOUNT : 1;
}

/** Current place stock; MaterialShop subscription only discounts the materials shop. */
export function getShopPrices(): Partial<Record<ResourceType, { price: number; count: number }>> {
  const placeKey = gs.player.placeKey;
  const resources = gs.places[placeKey]?.itemsOnSale?.resources ?? {};
  const multiplier = shopDiscountMultiplier();
  const priced: Partial<Record<ResourceType, { price: number; count: number }>> = {};
  for (const [type, item] of Object.entries(resources) as [
    ResourceType,
    { price: number; count: number },
  ][]) {
    priced[type] = {
      price: Math.floor(item.price * multiplier),
      count: item.count,
    };
  }
  return priced;
}

export function getShopPossessions(): ShopPossession[] {
  const possessions = gs.places[gs.player.placeKey]?.itemsOnSale?.possessions ?? [];
  const multiplier = shopDiscountMultiplier();
  return possessions.map((item) => ({
    type: item.type,
    name: item.name,
    price: Math.floor(item.price * multiplier),
    count: item.count,
  }));
}

function getPurchaseCost(parameters: TransactionParameters): number {
  const prices = getShopPrices();
  let cost = 0;
  for (const [type, count] of Object.entries(parameters.items?.resources ?? {})) {
    const amount = count ?? 0;
    if (amount <= 0) continue;
    cost += (prices[type as ResourceType]?.price ?? 0) * amount;
  }
  const shopPossessions = getShopPossessions();
  for (const [type, name] of Object.entries(parameters.items?.possessions ?? {})) {
    if (typeof name !== 'string' || !name.trim()) continue;
    const stockItem = shopPossessions.find(
      (item) => item.type === type && item.name === name.trim()
    );
    cost += stockItem?.price ?? 0;
  }
  return cost;
}

function isShopPurchase(parameters: TransactionParameters): boolean {
  const sale = gs.places[gs.player.placeKey]?.itemsOnSale;
  if (parameters.transactionType !== TransactionType.Purchase || !sale) return false;
  const resourceMatch = Object.entries(parameters.items?.resources ?? {}).some(
    ([type, count]) => (count ?? 0) > 0 && !!sale.resources?.[type as ResourceType]
  );
  const possessionMatch = Object.entries(parameters.items?.possessions ?? {}).some(
    ([type, name]) =>
      typeof name === 'string' &&
      !!sale.possessions?.some((item) => item.type === type && item.name === name.trim())
  );
  return resourceMatch || possessionMatch;
}

function shopPurchaseError(parameters: TransactionParameters): string {
  const sale = gs.places[gs.player.placeKey]?.itemsOnSale;
  if (!sale) return '';
  for (const [type, count] of Object.entries(parameters.items?.resources ?? {})) {
    const amount = count ?? 0;
    if (amount <= 0) continue;
    const stock = sale.resources?.[type as ResourceType];
    if (stock && amount > stock.count) {
      return 'The shop does not have that many ' + type.replace(/_/g, ' ') + '.';
    }
  }
  for (const [type, name] of Object.entries(parameters.items?.possessions ?? {})) {
    if (typeof name !== 'string' || !name.trim()) continue;
    const stockItem = sale.possessions?.find(
      (item) => item.type === type && item.name === name.trim()
    );
    if (stockItem && stockItem.count < 1) {
      return stockItem.name + ' is out of stock.';
    }
  }
  return '';
}

export function transaction(parameters: TransactionParameters): string {
  const buyingFromShop = isShopPurchase(parameters);
  if (buyingFromShop) {
    const stockError = shopPurchaseError(parameters);
    if (stockError) return stockError;
  }
  const cost = buyingFromShop ? getPurchaseCost(parameters) : parameters.cost;
  if (cost > gs.player.gold) {
    return 'You only have ' + gs.player.gold + ' gold, but the cost is ' + cost + '.';
  }
  gs.player.gold -= cost;
  if (parameters.transactionType === TransactionType.Subscription) {
    applyEffect({
      type: EventEffectType.Subscribe,
      parameters: parameters,
    });
    return '';
  }
  if (parameters.items?.resources) {
    const shopStock = gs.places[gs.player.placeKey]?.itemsOnSale?.resources;
    for (const [type, count] of Object.entries(parameters.items.resources)) {
      const resourceType = type as ResourceType;
      const amount = count ?? 0;
      if (amount <= 0) continue;
      gs.player.resources[resourceType] = (gs.player.resources[resourceType] ?? 0) + amount;
      const stockItem = shopStock?.[resourceType];
      if (stockItem) {
        stockItem.count = Math.max(0, stockItem.count - amount);
      }
    }
  }
  if (parameters.items?.possessions) {
    const shopPossessions = gs.places[gs.player.placeKey]?.itemsOnSale?.possessions;
    for (const [type, name] of Object.entries(parameters.items.possessions)) {
      if (typeof name !== 'string' || !name.trim()) continue;
      const possessionName = name.trim();
      // Grant without applyEffect so purchase narration stays on narrateTransaction.
      addPossession({
        type: type as PossessionType,
        name: possessionName,
        description: possessionName,
      });
      const stockItem = shopPossessions?.find(
        (item) => item.type === type && item.name === possessionName
      );
      if (stockItem) {
        stockItem.count = Math.max(0, stockItem.count - 1);
      }
    }
  }
  narrateTransaction({ ...parameters, cost });
  return '';
}

export function getShopActions(): Action[] {
  const itemsOnSale = gs.places[gs.player.placeKey].itemsOnSale;
  if (!itemsOnSale) {
    return [];
  }
  return [
    {
      label: 'Shop',
      actionType: ActionType.Transaction,
      isLongAction: true,
      actionParameters: {
        cost: 0,
        transactionType: TransactionType.Purchase,
      },
    },
  ];
}
