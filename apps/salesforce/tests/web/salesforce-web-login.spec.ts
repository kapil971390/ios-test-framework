import { WebLoginPage } from '../../pages/web/WebLoginPage';
import { TestHelper } from '../../../../src/utils/TestHelper';
import { getAppConfig } from '../../../../src/config/app-registry';

// ─────────────────────────────────────────────
//  Desktop Web Tests - Chrome/Safari/Firefox
//  Testing Salesforce web app in desktop browsers
// ─────────────────────────────────────────────

const SALESFORCE_LOGIN_URL = getAppConfig('salesforce').web?.baseUrl || 'https://login.salesforce.com';

describe('Salesforce Desktop Web - Login Flow', () => {
  let loginPage: WebLoginPage;

  before(async () => {
    TestHelper.logStep('Initializing Salesforce Desktop Web test suite');
    loginPage = new WebLoginPage();
  });

  beforeEach(async () => {
    TestHelper.logStep('Starting new desktop web test case');
  });

  it('should load Salesforce login page in desktop browser', async () => {
    TestHelper.logStep('Loading Salesforce login page in desktop browser');
    
    await loginPage.open(SALESFORCE_LOGIN_URL);
    await loginPage.waitForPageReady();
    
    // Verify page loaded correctly
    const title = await browser.getTitle();
    expect(title).toContain('Salesforce');
    
    // Verify login form is present
    await loginPage.waitForLoginForm();
    
    TestHelper.logStep('Desktop login page loaded successfully');
  });

  it('should login with valid credentials', async () => {
    TestHelper.logStep('Testing desktop web login with valid credentials');
    
    const credentials = TestHelper.getCredentials('salesforce');
    
    await loginPage.login(credentials, true); // Enable Remember Me
    
    // Wait for login completion
    await loginPage.waitForLoginComplete();
    
    // Verify successful login by URL change
    const currentUrl = await browser.getUrl();
    expect(currentUrl).not.toContain('/login');
    
    TestHelper.logStep('Desktop web login successful');
  });

  it('should handle different browser window sizes', async () => {
    TestHelper.logStep('Testing responsive behavior');
    
    // Test tablet size
    await browser.setWindowSize(768, 1024);
    await TestHelper.waitFor(1000, 'adjusting to tablet view');
    
    // Navigate back to login page for testing
    await browser.url(SALESFORCE_LOGIN_URL);
    await loginPage.waitForLoginForm();
    
    // Test mobile size  
    await browser.setWindowSize(375, 667);
    await TestHelper.waitFor(1000, 'adjusting to mobile view');
    
    await loginPage.waitForLoginForm();
    
    // Back to desktop size
    await browser.setWindowSize(1920, 1080);
    await TestHelper.waitFor(1000, 'adjusting to desktop view');
    
    TestHelper.logStep('Responsive behavior verified');
  });

  it('should validate form error handling', async () => {
    TestHelper.logStep('Testing form validation and error handling');
    
    await loginPage.waitForLoginForm();
    
    const invalidCredentials = {
      username: 'invalid.desktop@test.com',
      password: 'wrongpassword'
    };
    
    await loginPage.login(invalidCredentials);
    
    // Wait for error to appear
    await TestHelper.waitFor(3000, 'waiting for validation error');
    
    const hasError = await loginPage.isLoginErrorVisible();
    expect(hasError).toBe(true);
    
    if (hasError) {
      const errorMessage = await loginPage.getLoginErrorMessage();
      console.log(`Desktop error message: ${errorMessage}`);
    }
    
    TestHelper.logStep('Error validation working correctly');
  });

  it('should test forgot password functionality', async () => {
    TestHelper.logStep('Testing forgot password link');
    
    // Refresh to clean state
    await browser.refresh();
    await loginPage.waitForLoginForm();
    
    // Click forgot password
    await loginPage.clickForgotPassword();
    
    // Wait for navigation
    await TestHelper.waitFor(2000, 'waiting for forgot password page');
    
    // Verify URL changed
    const currentUrl = await browser.getUrl();
    expect(currentUrl).toMatch(/forgot|reset/i);
    
    TestHelper.logStep('Forgot password navigation working');
  });

  after(async () => {
    TestHelper.logStep('Desktop web test suite completed');
    
    // Reset window size
    await browser.setWindowSize(1920, 1080);
    
    // Take final screenshot
    await browser.saveScreenshot(`./allure-results/desktop-web-final-${TestHelper.getTimestamp()}.png`);
  });
});
