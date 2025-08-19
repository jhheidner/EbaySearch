import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchResultsPage extends BasePage {
    // Locators
    readonly searchResultsContainer: Locator;
    readonly searchResultsList: Locator;
    readonly searchResultItems: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly categoryDropdown: Locator;
    readonly sortDropdown: Locator;
    readonly filterSidebar: Locator;
    readonly priceFilter: Locator;
    readonly conditionFilter: Locator;
    readonly locationFilter: Locator;
    readonly paginationContainer: Locator;
    readonly nextPageButton: Locator;
    readonly previousPageButton: Locator;
    readonly resultsCount: Locator;
    readonly noResultsMessage: Locator;

    constructor(page: Page) {
        super(page);
        
        // Initialize locators
        this.searchResultsContainer = page.locator('#srp-river-results');
        this.searchResultsList = page.locator('.srp-results');
        this.searchResultItems = page.locator('.s-item');
        this.searchInput = page.locator('#gh-ac');
        this.searchButton = page.locator('#gh-btn');
        this.categoryDropdown = page.locator('#gh-cat');
        this.sortDropdown = page.locator('#gh-sort');
        this.filterSidebar = page.locator('.x-flyout__body');
        this.priceFilter = page.locator('[data-testid="price-filter"]');
        this.conditionFilter = page.locator('[data-testid="condition-filter"]');
        this.locationFilter = page.locator('[data-testid="location-filter"]');
        this.paginationContainer = page.locator('.pagination');
        this.nextPageButton = page.locator('.pagination__next');
        this.previousPageButton = page.locator('.pagination__prev');
        this.resultsCount = page.locator('.srp-controls__count-heading');
        this.noResultsMessage = page.locator('.srp-no-results');
    }

    async waitForSearchResults() {
        await this.waitForElement(this.searchResultsContainer);
    }

    async getSearchResultsCount(): Promise<number> {
        const countText = await this.getText(this.resultsCount);
        const match = countText.match(/(\d+)/);
        return match ? parseInt(match[1]) : 0;
    }

    async getFirstSearchResultTitle(): Promise<string> {
        const firstResult = this.searchResultItems.first();
        const titleElement = firstResult.locator('.s-item__title');
        return await this.getText(titleElement);
    }

    async clickFirstSearchResult() {
        const firstResult = this.searchResultItems.first();
        await this.clickElement(firstResult);
    }

    async clickSearchResultByIndex(index: number) {
        const result = this.searchResultItems.nth(index);
        await this.clickElement(result);
    }

    async getSearchResultPrice(index: number): Promise<string> {
        const result = this.searchResultItems.nth(index);
        const priceElement = result.locator('.s-item__price');
        return await this.getText(priceElement);
    }

    async sortBy(sortOption: string) {
        await this.sortDropdown.selectOption({ label: sortOption });
        await this.page.waitForLoadState('domcontentloaded');
    }

    async filterByPrice(minPrice?: string, maxPrice?: string) {
        if (minPrice) {
            const minInput = this.priceFilter.locator('input[placeholder*="Min"]');
            await this.fillInput(minInput, minPrice);
        }
        if (maxPrice) {
            const maxInput = this.priceFilter.locator('input[placeholder*="Max"]');
            await this.fillInput(maxInput, maxPrice);
        }
        await this.page.waitForLoadState('domcontentloaded');
    }

    async filterByCondition(condition: string) {
        const conditionCheckbox = this.conditionFilter.locator(`text=${condition}`);
        await this.clickElement(conditionCheckbox);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async filterByLocation(location: string) {
        const locationCheckbox = this.locationFilter.locator(`text=${location}`);
        await this.clickElement(locationCheckbox);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async goToNextPage() {
        if (await this.nextPageButton.isEnabled()) {
            await this.clickElement(this.nextPageButton);
            await this.waitForSearchResults();
        }
    }

    async goToPreviousPage() {
        if (await this.previousPageButton.isEnabled()) {
            await this.clickElement(this.previousPageButton);
            await this.waitForSearchResults();
        }
    }

    async searchForNewTerm(searchTerm: string) {
        await this.fillInput(this.searchInput, searchTerm);
        await this.clickElement(this.searchButton);
        await this.waitForSearchResults();
    }

    async isNoResultsDisplayed(): Promise<boolean> {
        return await this.isElementVisible(this.noResultsMessage);
    }

    async getNoResultsMessage(): Promise<string> {
        return await this.getText(this.noResultsMessage);
    }

    async getAllSearchResultTitles(): Promise<string[]> {
        const titles: string[] = [];
        const count = await this.searchResultItems.count();
        
        for (let i = 0; i < count; i++) {
            const titleElement = this.searchResultItems.nth(i).locator('.s-item__title');
            const title = await this.getText(titleElement);
            titles.push(title);
        }
        
        return titles;
    }

    async addToWatchlist(index: number) {
        const result = this.searchResultItems.nth(index);
        const watchlistButton = result.locator('.s-item__watchlist');
        await this.clickElement(watchlistButton);
    }

    async addToCart(index: number) {
        const result = this.searchResultItems.nth(index);
        const cartButton = result.locator('.s-item__add-to-cart');
        await this.clickElement(cartButton);
    }
}
