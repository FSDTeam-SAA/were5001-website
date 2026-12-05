"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_GOLD_RATES,
  GoldRates,
  pricingService,
} from "@/services/pricing.service";

/**
 * Subscribes to live gold rates from the backend pricing API with safe defaults.
 */
export function useGoldRate(rateKey: keyof GoldRates): number {
  const [rate, setRate] = useState<number>(DEFAULT_GOLD_RATES[rateKey]);

  useEffect(() => {
    let active = true;
    pricingService.getGoldRates().then((rates) => {
      if (active) setRate(rates[rateKey]);
    });
    return () => {
      active = false;
    };
  }, [rateKey]);

  return rate;
}
