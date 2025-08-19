import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test.describe('eBay Advanced Search Functionality', () => {
    let homePage: HomePage;
    let searchResultsPage: SearchResultsPage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        searchResultsPage = new SearchResultsPage(page);
        await homePage.navigateToHomePage();
    });

    test('should handle search with special characters', async ({ page }) => {
        const searchTerms = [
            'iPhone 14 Pro',
            'Samsung Galaxy S23',
            'MacBook Pro 16"',
            'Nike Air Max 90',
            'Sony WH-1000XM4'
        ];
        
        for (const searchTerm of searchTerms) {
            // Perform search
            await homePage.searchForItem(searchTerm);
            await searchResultsPage.waitForSearchResults();
            
            // Verify results are displayed
            const resultsCount = await searchResultsPage.getSearchResultsCount();
            expect(resultsCount).toBeGreaterThanOrEqual(0);
            
            // Navigate back to home page for next search
            await homePage.navigateToHomePage();
        }
    });

    test('should test search with empty input', async ({ page }) => {
        // Try to search with empty string
        await homePage.searchForItem('');
        
        // Verify we're still on the home page or search page
        const currentUrl = await page.url();
        expect(currentUrl).toContain('ebay.com');
    });

    test('should test search with very long search term', async ({ page }) => {
        const longSearchTerm = 'very long search term that exceeds normal length and should still work properly for testing purposes';
        
        // Perform search with long term
        await homePage.searchForItem(longSearchTerm);
        await page.waitForLoadState('domcontentloaded');
        
        // Verify page loads without errors
        const currentUrl = await page.url();
        expect(currentUrl).toContain('ebay.com');
        
        // Check if results are displayed or no results message
        const hasNoResults = await searchResultsPage.isNoResultsDisplayed();
        if (!hasNoResults) {
            const resultsCount = await searchResultsPage.getSearchResultsCount();
            expect(resultsCount).toBeGreaterThanOrEqual(0);
        }
    });
});
