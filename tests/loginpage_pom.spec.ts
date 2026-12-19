
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobjects/loginpage.pom';

test('Login test using Page Object Model', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('https://practicesoftwaretesting.com/auth/login');

    await loginPage.emailInput.fill('test123@gmail.com')
    await loginPage.passwordInput.fill('test123')
    await loginPage.loginButton.click()

    await expect(page).toHaveURL('https://practicesoftwaretesting.com/auth/login')   

});


