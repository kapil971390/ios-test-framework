// WebDriverIO Configuration - Desktop Web Testing
const config = {
  runner: 'local',
  
  specs: ['./dist/tests/web/**/*.js'],
  exclude: [],
  
  maxInstances: 1,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: ['--no-sandbox', '--disable-web-security', '--disable-features=VizDisplayCompositor'],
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
  
  before: async () => {
    console.log('🌐💻 [Desktop Web] Starting Chrome browser test session');
    console.log('🌐 Testing Salesforce login functionality');
  },
  
  beforeTest: async (test) => {
    console.log(`\n▶️  [Desktop Web] Starting test: ${test.title}`);
  },
  
  afterTest: async (test, context, { error, duration }) => {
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

module.exports = { config };
