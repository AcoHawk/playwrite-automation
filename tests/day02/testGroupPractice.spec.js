import { test } from "@playwright/test";

test.describe("Cydeo Practice)", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/");
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(3000);
    });

    test("title of page", async ({ page }) => {
        console.log(await page.title());

    });

    test("URL of page ", async ({ page }) => {
        console.log(await page.url());

    });
    
});