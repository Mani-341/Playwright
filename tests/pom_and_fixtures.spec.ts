// Page Object Model with custom fixtures
import { test, expect } from '../pageobjects/reusable_fixtures'

test('should login using POM', async ({ page, loginPage }) => {
  await page.goto('https://practicesoftwaretesting.com/auth/login', { waitUntil: 'commit' })

 await loginPage.login('test@example.com', 'pass123')
 
await expect(page).toHaveURL('https://practicesoftwaretesting.com/auth/login')   
})