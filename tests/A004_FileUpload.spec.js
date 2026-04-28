const { test } = require('@playwright/test');
const path = require('path');

test('Upload a file', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  const testData = path.join(__dirname, 'SampleTest.txt');

  await page.setInputFiles('#file-upload', testData);
  await page.click('#file-submit');
});
