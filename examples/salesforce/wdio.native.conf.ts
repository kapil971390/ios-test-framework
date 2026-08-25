import type { Options } from '@wdio/types';
import { EnvConfig } from '../../src/config/env.config';

// ─────────────────────────────────────────────
//  Example config - Salesforce Native App
//  Reference implementation showing how a real app's
//  native login flow is wired up. Run with:
//    npm run test:example:salesforce:native
// ─────────────────────────────────────────────

const capabilities = {
  platformName: 'iOS',
  'appium:deviceName': EnvConfig.deviceName,
  'appium:platformVersion': EnvConfig.platformVersion,
  'appium:automationName': 'XCUITest',

  // Salesforce mobile app (override with BUNDLE_ID / APP_PATH in .env if needed)
  'appium:bundleId': process.env.BUNDLE_ID || 'com.salesforce.chatter',
  'appium:app': EnvConfig.appPath || undefined,

  'appium:noReset': true,
  'appium:fullReset': false,
  'appium:newCommandTimeout': 300,
  'appium:waitForQuiescence': false,

  ...(EnvConfig.udid && { 'appium:udid': EnvConfig.udid }),
};

export const config: any = {
  runner: 'local',
  port: EnvConfig.appiumPort,
  hostname: EnvConfig.appiumHost,
  path: '/',

  specs: ['./examples/salesforce/tests/native/**/*.spec.ts'],
  exclude: [],

  maxInstances: 1,
  capabilities: [capabilities],

  logLevel: 'info',
  bail: 0,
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

  before: async () => {
    const expectWebdriverio = await import('expect-webdriverio');
    (global as any).expect = expectWebdriverio.default;

    console.log(`🍎 [Example: Salesforce Native] Starting test session`);
  },

  afterTest: async (test: any, context: any, { error }: any) => {
    if (error) {
      await browser.saveScreenshot(`./allure-results/example-salesforce-native-failed-${Date.now()}.png`);
    }
  },
};
