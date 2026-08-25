import type { Options } from '@wdio/types';
import { EnvConfig } from './src/config/env.config';
import { getAppConfig } from './src/config/app-registry';

// ─────────────────────────────────────────────
//  WebDriverIO Configuration - Mobile Web (Safari on iOS)
//  Drives whichever app is selected via APP_NAME (apps/<name>/app.config.json).
//  Defaults to the zero-config "demo-login" app.
// ─────────────────────────────────────────────

const app = getAppConfig(EnvConfig.appName);
const baseUrl = process.env.BASE_URL || app.mobileWeb?.baseUrl || '';

const capabilities = {
  platformName: 'iOS',
  'appium:deviceName': EnvConfig.deviceName,
  'appium:platformVersion': EnvConfig.platformVersion,
  'appium:automationName': 'XCUITest',
  'appium:browserName': 'Safari',

  // Performance
  'appium:newCommandTimeout': 300,
  'appium:waitForQuiescence': false,

  // Device specific (if real device)
  ...(EnvConfig.udid && { 'appium:udid': EnvConfig.udid }),
};

export const config: any = {
  runner: 'local',
  port: EnvConfig.appiumPort,
  hostname: EnvConfig.appiumHost,
  path: '/',

  specs: [`./apps/${EnvConfig.appName}/tests/mobile-web/**/*.spec.ts`],
  exclude: [],

  maxInstances: 1,
  capabilities: [capabilities],

  logLevel: 'info',
  bail: 0,
  baseUrl,
  waitforTimeout: 20000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', {
      outputDir: './allure-results',
      disableWebdriverStepsReporting: false,
      disableWebdriverScreenshotsReporting: false,
    }]
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 120000,
  },

  autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: {
      transpileOnly: true,
      project: './tsconfig.json'
    }
  },

  // ── Hooks ────────────────────────────────────

  before: async () => {
    // Setup global expect
    const expectWebdriverio = await import('expect-webdriverio');
    (global as any).expect = expectWebdriverio.default;

    console.log(`🍎📱 [Mobile Web] Starting Safari on iOS test session`);
    console.log(`📱 Device: ${EnvConfig.deviceName} (${EnvConfig.platformVersion})`);
    console.log(`📦 App: ${app.displayName || app.name}`);
    console.log(`🌐 Base URL: ${baseUrl}`);
  },

  beforeTest: async (test: any, context: any) => {
    console.log(`\n▶️  [Mobile Web] Starting test: ${test.title}`);
  },

  afterTest: async (test: any, context: any, { error, result, duration, passed, retries }: any) => {
    if (error) {
      console.log(`❌ [Mobile Web] Test failed: ${test.title}`);
      await browser.saveScreenshot(`./allure-results/mobile-web-failed-${Date.now()}.png`);
    } else {
      console.log(`✅ [Mobile Web] Test passed: ${test.title} (${duration}ms)`);
    }
  },

  after: async () => {
    console.log(`🏁 [Mobile Web] Test session completed`);
  },

  onError: async (error: any, test: any) => {
    console.log(`💥 [Mobile Web] Error occurred: ${error.message}`);
    await browser.saveScreenshot(`./allure-results/mobile-web-error-${Date.now()}.png`);
  },
};
