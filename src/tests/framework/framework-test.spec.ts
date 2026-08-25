import { describe, it } from 'mocha';
import { EnvConfig } from '../../config/env.config';
import { getMarketConfig } from '../../config/market.config';
import { listApps, getAppConfig } from '../../config/app-registry';

describe('iOS Test Framework Setup Validation', () => {

    before(async () => {
        console.log('\niOS Test Framework - Validation Starting...');
        await browser.url('https://www.google.com');
    });

    it('should load environment configuration correctly', () => {
        console.log('Environment Configuration:');
        console.log(`Execution Mode: ${EnvConfig.mode}`);
        console.log(`App: ${EnvConfig.appName}`);
        console.log(`Market: ${EnvConfig.market.market}`);
        console.log(`Device: ${EnvConfig.deviceName} (${EnvConfig.platformVersion})`);
        console.log(`Appium: ${EnvConfig.appiumHost}:${EnvConfig.appiumPort}`);

        if (!EnvConfig.mode || !EnvConfig.market || !EnvConfig.deviceName) {
            throw new Error('Environment configuration failed to load');
        }
    });

    it('should support all target markets', () => {
        const markets = ['US', 'UK', 'EU', 'AU', 'IN'];

        console.log('🌍 Market Support:');
        markets.forEach(market => {
            const marketConfig = getMarketConfig(market);
            console.log(`  ${market}: ${marketConfig.locale} / ${marketConfig.timezone} / ${marketConfig.currency}`);

            if (!marketConfig.locale || !marketConfig.timezone || !marketConfig.currency) {
                throw new Error(`Market configuration failed for ${market}`);
            }
        });
    });

    it('should discover the built-in apps registry', () => {
        const apps = listApps();
        console.log(`📦 Registered apps: ${apps.join(', ')}`);

        for (const requiredApp of ['ios-settings', 'demo-login']) {
            if (!apps.includes(requiredApp)) {
                throw new Error(`Expected built-in app "${requiredApp}" to be registered under apps/`);
            }
            const config = getAppConfig(requiredApp);
            if (config.name !== requiredApp) {
                throw new Error(`App config mismatch for "${requiredApp}"`);
            }
        }
    });

    it('should validate WebDriverIO browser integration', async () => {
        console.log('WebDriverIO Browser Integration:');

        const title = await browser.getTitle();
        console.log(`Browser Title: ${title}`);
        console.log(`Browser URL: ${await browser.getUrl()}`);

        if (!title || title.length === 0) {
            throw new Error('Browser session failed');
        }
    });

    after(() => {
        console.log('iOS Test Framework - Validation Complete!\n');
    });
});
