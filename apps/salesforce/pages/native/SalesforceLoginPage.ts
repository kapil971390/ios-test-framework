import { BasePage } from '../../../../src/pages/BasePage';
import type { UserCredentials } from '../../../../src/types/framework.types';

// ─────────────────────────────────────────────
//  Salesforce Native App - Login Page
//  iOS Native app ke liye XPath/Accessibility IDs
// ─────────────────────────────────────────────
export class SalesforceLoginPage extends BasePage {

  // ── Selectors (iOS XPath/Accessibility) ─────
  private get usernameField() { return $('~Username'); }
  private get passwordField() { return $('~Password'); }
  private get loginButton()   { return $('~Log In'); }
  private get errorMessage()  { return $('//XCUIElementTypeStaticText[contains(@name,"error")]'); }
  
  // Alternative iOS selectors (if accessibility IDs don't work)
  private get usernameXPath() { return $('//XCUIElementTypeTextField[@name="username"]'); }
  private get passwordXPath() { return $('//XCUIElementTypeSecureTextField[@name="password"]'); }
  private get loginXPath()    { return $('//XCUIElementTypeButton[@name="Log In"]'); }

  // ── Actions ─────────────────────────────────

  /**
   * Launch Salesforce app (deep link or manual launch)
   */
  async open(): Promise<void> {
    console.log('[SalesforceLoginPage] Launching Salesforce native app...');
    
    // Option 1: Deep link
    try {
      await browser.url('salesforce1://'); // Salesforce mobile deep link
    } catch {
      // Option 2: Activate by bundle ID
      await driver.activateApp('com.salesforce.chatter');
    }
    
    await this.waitForLoginPage();
  }

  /**
   * Wait for login page to be visible
   */
  async waitForLoginPage(): Promise<void> {
    console.log('[SalesforceLoginPage] Waiting for login page...');
    
    try {
      await this.waitForElement('~Username', 20000);
    } catch {
      // Fallback to XPath
      await this.waitForElement('//XCUIElementTypeTextField[@name="username"]', 20000);
    }
  }

  /**
   * Login with credentials
   */
  async login(credentials: UserCredentials): Promise<void> {
    console.log(`[SalesforceLoginPage] Logging in as ${credentials.username}...`);
    
    try {
      // Try accessibility IDs first
      await this.usernameField.setValue(credentials.username);
      await this.passwordField.setValue(credentials.password);
      await this.hideKeyboard();
      await this.loginButton.click();
    } catch {
      // Fallback to XPath
      console.log('[SalesforceLoginPage] Using XPath fallback selectors...');
      await this.usernameXPath.setValue(credentials.username);
      await this.passwordXPath.setValue(credentials.password);
      await this.hideKeyboard();
      await this.loginXPath.click();
    }
    
    // Wait for navigation (either home page or error)
    await browser.pause(3000);
  }

  /**
   * Check if login failed
   */
  async isLoginErrorVisible(): Promise<boolean> {
    try {
      return await this.errorMessage.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Get login error message
   */
  async getLoginErrorMessage(): Promise<string> {
    try {
      return await this.errorMessage.getText();
    } catch {
      return '';
    }
  }
}