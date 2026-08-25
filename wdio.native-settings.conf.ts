import type { Options } from '@wdio/types';
import { EnvConfig } from './src/config/env.config';

// ─────────────────────────────────────────────
//  WebDriverIO Configuration - Zero-Config Native Example
//  Drives the built-in iOS Settings app — works on any simulator,
//  no app install or credentials required. See `npm run test:example`.
// ─────────────────────────────────────────────

export const config: any = {
  runner: 'local',
  port: EnvConfig.appiumPort,
  hostname: EnvConfig.appiumHost,
  path: '/',

  specs: ['./src/tests/native/example-ios-settings.spec.ts'],
  exclude: [],

  maxInstances: 1,
  capabilities: [{
    platformName: 'iOS',
    'appium:deviceName': EnvConfig.deviceName,
    'appium:platformVersion': EnvConfig.platformVersion,
    'appium:automationName': 'XCUITest',
    
    // Settings app bundle ID (built-in iOS app)
    'appium:bundleId': 'com.apple.Preferences',
    
    // Performance & behavior
    'appium:noReset': true,
    'appium:fullReset': false,
    'appium:newCommandTimeout': 300,
    'appium:waitForQuiescence': false,
    'appium:shouldTerminateApp': true,
    'appium:shouldUseTestManagerForVisibilityDetection': false,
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
    const expectWebdriverio = await import('expect-webdriverio');
    (global as any).expect = expectWebdriverio.default;

    console.log(`📱 [Native iOS] Starting Settings app automation`);
    console.log(`🍎 Device: ${EnvConfig.deviceName} (iOS ${EnvConfig.platformVersion})`);
    console.log(`⚙️  App: iOS Settings (Native App)`);
  },
  
  beforeTest: async (test: any, context: any) => {
    console.log(`\n▶️  [Native iOS] Starting test: ${test.title}`);
  },
  
  afterTest: async (test: any, context: any, { error, result, duration, passed, retries }: any) => {
    if (error) {
      console.log(`❌ [Native iOS] Test failed: ${test.title}`);
      await browser.saveScreenshot(`./allure-results/native-ios-failed-${Date.now()}.png`);
    } else {
      console.log(`✅ [Native iOS] Test passed: ${test.title} (${duration}ms)`);
    }
  },
  
  after: async () => {
    console.log(`🏁 [Native iOS] Test session completed`);
  },
  
  onError: async (error: any, test: any) => {
    console.log(`💥 [Native iOS] Error occurred: ${error.message}`);
    await browser.saveScreenshot(`./allure-results/native-ios-error-${Date.now()}.png`);
  },
};
