# Example: Salesforce Mobile App

A complete reference implementation built on top of the framework's `BasePage`, covering all three execution modes for one real app: **native login**, **mobile Safari**, and **desktop web**.

Use this as a template when wiring up your own app — the structure (`pages/` + `tests/`) mirrors what's described in the main [README](../../README.md#add-your-own-ios-app).

## Running it

```bash
cp ../../.env.template ../../.env   # if you haven't already
# set APP_USERNAME / APP_PASSWORD in .env to a Salesforce sandbox login

npm run test:example:salesforce:native      # native app (requires the Salesforce app installed)
npm run test:example:salesforce:mobile-web  # Safari on iOS
npm run test:example:salesforce:web         # desktop browser
```

The mobile-web and desktop-web tests target `https://login.salesforce.com` by default — override with `SALESFORCE_LOGIN_URL` in `.env` if you're testing against a sandbox.

## Structure

```
examples/salesforce/
├── pages/
│   ├── native/       # SalesforceLoginPage, SalesforceHomePage (Appium + XCUITest)
│   ├── mobile-web/    # MobileWebLoginPage (Safari on iOS)
│   └── web/           # WebLoginPage (Chrome/Safari/Firefox, incl. Lightning selectors)
├── tests/              # One spec per mode
├── data/               # Sample market test data
└── wdio.*.conf.ts       # WebdriverIO config per mode, scoped to this example
```

This example is provided for reference only and isn't affiliated with or endorsed by Salesforce.
