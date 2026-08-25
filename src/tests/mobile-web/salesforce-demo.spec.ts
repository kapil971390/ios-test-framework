import { describe, it } from 'mocha';

describe('Salesforce iOS Safari Demo', () => {
    
    before(async () => {
        console.log('Opening Salesforce in iOS Safari...');
        console.log('Device: iPhone 17 Pro');  
        console.log('URL: https://login.salesforce.com');
    });
    
    it('should open Salesforce and keep it running for demo', async () => {
        console.log('[iOS Safari] Opening Salesforce login page');
        
        // Navigate to Salesforce
        await browser.url('https://login.salesforce.com/');
        console.log('Salesforce page loaded successfully!');
        
        // Take screenshot
        await browser.saveScreenshot('./allure-results/salesforce-ios-demo.png');
        console.log('Screenshot saved!');
        
        // Get URL to confirm
        const currentUrl = await browser.getUrl();
        console.log(`Current URL: ${currentUrl}`);
        
        // Wait for observation (you can see Salesforce in simulator)
        console.log('Waiting 30 seconds for you to observe Salesforce in iOS simulator...');
        await browser.pause(30000);
        
        console.log('Demo complete! Salesforce successfully opened in iOS simulator');
    });
});
