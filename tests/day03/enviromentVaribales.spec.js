import { test } from '@playwright/test';

test.describe("Test group", () => {

    test("env-test", async ({ page }) => {
        console.log(process.env.PRACTICE_USERNAME);
        console.log(process.env.PRACTICE_PASSWORD);
        console.log(`Username is ${process.env.PRACTICE_USERNAME}`);
        console.log(`Password is ${process.env.PRACTICE_PASSWORD}`);
    });

    test("Bypass authentication by encoding the cridentails baesed64 format ", async ({ page }) => {
        let encodedCredentials = Buffer.from(`${process.env.PRACTICE_USERNAME}:${process.env.PRACTICE_PASSWORD}`).toString("base64");

        await page.setExtraHTTPHeaders({ "Authorization":`Basic ${encodedCredentials}` });
        await page.goto("https://practice.cydeo.com/basic_auth");
        await page.waitForTimeout(3000);
    });

});


