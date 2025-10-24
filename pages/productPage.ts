import { type Page } from '@playwright/test';

export class ProductPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.locator('[data-test="shopping-cart-link"]').click();
    }

    async addtoCart(productName: string) {
        const productCode = productName.toLowerCase().replace(/\s/g, '-');
        await this.page.locator(`[data-test="add-to-cart-${productCode}"]`).click();
    }

}