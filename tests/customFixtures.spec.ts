import { test as base } from "@playwright/test";

type TestFixtures = {
  testData: { useremail: string; password: string };
};

const test = base.extend<TestFixtures>({
  testData: async ({}, use) => {
    const data = { useremail: "testuser@gmail.com", password: "testpassword" };

    await use(data);
  },
});

test("custome fixture example", async ({ page, testData }) => {
  await page.goto("https://practicesoftwaretesting.com", {
    waitUntil: "commit",
  });
  await page.getByRole("link", { name: "Sign in" }).click();
  await page.getByPlaceholder("Your email").fill(testData.useremail);
  await page.getByPlaceholder("Your password").fill(testData.password);
});
