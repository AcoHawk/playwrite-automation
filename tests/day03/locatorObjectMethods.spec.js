//import and create 3 blank tests
import { test } from "@playwright/test";

test.describe("Test Group ", () => {

    //create beforeEach that navigates to https://practice.cydeo.com/
    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/");
    });

    //create afterEach that waits for 3 seconds
    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(3000);
    });


    test("Check(); checks radio button and check boxes if they arent checked", async ({ page }) => {
        //test code

        let checkBoxLink = page.locator("text=Checkboxes");
        await checkBoxLink.click();

        await page.waitForTimeout(3000);

        let chechBox1 = page.locator("//input[@id='box1']");
        await chechBox1.check();
        
    });

    test("Uncheck", async ({ page }) => {
        //test code

        let checkBoxLink = page.locator("text=Checkboxes");
        await checkBoxLink.click();

        await page.waitForTimeout(3000);

        let chechBox2 = page.locator("//input[@id='box2']");
        await chechBox2.uncheck();

        await page.waitForTimeout(3000);

    });

    test("Select Option", async ({ page }) => {
        //test code 

        let dropdownLink = page.getByText("Dropdown");
        await dropdownLink.click();

        await page.waitForTimeout(3000);

        let simpleDropdown = page.locator("//select[@id='dropdown']");
        //await simpleDropdown.selectOption("1");
        //await simpleDropdown.selectOption({ label: "Option 1" }); //we can also select by label or value    
        await simpleDropdown.selectOption({index: 1}); //we can also select by index number

    }); 

});