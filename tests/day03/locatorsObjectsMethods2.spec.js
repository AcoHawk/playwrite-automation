//create a new test from playwright test generator and name it locatorsObjectsMethods2.spec.js
//import and create 3 blank tests
import { test } from "@playwright/test";    

test.describe("Test Group ", () => {
    //create beforeEach that navigates to https://practice.cydeo.com/
    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/");
    }); 



    test("innerText()", async ({ page }) => {
        let headerElement = page.locator("//span[@class='h1y']");
        let acutalText = await headerElement.innerText();
        console.log(acutalText);

    });

    test("inputValue(): only works <input> , <textarea> , <select> retrives the input value", async ({ page }) => {  
        let inputLink = page.getByText("Inputs");
        await inputLink.click();
        
        let inputBox = page.locator("//input[@type='number']");
        await inputBox.type("12345");
        await page.waitForTimeout(3000);
        let actualValue = await inputBox.inputValue();
        console.log(actualValue);
    });

    test("getAttribue(): retrives attribute value ", async ({ page }) => {
        
        let abTestingLink = page.locator("text='A/B Testing'");

        let hrefLink = await abTestingLink.getAttribute("href");
        
        console.log(hrefLink);
    });  
});