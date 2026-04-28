const { test } = require('@playwright/test');

test('Count hyperlinks', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  const count = await page.locator('a').count();
  console.log("Total hyperlink count:", count);
});