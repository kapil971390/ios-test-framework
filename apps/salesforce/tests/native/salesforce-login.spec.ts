import { SalesforceLoginPage } from '../../pages/native/SalesforceLoginPage';
import { SalesforceHomePage } from '../../pages/native/SalesforceHomePage';
import { TestHelper } from '../../../../src/utils/TestHelper';

// ─────────────────────────────────────────────
//  Native iOS App Tests - Salesforce Login
//  XCUITest + Appium automation
// ─────────────────────────────────────────────

describe('Salesforce Native App - Login Flow', () => {
  let loginPage: SalesforceLoginPage;
  let homePage: SalesforceHomePage;

  before(async () => {
    TestHelper.logStep('Initializing Salesforce Native App test suite');
    loginPage = new SalesforceLoginPage();
    homePage = new SalesforceHomePage();
  });

  beforeEach(async () => {
    TestHelper.logStep('Starting new test case');
  });

  it('should successfully launch Salesforce app', async () => {
    TestHelper.logStep('Launching Salesforce native app');
    
    await loginPage.open();
    await loginPage.waitForLoginPage();
    
    TestHelper.logStep('Salesforce app launched successfully');
  });

  it('should login with valid credentials', async () => {
    TestHelper.logStep('Attempting login with valid credentials');
    
    const credentials = TestHelper.getCredentials('salesforce');
    
    await loginPage.login(credentials);
    await homePage.waitForHomePage();
    
    // Verify user is logged in
    const isLoggedIn = await homePage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);
    
    TestHelper.logStep('Login successful - user authenticated');
  });

  it('should navigate to different sections in home page', async () => {
    TestHelper.logStep('Testing navigation in home page');
    
    // Navigate to Accounts
    await homePage.navigateToAccounts();
    await TestHelper.waitFor(2000, 'waiting for accounts to load');
    
    // Navigate to Contacts  
    await homePage.navigateToContacts();
    await TestHelper.waitFor(2000, 'waiting for contacts to load');
    
    // Navigate to Opportunities
    await homePage.navigateToOpportunities();
    await TestHelper.waitFor(2000, 'waiting for opportunities to load');
    
    TestHelper.logStep('Navigation between sections working correctly');
  });

  it('should handle login with invalid credentials', async () => {
    TestHelper.logStep('Testing login with invalid credentials');
    
    // First logout or reset app state if needed
    await driver.terminateApp('com.salesforce.chatter');
    await driver.activateApp('com.salesforce.chatter');
    
    await loginPage.waitForLoginPage();
    
    const invalidCredentials = {
      username: 'invalid@test.com',
      password: 'wrongpassword'
    };
    
    await loginPage.login(invalidCredentials);
    
    // Wait and check for error
    await TestHelper.waitFor(3000, 'waiting for error message');
    const isError = await loginPage.isLoginErrorVisible();
    expect(isError).toBe(true);
    
    if (isError) {
      const errorMessage = await loginPage.getLoginErrorMessage();
      console.log(`Login error displayed: ${errorMessage}`);
    }
    
    TestHelper.logStep('Invalid login handled correctly');
  });

  after(async () => {
    TestHelper.logStep('Native app test suite completed');
    await homePage.captureHomePage();
  });
});
