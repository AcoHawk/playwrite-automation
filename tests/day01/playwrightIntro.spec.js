//const {test} = require('@playwright/test');


import {test} from '@playwright/test'; //new and recomened way to import

test("Simple Google Test", async ({page}) => { 
    //test codes
    await page.goto("https://www.google.com/");
    await page.waitForTimeout(3000);
}); //call back funtion
       

