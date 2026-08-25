import type { Options } from '@wdio/types';

// ─────────────────────────────────────────────
//  WebDriverIO Configuration - Desktop Web
//  Chrome/Safari/Firefox browser automation
// ─────────────────────────────────────────────

export const config: Options.Testrunner = {
  runner: 'local',
  
  specs: ['./src/tests/web/**/*.spec.ts'],
  exclude: [],
  
  maxInstances: 1,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: ['--no-sandbox', '--disable-web-security'],
    },
  }],
  
  logLevel: 'info',
  bail: 0,
  baseUrl: 'https://login.salesforce.com',
  waitforTimeout: 20000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  
  framework: 'mocha',
  reporters: ['spec'],
  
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
    console.log('🌐💻 [Desktop Web] Starting Chrome browser test session');
    console.log('🌐 Testing Salesforce login functionality');
  },
  
  beforeTest: async (test: any) => {
    console.log(`\n▶️  [Desktop Web] Starting test: ${test.title}`);
  },
  
  afterTest: async (test: any, context: any, { error, duration }: any) => {
    if (error) {
      console.log(`❌ [Desktop Web] Test failed: ${test.title}`);
    } else {
      console.log(`✅ [Desktop Web] Test passed: ${test.title} (${duration}ms)`);
    }
  },
  
  after: async () => {
    console.log('🏁 [Desktop Web] Test session completed');
  }
};
