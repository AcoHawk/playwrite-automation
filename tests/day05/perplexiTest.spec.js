// @ts-check
import { test, expect, chromium } from '@playwright/test';

test('verify all links under ul.list-group are displayed and enabled', async ({ page }) => {
  // step 2: Navigate to the URL
  await page.goto('https://practice.cydeo.com/');

  // step 3: Verify URL contains "practice.cydeo"
  await expect(page).toHaveURL(/practice\.cydeo/);

  // step 4: Verify title is "Practice"
  await expect(page).toHaveTitle('Practice');

  // step 5: Verify all links under ul HTML tag are visible and clickable
  const links = page.locator("//ul[@class='list-group']//a");
  const count = await links.count();

  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    await expect(link, `Link at index ${i} should be visible`).toBeVisible();
    await expect(link, `Link at index ${i} should be enabled`).toBeEnabled();
  }
});


test('Search CYDEO on Google', async () => {
  // step1: Open chrome browser.
  const browser = await chromium.launch({ headless: false, channel: 'chrome' });
  const context = await browser.newContext();
  const page = await context.newPage();

  // step2: Navigate to "https://www.google.com/".
  await page.goto('https://www.google.com/');

  // step3: The title should be "Google".
  await expect(page).toHaveTitle('Google');

  // step4: Enter "CYDEO" in the searchbox and press enter key.
  const searchBox = page.locator("//textarea[@class='gLFyf']");
  await searchBox.fill('CYDEO');
  await searchBox.press('Enter');

  // step5: page title contains "CYDEO".
  await expect(page).toHaveTitle(/CYDEO/i);

  await browser.close();
});

