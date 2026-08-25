import type { Options } from '@wdio/types';
import { EnvConfig } from '../../src/config/env.config';

// ─────────────────────────────────────────────
//  Example config - Salesforce Mobile Web (Safari on iOS)
//  Run with: npm run test:example:salesforce:mobile-web
// ─────────────────────────────────────────────

const capabilities = {
  platformName: 'iOS',
  'appium:deviceName': EnvConfig.deviceName,
  'appium:platformVersion': EnvConfig.platformVersion,
  'appium:automationName': 'XCUITest',
  'appium:browserName': 'Safari',
  'appium:newCommandTimeout': 300,
  'appium:waitForQuiescence': false,

  ...(EnvConfig.udid && { 'appium:udid': EnvConfig.udid }),
};

export const config: any = {
  runner: 'local',
  port: EnvConfig.appiumPort,
  hostname: EnvConfig.appiumHost,
  path: '/',

  specs: ['./examples/salesforce/tests/mobile-web/**/*.spec.ts'],
  exclude: [],

  maxInstances: 1,
  capabilities: [capabilities],

  logLevel: 'info',
  bail: 0,
  baseUrl: process.env.SALESFORCE_LOGIN_URL || 'https://login.salesforce.com',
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

    console.log(`🍎📱 [Example: Salesforce Mobile Web] Starting test session`);
  },

  afterTest: async (test: any, context: any, { error }: any) => {
    if (error) {
      await browser.saveScreenshot(`./allure-results/example-salesforce-mobile-web-failed-${Date.now()}.png`);
    }
  },
};
