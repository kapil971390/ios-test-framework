import { describe, it } from 'mocha';

// ─────────────────────────────────────────────
//  Zero-config mobile web example (Safari on iOS)
//  Same public test site as the desktop example, run through
//  Safari on a simulator/device via Appium.
//  Run it with: npm run test:mobile-web
//  Use this as the template for your own mobile-web tests.
// ─────────────────────────────────────────────
describe('Mobile Web Example - Login Form (Safari)', () => {

  it('should log in successfully with valid credentials', async () => {
    await browser.url('/login'); // resolved against apps/demo-login/app.config.json's baseUrl

    await $('#username').setValue('tomsmith');
    await $('#password').setValue('SuperSecretPassword!');
    await $('button[type="submit"]').click();

    const flash = await $('#flash');
    await flash.waitForDisplayed({ timeout: 10000 });
    expect(await flash.getText()).toContain('You logged into a secure area!');
  });
});
