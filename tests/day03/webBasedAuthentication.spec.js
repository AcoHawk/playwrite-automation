import { test } from '@playwright/test';

test.describe("Test group", () => {

    test("Bypass authentication by enbedding credentials in URL", async ({ page }) => {
        await page.goto("https://admin:admin@practice.cydeo.com/basic_auth");
        await page.waitForTimeout(3000);
    });

    test("Bypass authentication by encoding the cridentails baesed64 format ", async ({ page }) => {
        let encodedCredentials = Buffer.from("admin:admin").toString("base64");

        await page.setExtraHTTPHeaders({ "Authorization": `Basic ${encodedCredentials}` });
        await page.goto("https://practice.cydeo.com/basic_auth");
        await page.waitForTimeout(3000);
    });

    


    });
