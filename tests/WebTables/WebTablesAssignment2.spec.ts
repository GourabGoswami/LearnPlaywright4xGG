import { test, expect } from '@playwright/test';

test('Verify the Webtable Example 2', async ({ page }) => {
   const table = page.locator('#employees-table');
   const nextPage = page.getByTestId('next-page');

   await test.step('Open the employees web table', async () => {
      await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
      await table.scrollIntoViewIfNeeded();
   });

   await test.step("Find Luca Greco and print role and email", async () => {
      const employeeRow = table.locator('tbody tr').filter({
         hasText: "Luca Greco"
      });

      while (await employeeRow.count() === 0 && await nextPage.isEnabled()) {
         await nextPage.click();
      }

      await expect(employeeRow).toHaveCount(1);
      const role = await employeeRow.locator('[data-col="role"]').innerText();
      const email = await employeeRow.locator('[data-col="email"]').innerText();

      console.log(`Luca Greco's Role is - ${role}`);
      console.log(`Luca Greco's Email is - ${email}`);
   });

   await test.step("Find Mia Hoffmann and print role and email", async () => {
      const employeeRow = table.locator('tbody tr').filter({
         hasText: "Mia Hoffmann"
      });

      while (await employeeRow.count() === 0 && await nextPage.isEnabled()) {
         await nextPage.click();
      }

      await expect(employeeRow).toHaveCount(1);
      const role = await employeeRow.locator('[data-col="role"]').innerText();
      const email = await employeeRow.locator('[data-col="email"]').innerText();

      console.log(`Mia Hoffmann's Role is - ${role}`);
      console.log(`Mia Hoffmann's Email is - ${email}`);
   });
});