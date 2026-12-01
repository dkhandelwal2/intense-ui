"use client";

import { useState, useEffect } from "react";
import { Currency } from "@/components/sponsor/sponsor-types";
import {
  EXCHANGE_RATE_CONFIG,
  SUPPORTED_CURRENCIES,
  OFFLINE_FALLBACK_RATES,
} from "@/config/sponsor";

export interface ExchangeRatesState {
  readonly rates: Record<Currency, number>;
  readonly isLoading: boolean;
  readonly isLive: boolean;
  readonly lastUpdated: string | null;
}

export function useExchangeRates(): ExchangeRatesState {
  const [rates, setRates] = useState<Record<Currency, number>>(
    () => ({ ...OFFLINE_FALLBACK_RATES })
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchLiveRates() {
      // 1. Check cached rates in localStorage
      try {
        const cached = localStorage.getItem(EXCHANGE_RATE_CONFIG.cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (
            typeof parsed.timestamp === "number" &&
            Date.now() - parsed.timestamp < EXCHANGE_RATE_CONFIG.cacheTtlMs &&
            parsed.rates
          ) {
            if (isMounted) {
              setRates(parsed.rates);
              setIsLive(true);
              setLastUpdated(parsed.lastUpdated || null);
            }
            return;
          }
        }
      } catch {
        // Storage errors ignored
      }

      // 2. Fetch from ExchangeRate-API free endpoint configured in sponsor config
      try {
        setIsLoading(true);
        const res = await fetch(EXCHANGE_RATE_CONFIG.apiUrl);
        if (!res.ok) {
          throw new Error(`API error status ${res.status}`);
        }
        const data = await res.json();

        if (data && data.result === "success" && data.rates) {
          const liveRates: Record<string, number> = {};

          for (const key of SUPPORTED_CURRENCIES) {
            if (typeof data.rates[key] === "number") {
              liveRates[key] = data.rates[key];
            } else {
              liveRates[key] = OFFLINE_FALLBACK_RATES[key];
            }
          }

          if (isMounted) {
            const finalRates = liveRates as Record<Currency, number>;
            const timeStr = data.time_last_update_utc || new Date().toISOString();
            setRates(finalRates);
            setIsLive(true);
            setLastUpdated(timeStr);

            try {
              localStorage.setItem(
                EXCHANGE_RATE_CONFIG.cacheKey,
                JSON.stringify({
                  rates: finalRates,
                  timestamp: Date.now(),
                  lastUpdated: timeStr,
                })
              );
            } catch {
              // Ignore storage write issues
            }
          }
        }
      } catch {
        // Graceful fallback to CURRENCY_CONFIGS
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchLiveRates();

    return () => {
      isMounted = false;
    };
  }, []);

  return { rates, isLoading, isLive, lastUpdated };
}
