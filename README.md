# 🍎📱 iOS Mobile Automation Framework

**Complete scalable test automation framework** jo **Native iOS Apps**, **Mobile Web** aur **Desktop Web** - teeno ko handle karta hai!

## 🚀 Features

✅ **Multi-Platform Support**
- **Native iOS App** automation (Appium + XCUITest)  
- **Mobile Web** automation (Safari on iOS)
- **Desktop Web** automation (Chrome/Safari/Firefox)

✅ **Multi-Market Ready**
- US, UK, EU, AU, IN markets pre-configured
- Easy to add new markets

✅ **Framework Highlights**
- TypeScript + WebDriverIO + Appium
- Page Object Model design
- Allure reporting
- Parallel execution support
- CI/CD ready

✅ **Salesforce App Focus**
- Pre-built Salesforce login flows
- Ready for expansion to other apps

---

## 🛠️ Setup

### Prerequisites

```bash
# Install Node.js (v16+)
brew install node

# Install Appium globally
npm install -g appium

# Install iOS driver
appium driver install xcuitest

# Install Xcode (from App Store)
# Install iOS Simulator
```

### Project Setup

```bash
# Clone and setup
cd /path/to/your/project
npm install

# Copy environment template
cp .env.template .env

# Update .env with your values
nano .env
```

### iOS Simulator Setup

```bash
# List available simulators
xcrun simctl list devices

# Boot a simulator
xcrun simctl boot "iPhone 15"

# Install Salesforce app (if testing native)
# Download .app file and install via Xcode or command line
```

---

## 🧪 Usage

### Run Tests by Mode

```bash
# Native iOS App tests
npm run test:native

# Mobile Web (Safari) tests  
npm run test:mobile-web

# Desktop Web tests
npm run test:web

# All test modes
npm run test:all
```

### Run Tests by Market

```bash
# US Market
npm run test:us

# UK Market  
npm run test:uk

# EU Market
npm run test:eu
```

### Environment Variables

```bash
# Change execution mode
EXEC_MODE=mobile-web npm run test:mobile-web

# Change market
MARKET=UK npm run test:native

# Change browser
BROWSER=safari npm run test:web

# Run headless
HEADLESS=true npm run test:web
```

---

## 📁 Project Structure

```
├── src/
│   ├── config/           # Environment & market configurations
│   ├── pages/           # Page Object Models
│   │   ├── native/      # Native iOS app pages
│   │   ├── mobile-web/  # Mobile web pages
│   │   └── web/         # Desktop web pages
│   ├── tests/           # Test specifications
│   ├── utils/           # Helper functions
│   ├── types/           # TypeScript types
│   └── data/            # Test data per market
├── wdio.*.conf.ts       # WebDriverIO configurations
└── allure-results/      # Test reports
```

---

## 🎯 Adding New Features

### Add New Market

1. **Update market config:**
```typescript
// src/config/market.config.ts
const MARKET_CONFIGS = {
  // ...existing markets
  CA: {
    market: 'CA',
    baseUrl: 'https://ca.salesforce.com',
    locale: 'en-CA', 
    timezone: 'America/Toronto',
    currency: 'CAD',
  },
};
```

2. **Add market test data:**
```typescript
// src/data/{markets}/ca-market-data.ts
export const CAMarketData = {
  testUsers: { /* ... */ },
  urls: { /* ... */ },
  // ...
};
```

### Add New App/Page

1. **Create page objects:**
```typescript
// src/pages/native/NewAppPage.ts
export class NewAppPage extends BasePage {
  // selectors & actions
}
```

2. **Add test specs:**
```typescript
// src/tests/native/new-app.spec.ts
describe('New App Tests', () => {
  // test cases
});
```

### Add New Test Mode

1. **Create new config:**
```typescript
// wdio.new-mode.conf.ts
export const config = {
  // configuration for new mode
};
```

2. **Add npm script:**
```json
{
  "scripts": {
    "test:new-mode": "EXEC_MODE=new-mode wdio run wdio.new-mode.conf.ts"
  }
}
```

---

## 📊 Reporting

### Allure Reports

```bash
# Generate report
npm run allure:generate

# Open report
npm run allure:open

# Serve report (live)
npm run allure:serve
```

### Screenshots

- Auto-captured on test failures
- Stored in `allure-results/` folder
- Attached to Allure reports

---

## 🔧 Configuration

### Key Environment Variables

| Variable | Description | Values |
|----------|-------------|---------|
| `EXEC_MODE` | Test execution mode | `native`, `mobile-web`, `web` |
| `MARKET` | Target market | `US`, `UK`, `EU`, `AU`, `IN` |
| `DEVICE_NAME` | iOS device/simulator | `iPhone 15`, `iPhone 15 Pro` |
| `BUNDLE_ID` | iOS app bundle ID | `com.salesforce.chatter` |
| `SF_USERNAME` | Salesforce username | `user@company.com` |
| `SF_PASSWORD` | Salesforce password | `SecurePassword123!` |

### WebDriverIO Configurations

- **`wdio.native.conf.ts`** - Native iOS app (Appium + XCUITest)
- **`wdio.mobile-web.conf.ts`** - Safari on iOS device/simulator  
- **`wdio.web.conf.ts`** - Desktop browsers (Chrome/Safari/Firefox)

---

## 🚀 CI/CD Integration

### GitHub Actions Example

```yaml
name: iOS Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm install
      - run: npm run test:web  # Start with web tests
      
      # Add iOS simulator tests
      - run: |
          xcrun simctl boot "iPhone 15"
          npm run test:mobile-web
```

---

## 🤝 Contributing

1. **Follow the pattern:** Use existing page objects as templates
2. **Add tests:** Every new feature should have corresponding tests  
3. **Update docs:** Keep this README updated
4. **Multi-market:** Consider market differences when adding features

---

## 📞 Support

Agar koi issue aaye ya questions hon:

1. Check existing test examples in `/src/tests/`
2. Review page object implementations  
3. Verify environment configuration
4. Check Appium server logs

**Happy Testing! 🎉**
