import type { Options } from '@wdio/types';
import { EnvConfig } from '../../src/config/env.config';

// ─────────────────────────────────────────────
//  Example config - Salesforce Desktop Web
//  Run with: npm run test:example:salesforce:web
// ─────────────────────────────────────────────

const capabilities = {
  browserName: EnvConfig.browserName,
  'goog:chromeOptions': {
    args: EnvConfig.headless ? ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] : [],
  },
};

export const config: any = {
  runner: 'local',

  specs: ['./examples/salesforce/tests/web/**/*.spec.ts'],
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
    timeout: 60000,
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

    console.log(`🖥️ [Example: Salesforce Desktop Web] Starting test session`);
  },

  afterTest: async (test: any, context: any, { error }: any) => {
    if (error) {
      await browser.saveScreenshot(`./allure-results/example-salesforce-web-failed-${Date.now()}.png`);
    }
  },
};
