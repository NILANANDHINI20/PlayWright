import { test, expect } from "@playwright/test";

test("TC01_Launch Browser and take Screenshot",async ({page}) => {

  // Navigate to the website
  await page.goto('https://www.amazon.in/');

  // Take a screenshot
  await page.screenshot({ path: 'Amazon.png', fullPage: true });

 });
