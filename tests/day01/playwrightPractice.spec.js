import { test } from '@playwright/test'; //new and recomened way to import

test("Google Test", async ({ page }) => {
    //navigate to google.com
    await page.goto("https://www.google.com/");

    //pause for 3 seconds
    await page.waitForTimeout(3000);
});