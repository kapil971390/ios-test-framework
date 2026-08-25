import * as dotenv from 'dotenv';
import type { Environment, ExecutionMode, UserCredentials } from '../types/framework.types';
import { getMarketConfig } from './market.config';
import { getAppConfig } from './app-registry';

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

// Which app (from the apps/ registry) to drive this run.
// Defaults to one of the built-in zero-config apps so a fresh clone
// works with no setup — see apps/ios-settings and apps/demo-login.
const DEFAULT_APP_NAME = RAW_MODE === 'native' ? 'ios-settings' : 'demo-login';
const RAW_APP_NAME = process.env.APP_NAME || DEFAULT_APP_NAME;

// ─────────────────────────────────────────────
//  Exported Config
// ─────────────────────────────────────────────
export const EnvConfig = {
  /** Current execution mode */
  mode: RAW_MODE,

  /** Which app (apps/<name>) to drive this run */
  appName: RAW_APP_NAME,

  /** Current market config */
  market: getMarketConfig(RAW_MARKET),

  /** Current environment tier */
  environment: RAW_ENV,

  /** Appium server */
  appiumHost: process.env.APPIUM_HOST || '127.0.0.1',
  appiumPort: parseInt(process.env.APPIUM_PORT || '4723', 10),

  /** iOS device */
  deviceName:      process.env.DEVICE_NAME      || 'iPhone 15',
  platformVersion: process.env.PLATFORM_VERSION || '17.0',
  udid:            process.env.DEVICE_UDID       || '',

  /** Desktop web */
  browserName: (process.env.BROWSER || 'chrome').toLowerCase(),
  headless:    process.env.HEADLESS === 'true',
} as const;

// ─────────────────────────────────────────────
//  Credentials helper
//  Reads the username/password env vars declared in the current
//  app's apps/<name>/app.config.json (falls back to APP_USERNAME /
//  APP_PASSWORD if the app doesn't declare its own).
// ─────────────────────────────────────────────
export function getCredentials(appName: string = EnvConfig.appName): UserCredentials {
  const app = getAppConfig(appName);
  const usernameVar = app.credentials?.usernameEnvVar || 'APP_USERNAME';
  const passwordVar = app.credentials?.passwordEnvVar || 'APP_PASSWORD';

  const username = process.env[usernameVar] || '';
  const password = process.env[passwordVar] || '';
  if (!username || !password) {
    throw new Error(`[EnvConfig] Set ${usernameVar} and ${passwordVar} in .env for app "${appName}"`);
  }
  return { username, password };
}
