import { describe, it } from 'mocha';

// ─────────────────────────────────────────────
//  Zero-config desktop web example
//  Runs against a public, purpose-built test site
//  (the-internet.herokuapp.com), so it works with no setup.
//  Run it with: npm run test:web
//  Use this as the template for your own web tests.
// ─────────────────────────────────────────────
describe('Desktop Web Example - Login Form', () => {

  it('should log in successfully with valid credentials', async () => {
    await browser.url('/login'); // resolved against apps/demo-login/app.config.json's baseUrl

    await $('#username').setValue('tomsmith');
    await $('#password').setValue('SuperSecretPassword!');
    await $('button[type="submit"]').click();

    const flash = await $('#flash');
    await flash.waitForDisplayed({ timeout: 10000 });
    expect(await flash.getText()).toContain('You logged into a secure area!');
  });

  it('should show an error with invalid credentials', async () => {
    await browser.url('/login'); // resolved against apps/demo-login/app.config.json's baseUrl

    await $('#username').setValue('invalid-user');
    await $('#password').setValue('wrong-password');
    await $('button[type="submit"]').click();

    const flash = await $('#flash');
    await flash.waitForDisplayed({ timeout: 10000 });
    expect(await flash.getText()).toContain('Your username is invalid!');
  });
});
