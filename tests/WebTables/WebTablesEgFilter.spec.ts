// Import Playwright's test runner, assertions, and Locator type.
import { test, expect, Locator } from '@playwright/test';

// Define an asynchronous Playwright test named "Verify the Webtable Example 3".
test('Verify the Webtable Example 3', async ({ page }) => {
   // Navigate the browser page to the web table example URL.
   await page.goto("https://awesomeqa.com/webtable.html");
   // Locate a row in the element with ID "customers" and filter it to the row containing Helen Bennett.
   const helenRow = page.locator('#customers tr').filter({
      // Match only a matching row whose text includes "Helen Bennett".
      hasText : "Helen Bennett"
   });
   // Get the inner text of the third table cell (index 2) in Helen Bennett's row.
   const country = await helenRow.locator('td').nth(2).innerText();

   // Print the extracted country to the test output.
   console.log(`Helen Bennett is In - ${country}`);
   // Assert that Helen Bennett's third table cell contains the text "UK".
   await expect(helenRow.locator('td').nth(2)).toHaveText('UK');
});