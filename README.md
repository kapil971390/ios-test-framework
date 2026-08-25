# 🍎 iOS Test Automation Framework

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](tsconfig.json)
[![WebdriverIO](https://img.shields.io/badge/WebdriverIO-9.x-e57200)](https://webdriver.io)

A **reusable, batteries-included** TypeScript test automation framework for iOS. Point it at your own app, and it drives:

- 📱 **Native iOS apps** — Appium + XCUITest
- 🌐 **Mobile Safari** — real device or simulator
- 🖥️ **Desktop web** — Chrome / Safari / Firefox

It ships with a **working example that runs immediately after `npm install`** — no app, credentials, or account required — so you can confirm your setup works before wiring in your own app.

---

## Why this framework

Most Appium starters give you one config and leave the rest to you. This one gives you:

- A single **Page Object Model** base class (`BasePage`) that works across all three modes (native / mobile-web / web)
- Environment-driven config (`.env`) — no hardcoded devices, URLs, or credentials
- Allure reporting, auto screenshots on failure, and retry/backoff helpers out of the box
- A clean separation between the **framework core** (`src/`) and **app-specific tests** (your specs, plus a full [Salesforce reference example](examples/salesforce))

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

cp .env.template .env    # defaults work out of the box for the example below
```

### Run the zero-config example

In one terminal, start Appium:

```bash
npm run appium:start
```

In another, run the built-in example — it drives the iOS Settings app, so there's nothing else to install:

```bash
npm run test:example
```

If that passes, Appium + your simulator + the framework are all wired up correctly. Now point it at your own app.

---

## Add Your Own iOS App

### 1. Configure your app

Edit `.env`:

```bash
EXEC_MODE=native
BUNDLE_ID=com.yourcompany.yourapp   # or APP_PATH=/path/to/YourApp.app
DEVICE_NAME=iPhone 15
PLATFORM_VERSION=17.0
```

### 2. Write a page object

```typescript
// src/pages/native/MyLoginPage.ts
import { BasePage } from '../BasePage';
import type { UserCredentials } from '../../types/framework.types';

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

### 3. Write a test

```typescript
// src/tests/native/my-login.spec.ts
import { MyLoginPage } from '../../pages/native/MyLoginPage';
import { TestHelper } from '../../utils/TestHelper';

describe('My App - Login', () => {
  it('should log in with valid credentials', async () => {
    const loginPage = new MyLoginPage();
    await loginPage.login(TestHelper.getCredentials());
    // assertions...
  });
});
```

### 4. Run it

```bash
npm run test:native
```

Same pattern applies for `src/tests/mobile-web/` (`npm run test:mobile-web`) and `src/tests/web/` (`npm run test:web`) — same `BasePage`, same Page Object Model, different capabilities under the hood.

Want a fuller reference before writing your own? See the complete working example in [`examples/salesforce/`](examples/salesforce) — native login, mobile Safari, and desktop web, all three modes for one real app.

---

## Project Structure

```
├── src/
│   ├── config/              # Environment & market configuration
│   ├── pages/                # Framework's BasePage + your page objects
│   │   ├── native/
│   │   ├── mobile-web/
│   │   └── web/
│   ├── tests/                 # Your test specs (+ zero-config examples)
│   ├── utils/                # TestHelper: retries, waits, credentials
│   └── types/                # Shared TypeScript types
├── examples/
│   └── salesforce/            # Full reference implementation (all 3 modes)
├── wdio.*.conf.ts             # One WebdriverIO config per execution mode
├── .env.template              # Copy to .env and fill in your values
└── allure-results/            # Generated test reports
```

---

## Configuration Reference

All config is environment-driven — see [`.env.template`](.env.template) for the full list. Key variables:

| Variable           | Description                          | Example                        |
|---------------------|---------------------------------------|---------------------------------|
| `EXEC_MODE`         | Which mode to run                     | `native` \| `mobile-web` \| `web` |
| `DEVICE_NAME`       | Simulator/device name                 | `iPhone 15`                     |
| `PLATFORM_VERSION`  | iOS version                           | `17.0`                          |
| `BUNDLE_ID`         | Your app's bundle identifier          | `com.yourcompany.yourapp`       |
| `APP_PATH`          | Path to `.app` / `.ipa` (optional)    | `./builds/MyApp.app`            |
| `BASE_URL`          | Web app URL (web / mobile-web modes)  | `https://app.example.com`       |
| `APP_USERNAME` / `APP_PASSWORD` | Test user credentials     | —                                |
| `MARKET`            | Region/locale variant                 | `US` \| `UK` \| `EU` \| `AU` \| `IN` |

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
| `npm run test:example` | Zero-config native demo (iOS Settings app) |
| `npm run test:native` | Run your native app tests |
| `npm run test:mobile-web` | Run your mobile Safari tests |
| `npm run test:web` | Run your desktop web tests |
| `npm run test:all` | Run all three modes |
| `npm run test:example:salesforce:native` \| `:mobile-web` \| `:web` | Full reference example |
| `npm run typecheck` | TypeScript type-check without emitting |
| `npm run build` | Compile to `dist/` |

---

## CI/CD

A ready-to-use GitHub Actions workflow ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) type-checks and builds the project on every push and PR using a `macos-latest` runner. Extend it with your own simulator boot + `npm run test:*` steps once your app is wired in.

---

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines. In short:

1. Use the existing `BasePage` pattern for new page objects
2. Keep the framework core (`src/`) app-agnostic — app-specific examples belong in `examples/`
3. Run `npm run typecheck` before opening a PR

If this project is useful to you, consider ⭐ **starring the repo** — it helps others find it.

---

## License

MIT © [kapil971390](https://github.com/kapil971390) — see [LICENSE](LICENSE).

You're free to use, modify, and distribute this framework (including commercially), as long as the original copyright notice is kept. Don't strip the license and pass it off as your own.
