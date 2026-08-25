import type { Options } from '@wdio/types';
import { EnvConfig } from './src/config/env.config';
import { getAppConfig } from './src/config/app-registry';

// ─────────────────────────────────────────────
//  WebDriverIO Configuration - Desktop Web
//  Drives whichever app is selected via APP_NAME (apps/<name>/app.config.json).
//  Defaults to the zero-config "demo-login" app.
// ─────────────────────────────────────────────

const app = getAppConfig(EnvConfig.appName);
const baseUrl = process.env.BASE_URL || app.web?.baseUrl || '';

const capabilities = {
  browserName: EnvConfig.browserName,
  'goog:chromeOptions': {
    args: EnvConfig.headless ? ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] : [],
  },
};

export const config: any = {
  runner: 'local',

  specs: [`./apps/${EnvConfig.appName}/tests/web/**/*.spec.ts`],
  exclude: [],

  maxInstances: 3, // Desktop can run multiple instances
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
    timeout: 60000,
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

    console.log(`🖥️ [Desktop Web] Starting desktop browser test session`);
    console.log(`🌐 Browser: ${EnvConfig.browserName} (headless: ${EnvConfig.headless})`);
    console.log(`📦 App: ${app.displayName || app.name}`);
    console.log(`🌐 Base URL: ${baseUrl}`);
  },

  beforeTest: async (test: any, context: any) => {
    console.log(`\n▶️  [Desktop Web] Starting test: ${test.title}`);
  },

  afterTest: async (test: any, context: any, { error, result, duration, passed, retries }: any) => {
    if (error) {
      console.log(`❌ [Desktop Web] Test failed: ${test.title}`);
      await browser.saveScreenshot(`./allure-results/desktop-web-failed-${Date.now()}.png`);
    } else {
      console.log(`✅ [Desktop Web] Test passed: ${test.title} (${duration}ms)`);
    }
  },

  after: async () => {
    console.log(`🏁 [Desktop Web] Test session completed`);
  },

  onError: async (error: any, test: any) => {
    console.log(`💥 [Desktop Web] Error occurred: ${error.message}`);
    await browser.saveScreenshot(`./allure-results/desktop-web-error-${Date.now()}.png`);
  },
};
