import { test, expect } from '@playwright/test';
import { TestData } from '../utils/TestData';
import { TestHelpers } from '../utils/TestHelpers';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test.describe('eBay Search Example Tests', () => {
    test('should search using test data from different categories', async ({ page }) => {
        // Get random search terms from different categories
        const electronicsTerm = TestData.getRandomSearchTerm('ELECTRONICS');
        const clothingTerm = TestData.getRandomSearchTerm('CLOTHING');
        const booksTerm = TestData.getRandomSearchTerm('BOOKS');
        
        // Test electronics search
        const electronicsResults = await TestHelpers.performSearch(page, electronicsTerm);
        await TestHelpers.verifySearchResults(electronicsResults);
        
        // Navigate back and test clothing search
        await page.goto('https://www.ebay.com');
        const clothingResults = await TestHelpers.performSearch(page, clothingTerm);
        await TestHelpers.verifySearchResults(clothingResults);
        
        // Navigate back and test books search
        await page.goto('https://www.ebay.com');
        const booksResults = await TestHelpers.performSearch(page, booksTerm);
        await TestHelpers.verifySearchResults(booksResults);
    });

    test('should demonstrate helper functions', async ({ page }) => {
        // Navigate to eBay
        await page.goto('https://www.ebay.com');
        
        // Wait for page load
        await TestHelpers.waitForPageLoad(page);
        
        // Verify page title
        await TestHelpers.verifyPageTitle(page, 'eBay');
        
        // Verify URL
        await TestHelpers.verifyUrl(page, 'ebay.com');
        
        // Take screenshot
        await TestHelpers.takeScreenshot(page, 'homepage');
        
        // Generate random string for testing
        const randomString = TestHelpers.generateRandomString(15);
        expect(randomString.length).toBe(15);
        
        // Test price parsing
        const priceString = '$123.45';
        const parsedPrice = TestHelpers.parsePrice(priceString);
        expect(parsedPrice).toBe(123.45);
    });
});
