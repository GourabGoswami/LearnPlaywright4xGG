import { test, expect } from '@playwright/test';

test('Print all rows in webtable', async ({ page }) => {
   await page.goto("https://awesomeqa.com/webtable1.html");

   const rows = page.locator('table[summary="Sample Table"] tbody tr');
   const rowCount = await rows.count();

   for(let i=0;i< rowCount; i++){

        const rowsData = await rows.nth(i).locator('td').allInnerTexts();
        console.log(`Row ${i + 1}:`, rowsData);

   }





});