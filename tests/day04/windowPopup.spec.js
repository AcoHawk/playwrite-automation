import { test , expect } from "@playwright/test";

test("window pop-up practice", async ({ page }) => {
    // create event listener for monitoring window popups
    let promiseNewPageEvent = page.waitForEvent("popup");

    await page.goto("https://practice.cydeo.com/windows");

    await page.click("text='Click Here'");//triggers the popup event 
    await page.waitForTimeout(3000);

    let newPage = await promiseNewPageEvent;//await for the prose to be resolved

    await expect(newPage).toHaveTitle("New Window");
    await expect(page).toHaveTitle("Windows");
    await page.waitForTimeout(3000);
    
    await page.bringToFront();
    let firstWindowElement = page.getByText("Opening a new window");
    await expect(firstWindowElement).toBeVisible();
    await page.waitForTimeout(3000);

    await page.bringToFront();
    let secondWindiwElement = newPage.getByText("New Window");
    await expect(secondWindiwElement).toBeVisible();
    await page.waitForTimeout(3000);

});
    