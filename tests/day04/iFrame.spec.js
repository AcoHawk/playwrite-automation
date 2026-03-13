import { test, expect } from "@playwright/test";

test("iFrame Test", async ({ page }) => {
    await page.goto("https://practice.cydeo.com/iframe");

    let myFrame = page.frameLocator("//iframe[@id='mce_0_ifr']");
    let elementInsideFrame = myFrame.locator("//body[@id='tinymce']");
    await elementInsideFrame.clear();
    await elementInsideFrame.fill("Hello CYDEO");
    await page.waitForTimeout(3000);
    await expect(elementInsideFrame).toHaveText("Hello CYDEO");

});