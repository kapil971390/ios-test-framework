import type { ChainablePromiseElement } from 'webdriverio';

// WebDriverIO global types
declare global {
  const browser: WebdriverIO.Browser;
  const driver: WebdriverIO.Browser;
  const $: WebdriverIO.Browser['$'];
  const $$: WebdriverIO.Browser['$$'];
  var expect: any; // expect-webdriverio
}

// ─────────────────────────────────────────────
//  BasePage
//  All page objects extend this class.
//  Works for native app, mobile-web & desktop web.
// ─────────────────────────────────────────────
export abstract class BasePage {

  // ── Navigation ──────────────────────────────

  /**
   * Open a URL (web / mobile-web only).
   * For native pages override this method.
   */
  async open(path: string = ''): Promise<void> {
    await browser.url(path);
  }

  // ── Element Interactions ─────────────────────

  async click(selector: string): Promise<void> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout: 10000 });
    await el.click();
  }

  async setValue(selector: string, value: string): Promise<void> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout: 10000 });
    await el.clearValue();
    await el.setValue(value);
  }

  async getText(selector: string): Promise<string> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout: 10000 });
    return el.getText();
  }

  async isDisplayed(selector: string): Promise<boolean> {
    try {
      const el = await $(selector);
      return await el.isDisplayed();
    } catch {
      return false;
    }
  }

  // ── Waits ────────────────────────────────────

  async waitForElement(
    selector: string,
    timeout: number = 15000
  ): Promise<ChainablePromiseElement> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout });
    return el;
  }

  async waitForUrl(urlPart: string, timeout: number = 15000): Promise<void> {
    await browser.waitUntil(
      async () => {
        const url = await browser.getUrl();
        return url.includes(urlPart);
      },
      { timeout, timeoutMsg: `URL did not include "${urlPart}" within ${timeout}ms` }
    );
  }

  // ── Scroll (native + web) ────────────────────

  async scrollDown(): Promise<void> {
    await browser.execute('window.scrollBy(0, 500)');
  }

  async scrollToElement(selector: string): Promise<void> {
    const el = await $(selector);
    await el.scrollIntoView();
  }

  // ── Screenshot ───────────────────────────────

  async takeScreenshot(name: string): Promise<void> {
    await browser.saveScreenshot(`./allure-results/${name}-${Date.now()}.png`);
  }

  // ── Keyboard ─────────────────────────────────

  async hideKeyboard(): Promise<void> {
    try {
      await driver.hideKeyboard();
    } catch {
      // not available in web mode — safe to ignore
    }
  }
}
