import { test } from '@playwright/test';

test.describe("Test group", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/javascript_alerts");
    });

    test("regular Alert", async ({ page }) => {
        page.on("dialog", async (alert) => {
            console.log(`Alert Message: ${alert.message()}`);
            await page.waitForTimeout(3000);
        alert.accept();
    });
        
        let jsAlertButton = await page.locator("//button[@onclick='jsAlert()']");
        await jsAlertButton.click();
        await page.waitForTimeout(3000);

    });

    test("Conformation Alert", async ({ page }) => {

        page.on("dialog", async (alert) => {
            console.log(`Alert Message: ${alert.message()}`);
            await page.waitForTimeout(3000);
            await alert.dismiss();
        });

        let clickForJSAlertButton = await page.locator("//button[@onclick='jsConfirm()']");
        await clickForJSAlertButton.click();
        await page.waitForTimeout(3000);

    });

    test("Prompt Alert", async ({ page }) => {

        page.on("dialog", async (alert) => {
            console.log(`Alert Message: ${alert.message()}`);
            await page.waitForTimeout(3000);
            await alert.accept("Cydeo");

        
        });

        let clickForJSPromptButton = await page.locator("//button[@onclick='jsPrompt()']");
        await clickForJSPromptButton.click();
        await page.waitForTimeout(3000);
        
    });

});