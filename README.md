# 🍎 iOS Test Automation Framework

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](tsconfig.json)
[![WebdriverIO](https://img.shields.io/badge/WebdriverIO-9.x-e57200)](https://webdriver.io)

A **reusable, multi-app** TypeScript test automation framework for iOS. Onboard any number of iOS apps into the same framework — each with its own config, page objects, and tests — and it drives:

- 📱 **Native iOS apps** — Appium + XCUITest
- 🌐 **Mobile Safari** — real device or simulator
- 🖥️ **Desktop web** — Chrome / Safari / Firefox

It ships with **working zero-config examples** that run immediately after `npm install` — no app, credentials, or account required — so you can confirm your setup works before onboarding a real app.

---

## Why this framework

Most Appium starters give you one config for one app and leave the rest to you. This one gives you:

- An **app registry** (`apps/<name>/`) — plug in any number of iOS apps side by side, each with its own bundle ID, URLs, and credentials, without touching the framework core
- An **onboarding CLI** (`npm run onboard`) that scaffolds a new app's config, page objects, and starter tests for you
- A single **Page Object Model** base class (`BasePage`) that works across all three modes (native / mobile-web / web)
- Allure reporting, auto screenshots on failure, and retry/backoff helpers out of the box
- A clean separation between the **framework core** (`src/`) and every onboarded **app** (`apps/<name>/`) — the core never needs to know which apps exist

---

## Quick Start

### Prerequisites

```bash
brew install node                     # Node.js 18+
npm install -g appium
appium driver install xcuitest
# Install Xcode from the App Store, then open it once to install the iOS Simulator
```

### Setup

```bash
git clone https://github.com/kapil971390/ios-test-framework.git
cd ios-test-framework
npm install

cp .env.template .env    # defaults work out of the box for the examples below
```

### Run the zero-config examples

In one terminal, start Appium:

```bash
npm run appium:start
```

In another:

```bash
npm run test:example      # drives the built-in iOS Settings app — nothing else to install
npm run test:web          # drives a public demo login page in Chrome
npm run test:mobile-web   # same demo, through Safari on the simulator
```

If those pass, Appium + your simulator + the framework are all wired up correctly. Now onboard a real app.

---

## Onboard Your Own iOS App

### Option A — the CLI (recommended)

```bash
npm run onboard
```

It'll ask for an app slug, which modes you need (native / mobile-web / web), the bundle ID / base URL, and whether it needs login credentials — then scaffolds everything under `apps/<name>/`: config, starter page objects, and starter specs, ready to fill in and run.

### Option B — by hand

Create `apps/<name>/app.config.json`:

```json
{
  "name": "my-app",
  "displayName": "My App",
  "native": { "bundleId": "com.yourcompany.yourapp" },
  "web": { "baseUrl": "https://app.example.com" },
  "credentials": { "usernameEnvVar": "MY_APP_USERNAME", "passwordEnvVar": "MY_APP_PASSWORD" }
}
```

Add a page object under `apps/my-app/pages/native/MyLoginPage.ts`:

```typescript
import { BasePage } from '../../../../src/pages/BasePage';
import type { UserCredentials } from '../../../../src/types/framework.types';

export class MyLoginPage extends BasePage {
  private get usernameField() { return $('~username_field'); }
  private get passwordField() { return $('~password_field'); }
  private get loginButton()   { return $('~login_button'); }

  async login(credentials: UserCredentials): Promise<void> {
    await this.usernameField.setValue(credentials.username);
    await this.passwordField.setValue(credentials.password);
    await this.loginButton.click();
  }
}
```

And a test under `apps/my-app/tests/native/login.spec.ts`:

```typescript
import { MyLoginPage } from '../../pages/native/MyLoginPage';
import { TestHelper } from '../../../../src/utils/TestHelper';

describe('My App - Login', () => {
  it('should log in with valid credentials', async () => {
    const loginPage = new MyLoginPage();
    await loginPage.login(TestHelper.getCredentials('my-app'));
    // assertions...
  });
});
```

### Run it

```bash
# add MY_APP_USERNAME / MY_APP_PASSWORD to .env if the app needs credentials
APP_NAME=my-app npm run test:native
```

Same pattern for `apps/my-app/tests/mobile-web/` (`APP_NAME=my-app npm run test:mobile-web`) and `apps/my-app/tests/web/` (`APP_NAME=my-app npm run test:web`) — same `BasePage`, same Page Object Model, different capabilities under the hood.

Want a fuller reference before onboarding your own? See the complete working example in [`apps/salesforce/`](apps/salesforce) — native login, mobile Safari, and desktop web, all three modes for one real app.

---

## Project Structure

```
├── src/                        # Framework core — app-agnostic, never edited per app
│   ├── config/                  # env.config, market.config, app-registry (loads apps/*)
│   ├── pages/BasePage.ts        # Base class every page object extends
│   ├── tests/                   # Framework's own smoke tests
│   ├── utils/TestHelper.ts      # Credentials, retries, waits
│   └── types/                   # Shared TypeScript types (incl. AppConfig)
├── apps/                       # 📦 One folder per onboarded app
│   ├── ios-settings/             # Zero-config example (built-in Settings app)
│   ├── demo-login/               # Zero-config example (public demo site)
│   ├── salesforce/                # Full reference example (all 3 modes)
│   └── <your-app>/                # Created by `npm run onboard`
│       ├── app.config.json          # bundleId / baseUrl / credential env var names
│       ├── pages/{native,mobile-web,web}/
│       └── tests/{native,mobile-web,web}/
├── scripts/onboard.ts          # The onboarding CLI
├── wdio.*.conf.ts               # One WebdriverIO config per execution mode,
│                                 #   parameterized by APP_NAME
├── .env.template                # Copy to .env — device, mode, and credentials
└── allure-results/              # Generated test reports
```

---

## Configuration Reference

Per-app settings (bundle ID, URLs, credential variable names) live in `apps/<name>/app.config.json`. The `.env` file (see [`.env.template`](.env.template)) covers everything cross-cutting:

| Variable           | Description                          | Example                        |
|---------------------|---------------------------------------|---------------------------------|
| `EXEC_MODE`         | Which mode to run                     | `native` \| `mobile-web` \| `web` |
| `APP_NAME`          | Which `apps/<name>` to drive          | `salesforce`                    |
| `DEVICE_NAME`       | Simulator/device name                 | `iPhone 15`                     |
| `PLATFORM_VERSION`  | iOS version                           | `17.0`                          |
| `MARKET`            | Locale variant (timezone/currency)    | `US` \| `UK` \| `EU` \| `AU` \| `IN` |
| `<APP>_USERNAME` / `<APP>_PASSWORD` | Per-app test credentials, named in that app's `app.config.json` | `SALESFORCE_USERNAME` |
| `BUNDLE_ID` / `APP_PATH` / `BASE_URL` | Optional overrides of the current app's config (handy in CI) | — |

---

## Reporting

```bash
npm run allure:generate   # generate the HTML report
npm run allure:open       # open it
npm run allure:serve      # generate + serve in one step
```

Screenshots are captured automatically on failure and attached to the Allure report.

---

## Available Scripts

| Script | What it does |
|---|---|
| `npm run onboard` | Interactively scaffold a new app under `apps/` |
| `npm run apps:list` | List every app currently registered under `apps/` |
| `npm run test:example` | Zero-config native demo (iOS Settings app) |
| `npm run test:native` | Run `APP_NAME`'s native tests (defaults to `ios-settings`) |
| `npm run test:mobile-web` | Run `APP_NAME`'s mobile Safari tests (defaults to `demo-login`) |
| `npm run test:web` | Run `APP_NAME`'s desktop web tests (defaults to `demo-login`) |
| `npm run test:all` | Run all three modes for `APP_NAME` |
| `npm run typecheck` | TypeScript type-check without emitting |
| `npm run build` | Compile to `dist/` |

Prefix any `test:*` script with `APP_NAME=<name>` to target a specific onboarded app, e.g. `APP_NAME=salesforce npm run test:native`.

---

## CI/CD

A ready-to-use GitHub Actions workflow ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) type-checks and builds the project on every push and PR using a `macos-latest` runner. Extend it with your own simulator boot + `APP_NAME=<name> npm run test:*` steps once your app is onboarded.

---

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines. In short:

1. Use the existing `BasePage` pattern for new page objects
2. Keep the framework core (`src/`) app-agnostic — app-specific code belongs in `apps/<name>/`
3. Run `npm run typecheck` before opening a PR

If this project is useful to you, consider ⭐ **starring the repo** — it helps others find it.

---

## License

MIT © [kapil971390](https://github.com/kapil971390) — see [LICENSE](LICENSE).

You're free to use, modify, and distribute this framework (including commercially), as long as the original copyright notice is kept. Don't strip the license and pass it off as your own.
