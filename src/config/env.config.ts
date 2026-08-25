import * as dotenv from 'dotenv';
import type { Environment, ExecutionMode, UserCredentials } from '../types/framework.types';
import { getMarketConfig } from './market.config';

dotenv.config();

// ─────────────────────────────────────────────
//  Read & validate environment variables
// ─────────────────────────────────────────────

const RAW_MODE      = (process.env.EXEC_MODE   || 'native').toLowerCase() as ExecutionMode;
const RAW_MARKET    = (process.env.MARKET       || 'US').toUpperCase();
const RAW_ENV       = (process.env.TEST_ENV     || 'qa').toLowerCase() as Environment;

const VALID_MODES: ExecutionMode[]   = ['native', 'mobile-web', 'web'];
const VALID_ENVS:  Environment[]     = ['dev', 'qa', 'staging', 'prod'];

if (!VALID_MODES.includes(RAW_MODE)) {
  throw new Error(`[EnvConfig] Invalid EXEC_MODE="${RAW_MODE}". Valid: ${VALID_MODES.join(', ')}`);
}
if (!VALID_ENVS.includes(RAW_ENV)) {
  throw new Error(`[EnvConfig] Invalid TEST_ENV="${RAW_ENV}". Valid: ${VALID_ENVS.join(', ')}`);
}

// ─────────────────────────────────────────────
//  Exported Config
// ─────────────────────────────────────────────
export const EnvConfig = {
  /** Current execution mode */
  mode: RAW_MODE,

  /** Current market config */
  market: getMarketConfig(RAW_MARKET),

  /** Current environment tier */
  environment: RAW_ENV,

  /** Appium server */
  appiumHost: process.env.APPIUM_HOST || '127.0.0.1',
  appiumPort: parseInt(process.env.APPIUM_PORT || '4723', 10),

  /** iOS device */
  deviceName:      process.env.DEVICE_NAME      || 'iPhone 17',
  platformVersion: process.env.PLATFORM_VERSION || '26.3',
  udid:            process.env.DEVICE_UDID       || '',

  /** Native app under test (your .app/.ipa, or an installed app's bundle ID) */
  appPath:   process.env.APP_PATH   || '',
  bundleId:  process.env.BUNDLE_ID  || '',

  /** Desktop web */
  browserName: (process.env.BROWSER || 'chrome').toLowerCase(),
  headless:    process.env.HEADLESS === 'true',
} as const;

// ─────────────────────────────────────────────
//  Credentials helper (per environment)
//  Generic test-user credentials for whatever app you're testing.
// ─────────────────────────────────────────────
export function getCredentials(): UserCredentials {
  const username = process.env.APP_USERNAME || '';
  const password = process.env.APP_PASSWORD || '';
  if (!username || !password) {
    throw new Error('[EnvConfig] APP_USERNAME and APP_PASSWORD must be set in .env');
  }
  return { username, password };
}
