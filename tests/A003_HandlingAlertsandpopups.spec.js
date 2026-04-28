const { test } = require('@playwright/test');

test('Handle alert popups', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  await page.click("button[onclick='jsAlert()']");

  page.on('dialog', async dialog => {
    console.log('Alert message:', dialog.message());
    await dialog.accept();  
  });

  
});