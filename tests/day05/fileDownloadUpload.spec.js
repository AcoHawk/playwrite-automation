import { expect, test } from "@playwright/test";
import path from "path";
import fs from 'fs';

test("File download", async ({ page }) => {
    let promisedDownloadEvent = page.waitForEvent("download");
    
    await page.goto("https://practice.cydeo.com/download");

    await page.click("text='Insurance.jpg'");//triggers the download event

    let download = await promisedDownloadEvent;

    let downloadPath = path.join(__dirname, "./downloads",download.suggestedFilename());

    await download.saveAs(downloadPath);

    expect(fs.existsSync(downloadPath)).toBeTruthy();
});

test("File uploads ", async ({ page }) => {

    await page.goto("https://practice.cydeo.com/upload");
    
    path.join(__dirname, "./uploads", "testUpload.txt");

    await page.waitForTimeout(3000);

    await page.setInputFiles("//input[@id='file-upload]'", filePath);

    await expect(page.getByText("File Uploaded")).toBeVisible();






});