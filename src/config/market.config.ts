import type { Market, MarketConfig } from '../types/framework.types';

// ─────────────────────────────────────────────
//  Market Configurations
//  Locale/timezone/currency per region are generic and safe to keep
//  as-is. `baseUrl` is YOUR app's URL for that region — override it
//  via BASE_URL in .env, or edit the values below directly.
//  Add a new entry here to onboard a new market.
// ─────────────────────────────────────────────
const DEFAULT_BASE_URL = process.env.BASE_URL || 'https://example.com';

const MARKET_CONFIGS: Record<Market, MarketConfig> = {
  US: {
    market: 'US',
    baseUrl: DEFAULT_BASE_URL,
    locale: 'en-US',
    timezone: 'America/New_York',
    currency: 'USD',
  },
  UK: {
    market: 'UK',
    baseUrl: DEFAULT_BASE_URL,
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
  },
  EU: {
    market: 'EU',
    baseUrl: DEFAULT_BASE_URL,
    locale: 'de-DE',
    timezone: 'Europe/Berlin',
    currency: 'EUR',
  },
  AU: {
    market: 'AU',
    baseUrl: DEFAULT_BASE_URL,
    locale: 'en-AU',
    timezone: 'Australia/Sydney',
    currency: 'AUD',
  },
  IN: {
    market: 'IN',
    baseUrl: DEFAULT_BASE_URL,
    locale: 'en-IN',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
  },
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
