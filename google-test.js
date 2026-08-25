// Simple Google test for Safari
const { remote } = require('webdriverio');

(async () => {
    console.log('🍎 Starting Safari browser...');
    
    const browser = await remote({
        logLevel: 'info',
        capabilities: {
            browserName: 'safari',
            'safari:automaticInspection': false,
            'safari:automaticProfiling': false
        }
    });
    
    try {
        console.log('🌐 Opening Google...');
        await browser.url('https://www.google.com');
        
        console.log('📱 Getting page title...');
        const title = await browser.getTitle();
        console.log(`Page title: ${title}`);
        
        console.log('🔍 Searching for "WebDriverIO"...');
        const searchBox = await browser.$('input[name="q"]');
        await searchBox.setValue('WebDriverIO iOS testing');
        await browser.keys('Enter');
        
        await browser.pause(3000);
        console.log('✅ Search completed successfully!');
        
        // Keep browser open for 10 seconds
        console.log('🕐 Keeping browser open for 10 seconds...');
        await browser.pause(10000);
        
    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await browser.deleteSession();
        console.log('🔚 Browser closed');
    }
})();
