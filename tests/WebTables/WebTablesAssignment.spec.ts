import { test, expect, Locator } from '@playwright/test';

test('Verify the Webtable Example 1', async ({ page }) => {
   await test.step('Open the employees web table', async () => {
      await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
   });

   await test.step('Find Luca Greco and verify the employee details', async () => {
      const table = page.locator('#employees-table');
      const nextPage = page.getByTestId('next-page');
      const EmpName = table.locator('tbody tr').filter({
         hasText : "Luca Greco"
      });

      while (await EmpName.count() === 0 && await nextPage.isEnabled()) {
         await nextPage.click();
      }

      const checkbox = EmpName.locator('input[type="checkbox"]');
      await expect(EmpName).toHaveCount(1);
      await checkbox.click();
      await expect(checkbox).toBeChecked();
   });
});