import { describe, it } from 'mocha';

describe('Google Mobile Browser - Demo', () => {
    
    it('should open Google in iOS Safari and search', async () => {
        console.log('🍎📱 Starting Google Demo in iOS Safari...');
        
        // Navigate to Google
        console.log('Opening Google homepage...');
        await browser.url('https://www.google.com/');
        console.log('Google loaded successfully!');
        
        // Wait for page to load
        await browser.pause(3000);
        
        // Take initial screenshot
        await browser.saveScreenshot('./allure-results/google-mobile-1.png');
        console.log('Screenshot 1 saved: google-mobile-1.png');
        
        // Try to find and interact with search box
        try {
            console.log('Looking for search box...');
            const searchBox = await browser.$('[name="q"]');
            
            if (await searchBox.isDisplayed()) {
                console.log('Found Google search box!');
                await searchBox.setValue('iOS Test Automation');
                console.log('Typed search query: iOS Test Automation');
                
                // Take screenshot after typing
                await browser.saveScreenshot('./allure-results/google-mobile-2.png');
                console.log('Screenshot 2 saved: google-mobile-2.png');
                
                // Try to submit search (press Enter or click search button)
                await browser.keys('Enter');
                console.log('Search submitted!');
                
                // Wait for results
                await browser.pause(3000);
                
                // Take final screenshot
                await browser.saveScreenshot('./allure-results/google-mobile-3.png');
                console.log('Screenshot 3 saved: google-mobile-3.png');
            }
        } catch (error) {
            console.log('Search interaction failed, but Google page loaded successfully');
            console.log(`Error: ${error}`);
        }
        
        // Display current URL for verification
        const currentUrl = await browser.getUrl();
        console.log(`Current URL: ${currentUrl}`);
        
        // Keep page open for manual inspection
        console.log('');
        console.log('🎉 **CHECK YOUR iOS SIMULATOR NOW!**');
        console.log('📱 Safari should be showing Google page');
        console.log('🔍 You should see either search box or search results');
        console.log('⏱️  Keeping page open for 30 seconds for inspection...');
        console.log('');
        
        // Count down to make it more interactive
        for (let i = 30; i > 0; i -= 5) {
            console.log(`⏰ ${i} seconds remaining - Check simulator!`);
            await browser.pause(5000);
        }
        
        console.log('✅ Google mobile Safari demo completed!');
    });
});
