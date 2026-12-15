import { test, expect } from '@playwright/test';

test('Verify the Webtable Example 1', async ({ page }) => {
   await test.step('Open the employees web table', async () => {
      await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
   });

   await test.step('Find Luca Greco and verify the employee details', async () => {
      const table = page.locator('#employees-table');
      const nextPage = page.getByTestId('next-page');
      const employeeRow = table.locator('tbody tr').filter({
         hasText : "Luca Greco"
      });

      while (await employeeRow.count() === 0 && await nextPage.isEnabled()) {
         await nextPage.click();
      }

      await expect(employeeRow).toHaveCount(1);
      await expect(employeeRow.locator('[data-col="role"]')).toHaveText('SDET');
      await expect(employeeRow.locator('[data-col="email"]')).toHaveText('luca@tta.dev');
   });
});