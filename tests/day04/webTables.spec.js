import { test,expect } from "@playwright/test";

test("webTable", async ({ page }) => {
    await page.goto("https://practice.cydeo.com/web-tables");

    let table = await page.locator("//table[@id='ctl00_MainContent_orderGrid']");

    let rows = await table.locator("//tr").all();
    let column = await table.locator("//th").all();
    let cells = await table.locator("//td").all();

    expect(rows.length).toBe(9);
    expect(column.length).toBe(13);
    expect(cells.length).toBe(104);

    for(let cell of cells) {
        console.log(await cell.textContent());
    }
});



test("webTable practice2", async ({ page }) => {
    await page.goto("https://practice.cydeo.com/web-tables");

    let table = page.locator("//table[@id='ctl00_MainContent_orderGrid']");
    let rows = await table.locator("//tr").all();

    //create a loop that can print each cell's data of each row.
    
    for (let row of rows) {
        let cells = await row.locator("//td").all();
        if (cells.length > 2) {
            for (let i = 1; i < cells.length - 1; i++) {
                console.log(await cells[i].textContent());
            }
        }
    }
    


});    

test("webTable practice3", async ({ page }) => {
    await page.goto("https://practice.cydeo.com/web-tables");

    let table = page.locator("//table[@id='ctl00_MainContent_orderGrid']");
    table.locator("//input[@type='checkbox']");

    let checkBoxes = await table.locator("//input[@type='checkbox']").all();

    for (let checkBox of checkBoxes) {
        await checkBox.check();
        await expect(checkBox).toBeChecked();
    }



});





test("webTable practice4", async ({ page }) => {
    await page.goto("https://practice.cydeo.com/web-tables");
});

    