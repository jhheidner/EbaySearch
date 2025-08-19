import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(path: string = '') {
        await this.page.goto(path);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    async waitForElement(locator: Locator, timeout: number = 10000) {
        await locator.waitFor({ timeout });
    }

    async clickElement(locator: Locator) {
        await locator.click();
    }

    async fillInput(locator: Locator, text: string) {
        await locator.fill(text);
    }

    async getText(locator: Locator): Promise<string> {
        return await locator.textContent() || '';
    }

    async isElementVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async takeScreenshot(name: string) {
        await this.page.screenshot({ path: `screenshots/${name}.png` });
    }
}
