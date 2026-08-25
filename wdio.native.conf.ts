import type { Options } from '@wdio/types';
import { EnvConfig } from './src/config/env.config';

// ─────────────────────────────────────────────
//  WebDriverIO Configuration - Native iOS App
//  iOS Native App automation using Appium + XCUITest
// ─────────────────────────────────────────────

const capabilities = {
  platformName: 'iOS',
  'appium:deviceName': EnvConfig.deviceName,
  'appium:platformVersion': EnvConfig.platformVersion,
  'appium:automationName': 'XCUITest',
  
  // App configuration
  'appium:bundleId': EnvConfig.bundleId,
  'appium:app': EnvConfig.appPath || undefined,
  
  // Performance & behavior
  'appium:noReset': true,
  'appium:fullReset': false,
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
  
  specs: ['./src/tests/native/**/*.spec.ts'],
  // example-*.spec.ts files are zero-config demos with their own dedicated
  // wdio config (see wdio.native-settings.conf.ts / `npm run test:example`)
  exclude: ['./src/tests/native/example-*.spec.ts'],
  
  maxInstances: 1, // iOS simulator/device = single instance
  capabilities: [capabilities],
  
  logLevel: 'info',
  bail: 0,
  baseUrl: '',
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
    
    console.log(`🍎 [Native iOS] Starting native app test session`);
    console.log(`📱 Device: ${EnvConfig.deviceName} (${EnvConfig.platformVersion})`);
    console.log(`📦 Bundle ID: ${EnvConfig.bundleId}`);
    console.log(`🌍 Market: ${EnvConfig.market.market} (${EnvConfig.market.locale})`);
  },
  
  beforeTest: async (test: any, context: any) => {
    console.log(`\n▶️  [Native iOS] Starting test: ${test.title}`);
  },
  
  afterTest: async (test: any, context: any, { error, result, duration, passed, retries }: any) => {
    if (error) {
      console.log(`❌ [Native iOS] Test failed: ${test.title}`);
      await browser.saveScreenshot(`./allure-results/failed-${Date.now()}.png`);
    } else {
      console.log(`✅ [Native iOS] Test passed: ${test.title} (${duration}ms)`);
    }
  },
  
  after: async () => {
    console.log(`🏁 [Native iOS] Test session completed`);
  },
  
  onError: async (error: any, test: any) => {
    console.log(`💥 [Native iOS] Error occurred: ${error.message}`);
    await browser.saveScreenshot(`./allure-results/error-${Date.now()}.png`);
  },
};