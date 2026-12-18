import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  // waitUntil: 'commit' is used to wait for the commit phase of the navigation, which means
  //  that the page has been fully loaded and rendered before proceeding with the next actions.
  //  This ensures that any subsequent interactions with the page elements will be reliable and
  //  not result in errors due to elements not being available yet.
  await page.goto('https://playwright.dev/' , {waitUntil:'commit'});
 // await page.getByRole('link', { name: 'Docs' }).click();
});