import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    // Locators
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly categoryDropdown: Locator;
    readonly advancedSearchLink: Locator;
    readonly signInLink: Locator;
    readonly registerLink: Locator;
    readonly cartIcon: Locator;
    readonly watchlistIcon: Locator;

    constructor(page: Page) {
        super(page);
        
        // Initialize locators
        this.searchInput = page.locator('#gh-ac');
        this.searchButton = page.locator('#gh-search-btn');
        this.categoryDropdown = page.locator('#gh-cat');
        this.advancedSearchLink = page.locator('a[href*="advanced-search"]');
        this.signInLink = page.locator('#gh-eb-u a[href*="signin"]');
        this.registerLink = page.locator('#gh-eb-u a[href*="register"]');
        this.cartIcon = page.locator('#gh-cart');
        this.watchlistIcon = page.locator('#gh-wl');
    }

    async navigateToHomePage() {
        await this.navigateTo('/');
        await this.waitForPageLoad();
        // Wait a bit more for dynamic content to load
        await this.page.waitForTimeout(2000);
    }

    async searchForItem(searchTerm: string, category?: string) {
        // Fill search input
        await this.fillInput(this.searchInput, searchTerm);
        
        // Select category if provided
        if (category) {
            await this.selectCategory(category);
        }
        
        // Click search button
        await this.clickElement(this.searchButton);
        
        // Wait for search results to load
        await this.page.waitForLoadState('domcontentloaded');
    }

    async selectCategory(category: string) {
        await this.categoryDropdown.selectOption({ label: category });
    }

    async clickAdvancedSearch() {
        await this.clickElement(this.advancedSearchLink);
    }

    async clickSignIn() {
        await this.clickElement(this.signInLink);
    }

    async clickRegister() {
        await this.clickElement(this.registerLink);
    }

    async clickCart() {
        await this.clickElement(this.cartIcon);
    }

    async clickWatchlist() {
        await this.clickElement(this.watchlistIcon);
    }

    async getSearchInputValue(): Promise<string> {
        return await this.searchInput.inputValue();
    }

    async isSearchInputVisible(): Promise<boolean> {
        try {
            await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
            return await this.isElementVisible(this.searchInput);
        } catch (error) {
            console.log('Search input not found or not visible');
            return false;
        }
    }

    async isSearchButtonEnabled(): Promise<boolean> {
        try {
            await this.searchButton.waitFor({ state: 'visible', timeout: 10000 });
            return await this.searchButton.isEnabled();
        } catch (error) {
            console.log('Search button not found or not enabled');
            return false;
        }
    }
}
