import { MobileWebLoginPage } from '../../pages/mobile-web/MobileWebLoginPage';
import { TestHelper } from '../../../../src/utils/TestHelper';
import { getAppConfig } from '../../../../src/config/app-registry';

// ─────────────────────────────────────────────
//  Mobile Web Tests - Safari on iOS
//  Testing Salesforce web app in Safari browser
// ─────────────────────────────────────────────

const SALESFORCE_LOGIN_URL = getAppConfig('salesforce').mobileWeb?.baseUrl || 'https://login.salesforce.com';

describe('Salesforce Mobile Web - Login Flow', () => {
  let loginPage: MobileWebLoginPage;

  before(async () => {
    TestHelper.logStep('Initializing Salesforce Mobile Web test suite');
    loginPage = new MobileWebLoginPage();
  });

  beforeEach(async () => {
    TestHelper.logStep('Starting new mobile web test case');
  });

  it('should load Salesforce login page in Safari', async () => {
    TestHelper.logStep('Loading Salesforce login page in Safari');
    
    await loginPage.open(SALESFORCE_LOGIN_URL);
    await loginPage.waitForLoginForm();
    
    // Verify page loaded correctly
    const title = await browser.getTitle();
    expect(title).toContain('Salesforce');
    
    TestHelper.logStep('Salesforce login page loaded in Safari');
  });

  it('should login successfully in mobile browser', async () => {
    TestHelper.logStep('Testing login in mobile Safari browser');
    
    const credentials = TestHelper.getCredentials('salesforce');
    
    await loginPage.login(credentials);
    
    // Wait for navigation after login
    await TestHelper.waitFor(5000, 'waiting for post-login navigation');
    
    // Check if redirected away from login page
    const currentUrl = await browser.getUrl();
    expect(currentUrl).not.toContain('/login');
    
    TestHelper.logStep('Mobile web login successful');
  });

  it('should handle mobile-specific interactions', async () => {
    TestHelper.logStep('Testing mobile-specific interactions');
    
    // Navigate back to login (or test on a form)
    await browser.back();
    await TestHelper.waitFor(2000);
    
    await loginPage.waitForLoginForm();
    
    // Test mobile keyboard handling
    await loginPage.handleMobileKeyboard();
    
    // Test Remember Me functionality
    await loginPage.enableRememberMe();
    
    TestHelper.logStep('Mobile-specific interactions working');
  });

  it('should display error for invalid credentials', async () => {
    TestHelper.logStep('Testing error handling in mobile web');
    
    // Refresh to get clean login page
    await browser.refresh();
    await loginPage.waitForLoginForm();
    
    const invalidCredentials = {
      username: 'invalid@mobile.test',
      password: 'wrongpassword123'
    };
    
    await loginPage.login(invalidCredentials);
    
    await TestHelper.waitFor(3000, 'waiting for error message');
    
    const hasError = await loginPage.isLoginErrorVisible();
    expect(hasError).toBe(true);
    
    if (hasError) {
      const errorMessage = await loginPage.getLoginErrorMessage();
      console.log(`Mobile web error: ${errorMessage}`);
    }
    
    TestHelper.logStep('Mobile web error handling verified');
  });

  after(async () => {
    TestHelper.logStep('Mobile web test suite completed');
    
    // Take final screenshot
    await browser.saveScreenshot(`./allure-results/mobile-web-final-${TestHelper.getTimestamp()}.png`);
  });
});
