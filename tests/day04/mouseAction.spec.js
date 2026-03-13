import { test } from "@playwright/test";

    
test.describe("test group", () => {
    
    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/");
        await page.waitForTimeout(3000);
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(3000);
    });
    

    test("left click", async ({ page }) => {
        page.click("text='A/B Testing'");
    });

    test("right click", async ({ page }) => {
        page.click("text='A/B Testing'", { button: "right" });

    });

    test("hover", async ({ page }) => {
        page.click("text='Hovers'");
        //await page.waitForTimeout(3000);
        //await page.hover("//img[@src='/img/avatar-blank.jpg']");

        let elements = await page.locator("//img[@src='/img/avatar-blank.jpg']").all();
        for (let each of elements) {
            await each.hover();
            await page.waitForTimeout(1000);
            await each.hover();
        }


    });

    test("mouse wheel scroll", async ({ page }) => {
        await page.mouse.wheel(0, 4000);
        
    });

    test("Mouse Action Test", async ({ page }) => {
        let inputLink = page.getByText("Inputs");
        inputLink.scrollIntoViewIfNeeded();
        await page.waitForTimeout(3000);
        await inputLink.click();



    });

    test("drag and drop", async({ page }) => {
        await page.click("text='Drag and Drop'");

        await page.waitForTimeout(3000);

        await page.dragAndDrop("//div[@id='column-a']", "//div[@id='column-b']");

    });
});