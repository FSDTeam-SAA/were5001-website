import { api } from "@/lib/api";

export interface ValuteConfig {
  _id: string;
  real_id: string;
  name: string;
  image: string;
  osrs_buy: number;
  osrs_sell: number;
  rs3_buy: number;
  rs3_sell: number;
  paytriot?: boolean;
  login_required?: boolean;
  buy_limit_min?: number;
  buy_limit_max?: number;
  sell_limit_min?: number;
  sell_limit_max?: number;
}

export interface BasePriceConfig {
  _id?: string;
  osrs: number;
  rs3: number;
}

export interface GoldRates {
  osrsBuy: number;
  osrsSell: number;
  rs3Buy: number;
  rs3Sell: number;
}

export const DEFAULT_GOLD_RATES: GoldRates = {
  osrsBuy: 0.22,
  osrsSell: 0.22,
  rs3Buy: 0.027,
  rs3Sell: 0.027,
};

export function formatGoldRate(rate: number, minDecimals = 2): string {
  const trimmed = rate.toFixed(4).replace(/\.?0+$/, "");
  const [, decimals = ""] = trimmed.split(".");
  if (decimals.length < minDecimals) {
    return rate.toFixed(minDecimals);
  }
  return trimmed;
}

let cachedRates: { data: GoldRates; expiresAt: number } | null = null;
let inFlightPromise: Promise<GoldRates> | null = null;
const CACHE_TTL_MS = 30_000;

function resolveGameRate(
  game: "osrs" | "rs3",
  valuteRate: number | undefined,
  baseRate: number | undefined,
  fallback: number
): number {
  const isLegacyDefaultBase =
    (game === "osrs" && baseRate === 1.8) ||
    (game === "rs3" && baseRate === 20);

  if (typeof valuteRate === "number" && valuteRate > 0) {
    // Support both direct $/M values on the USD valute (e.g. 0.031)
    // and currency multiplier mode (e.g. 1.0 * baseRate).
    if (
      valuteRate >= 0.8 &&
      valuteRate <= 1.2 &&
      typeof baseRate === "number" &&
      baseRate > 0 &&
      baseRate < 1
    ) {
      return Number((baseRate * valuteRate).toFixed(4));
    }
    return valuteRate;
  }

  if (typeof baseRate === "number" && baseRate > 0 && !isLegacyDefaultBase) {
    return baseRate;
  }

  return fallback;
}

function pickUsdValute(valutes: ValuteConfig[]): ValuteConfig | undefined {
  if (!valutes.length) return undefined;
  return (
    valutes.find((v) => v.real_id?.toLowerCase() === "usd") ||
    valutes.find((v) => v.name?.toLowerCase().includes("usd")) ||
    valutes.find((v) => v.name?.toLowerCase().includes("dollar")) ||
    valutes[0]
  );
}

export const pricingService = {
  async getGoldRates(forceRefresh = false): Promise<GoldRates> {
    if (!forceRefresh && cachedRates && Date.now() < cachedRates.expiresAt) {
      return cachedRates.data;
    }

    if (!forceRefresh && inFlightPromise) {
      return inFlightPromise;
    }

    inFlightPromise = (async () => {
      try {
        const [valutesRes, basePriceRes] = await Promise.allSettled([
          api.get<{ data?: ValuteConfig[] }>("/pricing/valutes", {
            params: { limit: 50 },
            timeout: 4000,
          }),
          api.get<{ data?: BasePriceConfig }>("/pricing/base-price", {
            timeout: 4000,
          }),
        ]);

        const valutes =
          valutesRes.status === "fulfilled" &&
          Array.isArray(valutesRes.value.data?.data)
            ? valutesRes.value.data.data
            : [];

        const basePrice =
          basePriceRes.status === "fulfilled"
            ? basePriceRes.value.data?.data
            : undefined;

        const usdValute = pickUsdValute(valutes);

        const resolved: GoldRates = {
          osrsBuy: resolveGameRate(
            "osrs",
            usdValute?.osrs_buy,
            basePrice?.osrs,
            DEFAULT_GOLD_RATES.osrsBuy
          ),
          osrsSell: resolveGameRate(
            "osrs",
            usdValute?.osrs_sell,
            basePrice?.osrs,
            DEFAULT_GOLD_RATES.osrsSell
          ),
          rs3Buy: resolveGameRate(
            "rs3",
            usdValute?.rs3_buy,
            basePrice?.rs3,
            DEFAULT_GOLD_RATES.rs3Buy
          ),
          rs3Sell: resolveGameRate(
            "rs3",
            usdValute?.rs3_sell,
            basePrice?.rs3,
            DEFAULT_GOLD_RATES.rs3Sell
          ),
        };

        cachedRates = {
          data: resolved,
          expiresAt: Date.now() + CACHE_TTL_MS,
        };
        return resolved;
      } catch {
        return DEFAULT_GOLD_RATES;
      } finally {
        inFlightPromise = null;
      }
    })();

    return inFlightPromise;
  },
};
