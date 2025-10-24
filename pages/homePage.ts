import { type Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('');
    }

    async login(username: string, password: string) {
        await this.page.locator('[data-test="username"]').click();
        await this.page.locator('[data-test="username"]').fill('standard_user');
        await this.page.locator('[data-test="username"]').press('Tab');
        await this.page.locator('[data-test="password"]').fill('secret_sauce');
        await this.page.locator('[data-test="login-button"]').click();
    }
}