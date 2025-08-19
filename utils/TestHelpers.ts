import { Page, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

export class TestHelpers {
    /**
     * Perform a search and return the results page
     */
    static async performSearch(page: Page, searchTerm: string, category?: string): Promise<SearchResultsPage> {
        const homePage = new HomePage(page);
        const searchResultsPage = new SearchResultsPage(page);
        
        await homePage.navigateToHomePage();
        await homePage.searchForItem(searchTerm, category);
        await searchResultsPage.waitForSearchResults();
        
        return searchResultsPage;
    }

    /**
     * Verify search results are displayed
     */
    static async verifySearchResults(searchResultsPage: SearchResultsPage): Promise<void> {
        const resultsCount = await searchResultsPage.getSearchResultsCount();
        expect(resultsCount).toBeGreaterThan(0);
        
        const firstResultTitle = await searchResultsPage.getFirstSearchResultTitle();
        expect(firstResultTitle).toBeTruthy();
        expect(firstResultTitle.length).toBeGreaterThan(0);
    }

    /**
     * Verify no results are displayed
     */
    static async verifyNoResults(searchResultsPage: SearchResultsPage): Promise<void> {
        const hasNoResults = await searchResultsPage.isNoResultsDisplayed();
        expect(hasNoResults).toBeTruthy();
        
        const noResultsMessage = await searchResultsPage.getNoResultsMessage();
        expect(noResultsMessage).toBeTruthy();
    }

    /**
     * Wait for page to be fully loaded
     */
    static async waitForPageLoad(page: Page): Promise<void> {
        await page.waitForLoadState('domcontentloaded');
    }

    /**
     * Take a screenshot with timestamp
     */
    static async takeScreenshot(page: Page, name: string): Promise<void> {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        await page.screenshot({ 
            path: `screenshots/${name}_${timestamp}.png`,
            fullPage: true 
        });
    }

    /**
     * Verify URL contains expected path
     */
    static async verifyUrl(page: Page, expectedPath: string): Promise<void> {
        const currentUrl = page.url();
        expect(currentUrl).toContain(expectedPath);
    }

    /**
     * Verify page title contains expected text
     */
    static async verifyPageTitle(page: Page, expectedText: string): Promise<void> {
        const title = await page.title();
        expect(title).toContain(expectedText);
    }

    /**
     * Retry operation with exponential backoff
     */
    static async retryOperation<T>(
        operation: () => Promise<T>,
        maxRetries: number = 3,
        baseDelay: number = 1000
    ): Promise<T> {
        let lastError: Error;
        
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                return await operation();
            } catch (error) {
                lastError = error as Error;
                
                if (attempt === maxRetries) {
                    throw lastError;
                }
                
                const delay = baseDelay * Math.pow(2, attempt);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
        
        throw lastError!;
    }

    /**
     * Generate random string for testing
     */
    static generateRandomString(length: number = 10): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    /**
     * Format price string to number
     */
    static parsePrice(priceString: string): number {
        const cleaned = priceString.replace(/[^0-9.]/g, '');
        return parseFloat(cleaned) || 0;
    }

    /**
     * Check if element is visible and clickable
     */
    static async isElementClickable(page: Page, selector: string): Promise<boolean> {
        try {
            const element = page.locator(selector);
            await element.waitFor({ state: 'visible', timeout: 5000 });
            return await element.isEnabled();
        } catch {
            return false;
        }
    }

    /**
     * Scroll to element
     */
    static async scrollToElement(page: Page, selector: string): Promise<void> {
        const element = page.locator(selector);
        await element.scrollIntoViewIfNeeded();
    }

    /**
     * Wait for element to be visible and stable
     */
    static async waitForElementStable(page: Page, selector: string, timeout: number = 5000): Promise<void> {
        const element = page.locator(selector);
        await element.waitFor({ state: 'visible', timeout });
        // Add a small delay to ensure element is stable
        await page.waitForTimeout(100);
    }
}
