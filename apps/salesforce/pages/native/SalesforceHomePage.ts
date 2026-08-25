import { BasePage } from '../../../../src/pages/BasePage';

// ─────────────────────────────────────────────
//  Salesforce Native App - Home Page
//  Post-login navigation and main actions
// ─────────────────────────────────────────────
export class SalesforceHomePage extends BasePage {

  // ── Selectors ───────────────────────────────
  private get homeTab()         { return $('~Home'); }
  private get chatterTab()      { return $('~Chatter'); }
  private get accountsTab()     { return $('~Accounts'); }
  private get contactsTab()     { return $('~Contacts'); }
  private get opportunitiesTab() { return $('~Opportunities'); }
  
  private get searchButton()    { return $('~Search'); }
  private get menuButton()      { return $('~Menu'); }
  private get profileButton()   { return $('~Profile'); }
  
  // Welcome message or user name indicator
  private get welcomeMessage()  { return $('//XCUIElementTypeStaticText[contains(@name,"Welcome")]'); }
  private get userProfileName() { return $('//XCUIElementTypeStaticText[@name="user-profile-name"]'); }

  // ── Actions ─────────────────────────────────

  /**
   * Wait for home page to load after login
   */
  async waitForHomePage(): Promise<void> {
    console.log('[SalesforceHomePage] Waiting for home page to load...');
    
    try {
      await this.waitForElement('~Home', 20000);
    } catch {
      // Alternative wait condition
      await this.waitForElement('~Chatter', 20000);
    }
    
    console.log('[SalesforceHomePage] Home page loaded successfully');
  }

  /**
   * Navigate to different sections
   */
  async navigateToAccounts(): Promise<void> {
    console.log('[SalesforceHomePage] Navigating to Accounts...');
    await this.accountsTab.click();
    await browser.pause(2000);
  }

  async navigateToContacts(): Promise<void> {
    console.log('[SalesforceHomePage] Navigating to Contacts...');
    await this.contactsTab.click();
    await browser.pause(2000);
  }

  async navigateToOpportunities(): Promise<void> {
    console.log('[SalesforceHomePage] Navigating to Opportunities...');
    await this.opportunitiesTab.click();
    await browser.pause(2000);
  }

  async navigateToChatter(): Promise<void> {
    console.log('[SalesforceHomePage] Navigating to Chatter...');
    await this.chatterTab.click();
    await browser.pause(2000);
  }

  /**
   * Search functionality
   */
  async openSearch(): Promise<void> {
    console.log('[SalesforceHomePage] Opening search...');
    await this.searchButton.click();
  }

  /**
   * Check if user is logged in
   */
  async isUserLoggedIn(): Promise<boolean> {
    try {
      // Check if any tab is visible (indicates successful login)
      const homeVisible = await this.homeTab.isDisplayed();
      const chatterVisible = await this.chatterTab.isDisplayed();
      return homeVisible || chatterVisible;
    } catch {
      return false;
    }
  }

  /**
   * Get current user name (if visible)
   */
  async getCurrentUserName(): Promise<string> {
    try {
      return await this.userProfileName.getText();
    } catch {
      return 'Unknown User';
    }
  }

  /**
   * Take screenshot of current state
   */
  async captureHomePage(): Promise<void> {
    await this.takeScreenshot('salesforce-home-page');
  }
}