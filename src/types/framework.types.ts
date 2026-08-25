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
// ─────────────────────────────────────────────
export interface MarketConfig {
  market: Market;
  baseUrl: string;
  salesforceAppUrl?: string;   // deep-link / login URL for Salesforce app
  locale: string;
  timezone: string;
  currency: string;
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
  bundleId?: string;      // com.salesforce.chatter etc.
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
