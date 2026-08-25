import { BasePage } from '../../../../src/pages/BasePage';
import type { UserCredentials } from '../../../../src/types/framework.types';

// ─────────────────────────────────────────────
//  Desktop Web Login Page
//  Chrome/Safari/Firefox browser ke liye
// ─────────────────────────────────────────────
export class WebLoginPage extends BasePage {

  // ── Selectors (Standard CSS) ────────────────
  private get usernameField() { return $('#username'); }
  private get passwordField() { return $('#password'); }
  private get loginButton()   { return $('input[type="submit"], button[type="submit"], .loginButton'); }
  private get errorMessage()  { return $('.loginError, .error, #error'); }
  private get forgotPasswordLink() { return $('a[href*="forgot"]'); }
  private get rememberMeCheckbox() { return $('input[type="checkbox"][name*="remember"]'); }
  
  // Salesforce Lightning specific selectors
  private get lightningUsername() { return $('[data-aura-rendered-by*="username"], [name="username"]'); }
  private get lightningPassword() { return $('[data-aura-rendered-by*="password"], [name="password"]'); }
  private get lightningLoginBtn() { return $('[data-aura-rendered-by*="submit"], #Login'); }
  private get lightningSpinner()  { return $('.slds-spinner, .loading'); }

  // ── Actions ─────────────────────────────────

  /**
   * Open login page URL in desktop browser
   */
  async open(loginUrl: string): Promise<void> {
    console.log(`[WebLoginPage] Opening login page: ${loginUrl}`);
    await super.open(loginUrl);
    
    // Wait for page to load completely
    await browser.waitUntil(
      async () => (await browser.getTitle()).length > 0,
      { timeout: 20000, timeoutMsg: 'Page title not loaded' }
    );
    
    // Wait for any initial loading to complete
    await this.waitForPageReady();
    
    console.log(`[WebLoginPage] Page loaded: ${await browser.getTitle()}`);
  }

  /**
   * Wait for page to be fully ready
   */
  async waitForPageReady(): Promise<void> {
    // Wait for loading spinners to disappear
    try {
      await browser.waitUntil(
        async () => !(await this.lightningSpinner.isDisplayed()),
        { timeout: 10000 }
      );
    } catch {
      // Spinner might not be present, continue
    }
    
    // Wait for login form
    await this.waitForLoginForm();
  }

  /**
   * Wait for login form to be visible
   */
  async waitForLoginForm(): Promise<void> {
    console.log('[WebLoginPage] Waiting for login form...');
    
    try {
      // Try standard selectors first
      await this.waitForElement('#username', 15000);
    } catch {
      try {
        // Try Salesforce Lightning specific selectors
        await this.waitForElement('[name="username"]', 10000);
      } catch {
        throw new Error('[WebLoginPage] Login form not found!');
      }
    }
  }

  /**
   * Login with credentials (supports different form types)
   */
  async login(credentials: UserCredentials, rememberMe: boolean = false): Promise<void> {
    console.log(`[WebLoginPage] Logging in as ${credentials.username}...`);
    
    await this.waitForLoginForm();
    
    try {
      // Try standard form elements
      await this.usernameField.setValue(credentials.username);
      await this.passwordField.setValue(credentials.password);
      
      if (rememberMe) {
        await this.enableRememberMe();
      }
      
      await this.loginButton.click();
    } catch {
      try {
        // Try Salesforce Lightning specific elements
        console.log('[WebLoginPage] Using Lightning-specific selectors...');
        await this.lightningUsername.setValue(credentials.username);
        await this.lightningPassword.setValue(credentials.password);
        
        if (rememberMe) {
          await this.enableRememberMe();
        }
        
        await this.lightningLoginBtn.click();
      } catch {
        // Manual input as last resort
        console.log('[WebLoginPage] Using manual element location...');
        await this.setValue('[name="username"]', credentials.username);
        await this.setValue('[name="password"]', credentials.password);
        await this.click('input[type="submit"]');
      }
    }
    
    // Wait for navigation or loading
    await this.waitForLoginComplete();
  }

  /**
   * Wait for login process to complete
   */
  async waitForLoginComplete(): Promise<void> {
    console.log('[WebLoginPage] Waiting for login to complete...');
    
    // Wait for either successful navigation or error message
    await browser.waitUntil(
      async () => {
        const currentUrl = await browser.getUrl();
        const hasError = await this.isLoginErrorVisible();
        
        // Either URL changed (success) or error appeared
        return !currentUrl.includes('/login') || hasError;
      },
      { 
        timeout: 20000, 
        timeoutMsg: 'Login did not complete within 20 seconds' 
      }
    );
    
    await browser.pause(2000); // Additional wait for page stabilization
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
        const errorText = await browser.$('.loginError, .slds-has-error').isDisplayed();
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
      try {
        // Try Lightning specific error
        return await browser.$('.slds-form-error').getText();
      } catch {
        return '';
      }
    }
  }

  /**
   * Enable "Remember Me" option if available
   */
  async enableRememberMe(): Promise<void> {
    try {
      if (await this.rememberMeCheckbox.isDisplayed()) {
        await this.rememberMeCheckbox.click();
        console.log('[WebLoginPage] Remember Me enabled');
      }
    } catch {
      console.log('[WebLoginPage] Remember Me option not found');
    }
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
    await browser.pause(2000);
  }
}