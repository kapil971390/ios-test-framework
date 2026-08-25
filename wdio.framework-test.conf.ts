import type { Options } from '@wdio/types';

// ─────────────────────────────────────────────
//  WebDriverIO Configuration - Framework Test
//  Tests framework setup without external dependencies
// ─────────────────────────────────────────────

export const config: any = {
  runner: 'local',
  
  specs: ['./src/tests/framework/**/*.spec.ts'],
  exclude: [],
  
  maxInstances: 1,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: ['--headless', '--no-sandbox', '--disable-dev-shm-usage']
    }
  }],
  
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 30000,
  connectionRetryCount: 2,
  
  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', {
      outputDir: './allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: true,
    }]
  ],
  
  mochaOpts: {
    ui: 'bdd',
    timeout: 30000,
  },
  
  autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: {
      transpileOnly: true,
      project: './tsconfig.json'
    }
  },
  
  // Skip browser session for framework tests
  beforeSession: () => {
    console.log('🧪 Running Framework Validation Tests (No Browser Session)');
  },
  
  before: async () => {
    console.log('🚀 iOS Test Framework - Setup Validation Starting...');
  },
  
  after: async () => {
    console.log('✅ iOS Test Framework - Setup Validation Complete!');
  }
};
