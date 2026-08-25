import { BasePage } from '../../../../src/pages/BasePage';
import type { UserCredentials } from '../../../../src/types/framework.types';

// ─────────────────────────────────────────────
//  Mobile Web Login Page
//  Safari on iOS device/simulator ke liye
// ─────────────────────────────────────────────
export class MobileWebLoginPage extends BasePage {

  // ── Selectors (Web CSS) ─────────────────────
  private get usernameField() { return $('#username'); }
  private get passwordField() { return $('#password'); }
  private get loginButton()   { return $('input[type="submit"], button[type="submit"], .loginButton'); }
  private get errorMessage()  { return $('.loginError, .error, #error'); }
  private get forgotPasswordLink() { return $('a[href*="forgot"]'); }
  
  // Salesforce specific selectors
  private get salesforceUsername() { return $('[data-aura-rendered-by*="username"], [name="username"]'); }
  private get salesforcePassword() { return $('[data-aura-rendered-by*="password"], [name="password"]'); }
  private get salesforceLoginBtn() { return $('[data-aura-rendered-by*="submit"], #Login'); }

  // ── Actions ─────────────────────────────────

  /**
   * Open login page URL in Safari
   */
  async open(loginUrl: string): Promise<void> {
    console.log(`[MobileWebLoginPage] Opening login page: ${loginUrl}`);
    await super.open(loginUrl);
    
    // Wait for page to load
    await browser.waitUntil(
      async () => (await browser.getTitle()).length > 0,
      { timeout: 15000, timeoutMsg: 'Page title not loaded' }
    );
    
    console.log(`[MobileWebLoginPage] Page loaded: ${await browser.getTitle()}`);
  }

  /**
   * Wait for login form to be visible
   */
  async waitForLoginForm(): Promise<void> {
    console.log('[MobileWebLoginPage] Waiting for login form...');
    
    try {
      // Try standard selectors first
      await this.waitForElement('#username', 15000);
    } catch {
      try {
        // Try Salesforce specific selectors
        await this.waitForElement('[name="username"]', 10000);
      } catch {
        throw new Error('[MobileWebLoginPage] Login form not found!');
      }
    }
  }

  /**
   * Login with credentials (supports different form types)
   */
  async login(credentials: UserCredentials): Promise<void> {
    console.log(`[MobileWebLoginPage] Logging in as ${credentials.username}...`);
    
    await this.waitForLoginForm();
    
    try {
      // Try standard form elements
      await this.usernameField.setValue(credentials.username);
      await this.passwordField.setValue(credentials.password);
      await this.loginButton.click();
    } catch {
      try {
        // Try Salesforce specific elements
        console.log('[MobileWebLoginPage] Using Salesforce-specific selectors...');
        await this.salesforceUsername.setValue(credentials.username);
        await this.salesforcePassword.setValue(credentials.password);
        await this.salesforceLoginBtn.click();
      } catch {
        // Manual input as last resort
        console.log('[MobileWebLoginPage] Using manual element location...');
        await this.setValue('[name="username"]', credentials.username);
        await this.setValue('[name="password"]', credentials.password);
        await this.click('input[type="submit"]');
      }
    }
    
    // Wait for navigation
    await browser.pause(3000);
  }

  /**
   * Check if login failed
   */
  async isLoginErrorVisible(): Promise<boolean> {
    try {
      return await this.errorMessage.isDisplayed();
    } catch {
      // Check for Salesforce specific error patterns
      try {
        const errorText = await browser.$('.loginError').isDisplayed();
        return errorText;
      } catch {
        return false;
      }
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

  /**
   * Check if "Remember Me" option is available and select it
   */
  async enableRememberMe(): Promise<void> {
    try {
      const rememberCheckbox = await $('input[type="checkbox"][name*="remember"]');
      if (await rememberCheckbox.isDisplayed()) {
        await rememberCheckbox.click();
        console.log('[MobileWebLoginPage] Remember Me enabled');
      }
    } catch {
      console.log('[MobileWebLoginPage] Remember Me option not found');
    }
  }

  /**
   * Handle mobile-specific interactions
   */
  async handleMobileKeyboard(): Promise<void> {
    // Dismiss keyboard if present
    await this.hideKeyboard();
    
    // Scroll to make login button visible
    try {
      await this.scrollToElement('input[type="submit"], .loginButton');
    } catch {
      await this.scrollDown();
    }
  }
}