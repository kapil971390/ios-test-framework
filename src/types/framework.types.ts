// ─────────────────────────────────────────────
//  Framework Core Types
// ─────────────────────────────────────────────

/** Supported markets / regions */
export type Market = 'US' | 'UK' | 'EU' | 'AU' | 'IN';

/** Execution modes supported by the framework */
export type ExecutionMode =
  | 'native'       // iOS native app (Appium + XCUITest)
  | 'mobile-web'   // Safari on real iOS device / simulator
  | 'web';         // Desktop browser (Chrome / Safari / Firefox)

/** Supported browsers for web / mobile-web mode */
export type BrowserName = 'safari' | 'chrome' | 'firefox';

/** Environment tiers */
export type Environment = 'dev' | 'qa' | 'staging' | 'prod';

// ─────────────────────────────────────────────
//  Market Configuration
//  Locale/timezone/currency only — the URL/app under test is owned
//  by the app registry (see AppConfig below), not by market.
// ─────────────────────────────────────────────
export interface MarketConfig {
  market: Market;
  locale: string;
  timezone: string;
  currency: string;
}

// ─────────────────────────────────────────────
//  App Registry
//  One entry per onboarded app under `apps/<name>/app.config.json`.
//  This is what lets the same framework core drive any number of
//  different iOS apps without touching src/.
// ─────────────────────────────────────────────
export interface AppCredentialsConfig {
  /** Name of the .env variable holding the test username, e.g. "MYAPP_USERNAME" */
  usernameEnvVar: string;
  /** Name of the .env variable holding the test password, e.g. "MYAPP_PASSWORD" */
  passwordEnvVar: string;
}

export interface AppConfig {
  /** Folder-safe slug, matches the apps/<name> directory */
  name: string;
  displayName?: string;
  native?: {
    /** Bundle ID of an already-installed app (e.g. com.yourcompany.yourapp) */
    bundleId?: string;
    /** Path to a .app/.ipa to install before testing (optional) */
    appPath?: string;
  };
  web?: {
    baseUrl: string;
  };
  mobileWeb?: {
    baseUrl: string;
  };
  credentials?: AppCredentialsConfig;
}

// ─────────────────────────────────────────────
//  Device / Capability Configuration
// ─────────────────────────────────────────────
export interface IOSDeviceConfig {
  deviceName: string;
  platformVersion: string;
  udid?: string;          // real device UDID
  simulatorUDID?: string; // simulator UDID
}

export interface NativeAppCapabilities extends IOSDeviceConfig {
  app?: string;           // .ipa / .app path or BrowserStack URL
  bundleId?: string;      // e.g. com.yourcompany.yourapp
  automationName: 'XCUITest';
  noReset?: boolean;
  fullReset?: boolean;
}

export interface MobileWebCapabilities extends IOSDeviceConfig {
  browserName: 'Safari';
  automationName: 'XCUITest';
}

export interface DesktopWebCapabilities {
  browserName: BrowserName;
  headless?: boolean;
}

// ─────────────────────────────────────────────
//  Runtime Context (injected into every test)
// ─────────────────────────────────────────────
export interface TestContext {
  mode: ExecutionMode;
  market: MarketConfig;
  environment: Environment;
}

// ─────────────────────────────────────────────
//  Credentials
// ─────────────────────────────────────────────
export interface UserCredentials {
  username: string;
  password: string;
}
