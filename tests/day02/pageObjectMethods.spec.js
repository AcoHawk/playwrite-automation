import { test } from '@playwright/test'; //new and recomened way to import

test("Getting title of the page", async ({ page }) => {
    //test codes
    await page.goto("https://practice.cydeo.com");
    await page.waitForTimeout(3000);

    let actualTitle = await page.title();
    console.log(actualTitle);

});

test("Getting the current URL of the page", async ({ page }) => {
    await page.goto("https://practice.cydeo.com");
    await page.waitForTimeout(3000);

    let actualURL = page.url();
    console.log(actualURL);

});

test("Set the window size", async ({ page }) => {
    await page.goto("https://practice.cydeo.com");
    await page.waitForTimeout(3000);

    //await page.setViewportSize({ width: 1850, height: 1080 });
    //await page.waitForTimeout(3000); // no need to setport size it is automatic now bc we put it in the config file
});


