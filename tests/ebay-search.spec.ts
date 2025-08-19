import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test.describe('eBay Search Functionality', () => {
    let homePage: HomePage;
    let searchResultsPage: SearchResultsPage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        searchResultsPage = new SearchResultsPage(page);
        await homePage.navigateToHomePage();
    });

    test('should display home page with search functionality', async ({ page }) => {
        // Verify page title contains eBay
        const title = await homePage.getTitle();
        expect(title).toContain('eBay');

        // Verify search input is visible (with retry logic)
        let isSearchVisible = false;
        for (let i = 0; i < 3; i++) {
            isSearchVisible = await homePage.isSearchInputVisible();
            if (isSearchVisible) break;
            await page.waitForTimeout(2000);
        }
        expect(isSearchVisible).toBeTruthy();

        // Verify search button is enabled (with retry logic)
        let isSearchButtonEnabled = false;
        for (let i = 0; i < 3; i++) {
            isSearchButtonEnabled = await homePage.isSearchButtonEnabled();
            if (isSearchButtonEnabled) break;
            await page.waitForTimeout(2000);
        }
        expect(isSearchButtonEnabled).toBeTruthy();
    });

    test('should perform basic search and display results', async ({ page }) => {
        const searchTerm = 'laptop';
        
        // Perform search
        await homePage.searchForItem(searchTerm);
        
        // Wait for search results
        await searchResultsPage.waitForSearchResults();
        
        // Verify search results are displayed
        const resultsCount = await searchResultsPage.getSearchResultsCount();
        expect(resultsCount).toBeGreaterThan(0);
        
        // Verify first result has a title
        const firstResultTitle = await searchResultsPage.getFirstSearchResultTitle();
        expect(firstResultTitle).toBeTruthy();
        expect(firstResultTitle.length).toBeGreaterThan(0);
    });

    test('should search with category filter', async ({ page }) => {
        const searchTerm = 'phone';
        const category = 'Cell Phones & Accessories';
        
        // Perform search with category
        await homePage.searchForItem(searchTerm, category);
        
        // Wait for search results
        await searchResultsPage.waitForSearchResults();
        
        // Verify results are displayed
        const resultsCount = await searchResultsPage.getSearchResultsCount();
        expect(resultsCount).toBeGreaterThan(0);
    });

    test('should handle search with no results', async ({ page }) => {
        const searchTerm = 'xyz123nonexistentitem';
        
        // Perform search
        await homePage.searchForItem(searchTerm);
        
        // Wait for page to load
        await page.waitForLoadState('domcontentloaded');
        
        // Check if no results message is displayed
        const hasNoResults = await searchResultsPage.isNoResultsDisplayed();
        if (hasNoResults) {
            const noResultsMessage = await searchResultsPage.getNoResultsMessage();
            expect(noResultsMessage).toBeTruthy();
        }
    });

    test('should navigate through search result pages', async ({ page }) => {
        const searchTerm = 'book';
        
        // Perform search
        await homePage.searchForItem(searchTerm);
        await searchResultsPage.waitForSearchResults();
        
        // Get first page results
        const firstPageTitles = await searchResultsPage.getAllSearchResultTitles();
        
        // Try to go to next page
        await searchResultsPage.goToNextPage();
        
        // Get second page results
        const secondPageTitles = await searchResultsPage.getAllSearchResultTitles();
        
        // Verify we have results on both pages
        expect(firstPageTitles.length).toBeGreaterThan(0);
        expect(secondPageTitles.length).toBeGreaterThan(0);
    });
});
