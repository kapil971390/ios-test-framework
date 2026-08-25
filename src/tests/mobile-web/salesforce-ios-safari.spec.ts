import { describe, it } from 'mocha';
import { EnvConfig } from '@config/env.config';

describe('Salesforce Mobile Safari Test', () => {
    
    before(async () => {
        console.log('Opening Salesforce in iOS Safari...');
        console.log(`Device: iPhone 17 Pro`);
        console.log(`URL: ${EnvConfig.market.baseUrl}`);
    });
    
    it('should open Salesforce login page in iOS Safari', async () => {
        // Navigate to Salesforce
        await browser.url(EnvConfig.market.baseUrl);
        
        // Wait for page to load
        await browser.waitUntil(
            async () => (await browser.getTitle()).toLowerCase().includes('salesforce'),
            {
                timeout: 30000,
                timeoutMsg: 'Salesforce page did not load within 30 seconds'
            }
        );
        
        const title = await browser.getTitle();
        const currentUrl = await browser.getUrl();
        
        console.log(`Page loaded successfully:`);
        console.log(`Title: ${title}`);
        console.log(`URL: ${currentUrl}`);
        
        // Take a screenshot
        await browser.saveScreenshot('./allure-results/salesforce-mobile-safari.png');
        console.log(`Screenshot saved: salesforce-mobile-safari.png`);
        
        // Check if login form elements are present
        try {
            const usernameField = await $('input[name="username"], #username, [data-se-id="username"]');
            const passwordField = await $('input[name="password"], #password, [data-se-id="password"]');
            
            if (await usernameField.isExisting()) {
                console.log(`Username field found`);
            }
            if (await passwordField.isExisting()) {
                console.log(`Password field found`);
            }
        } catch (error) {
            console.log(`Note: Login form elements detection: ${(error as Error).message}`);
        }
        
        // Wait for 5 seconds to observe the page
        console.log(`Holding page for 5 seconds to observe...`);
        await browser.pause(5000);
    });
    
    after(() => {
        console.log('Salesforce mobile test completed!\n');
    });
});
