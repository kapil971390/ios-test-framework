import type { Market, MarketConfig } from '../types/framework.types';

// ─────────────────────────────────────────────
//  Market Configurations
//  Locale/timezone/currency per region. The URL/app under test is
//  owned by the app registry (apps/<name>/app.config.json), not by
//  market — this is purely for locale-aware assertions.
//  Add a new entry here to onboard a new market.
// ─────────────────────────────────────────────
const MARKET_CONFIGS: Record<Market, MarketConfig> = {
  US: { market: 'US', locale: 'en-US', timezone: 'America/New_York', currency: 'USD' },
  UK: { market: 'UK', locale: 'en-GB', timezone: 'Europe/London',    currency: 'GBP' },
  EU: { market: 'EU', locale: 'de-DE', timezone: 'Europe/Berlin',    currency: 'EUR' },
  AU: { market: 'AU', locale: 'en-AU', timezone: 'Australia/Sydney', currency: 'AUD' },
  IN: { market: 'IN', locale: 'en-IN', timezone: 'Asia/Kolkata',     currency: 'INR' },
};

/**
 * Returns MarketConfig for the given market key.
 * Falls back to US if not found.
 */
export function getMarketConfig(market: string = 'US'): MarketConfig {
  const key = market.toUpperCase() as Market;
  const config = MARKET_CONFIGS[key];
  if (!config) {
    console.warn(`[MarketConfig] Unknown market "${market}", falling back to US`);
    return MARKET_CONFIGS['US'];
  }
  return config;
}

export { MARKET_CONFIGS };
