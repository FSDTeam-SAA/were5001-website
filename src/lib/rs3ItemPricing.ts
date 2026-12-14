/**
 * Server-side RS3 item pricing: USD price = item value (millions of gp) x USD per million.
 *
 * Only import this from server code (route handlers, server components). The rate comes from
 * a non-public env var so a future admin panel or backend can replace `getRs3ItemsUsdPerM`
 * without touching the client.
 */
import { RS3_ITEM_CONFIG } from "@/features/Items/data/itemsData";
import type { GameItem } from "@/features/Items/types";

export const DEFAULT_RS3_ITEMS_USD_PER_M = 0.2;

/** USD per million gp for RS3 items (env RS3_ITEMS_USD_PER_M, default 0.20). */
export function getRs3ItemsUsdPerM(): number {
  const raw = process.env.RS3_ITEMS_USD_PER_M;
  if (raw === undefined || raw.trim() === "") return DEFAULT_RS3_ITEMS_USD_PER_M;
  const rate = Number(raw);
  return Number.isFinite(rate) && rate > 0 ? rate : DEFAULT_RS3_ITEMS_USD_PER_M;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** RS3 items with `price` computed from `millions` and the current rate. */
export function priceRs3Items(): GameItem[] {
  const ratePerM = getRs3ItemsUsdPerM();
  return RS3_ITEM_CONFIG.map((item) => ({
    ...item,
    ratePerM,
    price:
      Number.isFinite(item.millions) && item.millions > 0
        ? round2(item.millions * ratePerM)
        : 0,
  }));
}
