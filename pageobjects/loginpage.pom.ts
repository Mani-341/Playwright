import { Locator, Page } from '@playwright/test';

export class LoginPage {

    public readonly emailInput: Locator;
    public readonly passwordInput: Locator;
    public readonly loginButton: Locator;

    constructor(page: Page) {
        this.emailInput = page.getByPlaceholder('Your email');
        this.passwordInput = page.getByPlaceholder('Your password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }
}