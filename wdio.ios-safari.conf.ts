import type { Options } from '@wdio/types';

// ─────────────────────────────────────────────
//  WebDriverIO Configuration - iOS Safari
//  Direct Safari automation on iOS simulator
// ─────────────────────────────────────────────

export const config: any = {
  runner: 'local',
  port: 4723,
  hostname: '127.0.0.1',
  path: '/',
  
  specs: ['./src/tests/mobile-web/simple-salesforce-demo.spec.ts'],
  exclude: [],
  
  maxInstances: 1,
  capabilities: [{
    platformName: 'iOS',
    'appium:deviceName': 'iPhone 17 Pro',
    'appium:platformVersion': '26.3',
    'appium:automationName': 'XCUITest',
    'appium:browserName': 'Safari',
    'appium:newCommandTimeout': 300,
    'appium:waitForQuiescence': false,
  }],
  
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 30000,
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
    console.log(`🍎📱 [iOS Safari] Starting mobile browser session`);
    console.log(`📱 Device: iPhone 17 Pro (iOS 26.3)`);
    console.log(`🌐 Target: Salesforce Mobile Web`);
  },
  
  beforeTest: async (test: any, context: any) => {
    console.log(`\n▶️  [iOS Safari] Starting test: ${test.title}`);
  },
  
  afterTest: async (test: any, context: any, { error, result, duration, passed, retries }: any) => {
    if (error) {
      console.log(`❌ [iOS Safari] Test failed: ${test.title}`);
      await browser.saveScreenshot(`./allure-results/ios-safari-failed-${Date.now()}.png`);
    } else {
      console.log(`✅ [iOS Safari] Test passed: ${test.title} (${duration}ms)`);
    }
  },
  
  after: async () => {
    console.log(`🏁 [iOS Safari] Test session completed`);
  },
  
  onError: async (error: any, test: any) => {
    console.log(`💥 [iOS Safari] Error occurred: ${error.message}`);
    await browser.saveScreenshot(`./allure-results/ios-safari-error-${Date.now()}.png`);
  },
};
