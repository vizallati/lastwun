import { type Page } from '@playwright/test';

export class CartPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.locator('[data-test="shopping-cart-link"]').click();
    }

}