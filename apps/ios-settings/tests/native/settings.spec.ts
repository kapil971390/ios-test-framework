import { describe, it } from 'mocha';

// ─────────────────────────────────────────────
//  Zero-config native example
//  Drives the built-in iOS Settings app, so it works on any
//  simulator with no app to install and no credentials to set.
//  Run it with: npm run test:example
// ─────────────────────────────────────────────
describe('Native iOS Example - Settings App', () => {

  it('should open the Settings app and navigate into General > About', async () => {
    const generalCell = await browser.$('~General');
    await generalCell.waitForDisplayed({ timeout: 15000 });
    await generalCell.click();

    const aboutCell = await browser.$('~About');
    await aboutCell.waitForDisplayed({ timeout: 10000 });
    await aboutCell.click();

    const nameCell = await browser.$('~Name');
    await nameCell.waitForDisplayed({ timeout: 10000 });

    expect(await nameCell.isDisplayed()).toBe(true);

    await browser.saveScreenshot('./allure-results/example-ios-settings-about.png');
  });
});
