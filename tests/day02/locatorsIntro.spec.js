import { test } from '@playwright/test'; //new and recomened way to import

test("Simple Google Test", async ({page}) => {
    //test codes
    await page.goto("https://www.google.com/");
    await page.waitForTimeout(3000);

    let searchBox = page.locator("//textarea[@id='APjFqb']"); //locating the search box 

    //await searchBox.type("TrackHawk");
    await searchBox.fill("TrackHawk"); //if we have more than one element with the same locator, we can use index number to specify which one we want to interact with

    await page.waitForTimeout(3000);

    searchBox.press("Enter"); //pressing enter key to submit the search

    await page.waitForTimeout(3000);

}); 

/*
<textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id" 
aria-owns="Alh6id" autofocus="" title="Search" value="" aria-label="Search" 
placeholder="" aria-autocomplete="both" aria-expanded="true" aria-haspopup="false" 
autocapitalize="off" autocomplete="off" autocorrect="off" id="APjFqb" maxlength="2048" 
name="q" role="combobox" rows="1" spellcheck="false" data-ved="0ahUKEwia9_S85sOSAxXJLkQIHYo1F5oQ39UDCB0" 
style="" aria-activedescendant=""></textarea>
*/

//textarea[@class = 'gLFyf']
