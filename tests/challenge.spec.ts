import { test, expect } from "@playwright/test";

test("Slow test example", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com", {waitUntil:'commit'});
  await page.waitForSelector('a[data-test="nav-sign-in"]');
  const element = await page.locator('a[data-test="nav-sign-in"]');
  await element.click();
  await expect(page).toHaveURL("https://practicesoftwaretesting.com/auth/login");
});