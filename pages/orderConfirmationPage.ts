import { type Page ,expect } from '@playwright/test';

export class OrderConfirmationPage {
    readonly page: Page;
    readonly confirmationMessage: string;
    readonly orderInstructions: string;

    constructor(page: Page) {
        this.page = page;
        this.confirmationMessage = "Thank you for your order!"
        this.orderInstructions = "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
    }


    async verifyOrderPlacement() {
        expect(this.page.locator('[data-test="complete-header"]')).toHaveText(this.confirmationMessage);
        expect(this.page.locator('[data-test="complete-text"]')).toHaveText(this.orderInstructions);
    }
}