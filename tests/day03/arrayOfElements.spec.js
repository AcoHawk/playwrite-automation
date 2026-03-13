



/*
1. Verify that there are exatly 50 link elements within th <ul> tag.

2. Verify that each of the 50 link elements within the <ul> tag is visable & clickable 

3. Verify that each of the 50 link elements within the <ul> tag has a href attribute.
*/

import { test , expect} from '@playwright/test';

test.describe("Test Group", () => {

    let elements;

    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/");
        elements = await page.locator("//ul[@class='list-group']/li/a").all();
    });

    test("Verify that there are exatly 50 link elements within th <ul> tag.", async ({ page }) => {

        let elements = await page.locator("//ul[@class='list-group']/li/a").all();
        expect(elements.length).toBe(50);
        //expect(elements).toBegreaterthanorEqual(50);

    });



    test("Verify that each of the 50 link elements within the <ul> tag is visable & clickable ", async ({ page }) => {
    
        
        for (let e of elements) {
            await expect(e).toBeVisible();
            expect(await e.isVisible()).toBeTruthy();

            //-------------------------------------------------------

            await expect(e).toBeEnabled();
            expect(await e.isEnabled()).toBeTruthy();
        }

    });

    test("Verify that each of the 50 link elements within the <ul> tag has a href attribute.", async ({ page }) => {
    
        for (let e of elements) {
            await expect(e).toHaveAttribute("href");

            console.log(await e.getAttribute("href"));
        }
            
    });

});

