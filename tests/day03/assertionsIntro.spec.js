import {expect, test} from "@playwright/test";

test.describe("Test Group ", () => {
    //create beforeEach that navigates to https://practice.cydeo.com/
    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/");
        await expect(page).toHaveTitle("Practice"); //verifying the title of  the page
        expect (await page.title()).toBe("Practice"); //verifying the title of  the page

    });

    test("verify CheckBoxes", async ({ page }) => {

        await page.getByText("Checkboxes").click();
        let firstCheckBox = page.locator("input#box1");
        let secondCheckBox = page.locator("input#box2");

        await firstCheckBox.check();
        await secondCheckBox.check();

        expect(firstCheckBox).toBeChecked();
        expect(secondCheckBox).toBeChecked();
        //------------------------

        expect(await firstCheckBox.isChecked()).toBeTruthy();
        expect(await secondCheckBox.isChecked()).toBeTruthy();

    }); 

    test("verify checkboxes are unchecked", async ({ page }) => {  
        await page.getByText("Checkboxes").click();
        let firstCheckBox = page.locator("input#box1");
        let secondCheckBox = page.locator("input#box2");

        await firstCheckBox.uncheck();
        await secondCheckBox.uncheck();


        expect(firstCheckBox).not.toBeChecked();
        expect(secondCheckBox).not.toBeChecked();

        
        //----------------------------------
        expect(await firstCheckBox.isChecked()).toBeFalsy();
        expect(await secondCheckBox.isChecked()).toBeFalsy();


    }); 

    test("verify text of the element", async ({ page }) => {
        let headerElement = page.locator("span.h1y");
        expect(headerElement).toHaveText("Test Automation Practice"); //verifying the text of the element

        let actualText = await headerElement.innerText();
        expect(actualText).toEqual("Test Automation Practice"); //verifying the text of the element
    }); 

}); 