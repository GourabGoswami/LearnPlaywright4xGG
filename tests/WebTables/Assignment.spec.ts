import { test, expect } from '@playwright/test';

test('Verify assignment functionality in Web Table', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForLoadState('domcontentloaded');

    const letters = 'abcdefghijklmnopqrstuvwxyz';
    const generateRandomName = () => Array.from(
        { length: 6 },
        () => letters[Math.floor(Math.random() * letters.length)]
    ).join('');
    const randomFirstName = generateRandomName();
    const randomLastName = generateRandomName();
    const randomEmployeeId = String(Math.floor(1000 + Math.random() * 9000));

    await page.getByRole('textbox', { name: 'Username', exact: true }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password', exact: true }).fill('admin123');
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await page.getByRole('link', { name: 'PIM' }).click();
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
    await page.getByRole('button', { name: 'Add' }).click();
    await page.waitForURL(/pim\/addEmployee/);

    await page.getByRole('textbox', { name: 'First Name', exact: true }).fill(randomFirstName);
    await page.getByRole('textbox', { name: 'Last Name', exact: true }).fill(randomLastName);

    const employeeId = page.getByText('Employee Id', { exact: true }).locator('xpath=following::input[1]');
    await employeeId.waitFor({ state: 'visible' });
    await employeeId.fill(randomEmployeeId);

    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByText('Successfully Saved')).toBeVisible();
    await expect(page).toHaveURL(/pim\/viewPersonalDetails/, { timeout: 120000 });

    await expect(page.getByText('Employee Id', { exact: true }).locator('xpath=following::input[1]')).toHaveValue(randomEmployeeId);

    const empList = page.locator('div[role="table"]');
    await page.getByRole('link', { name: 'PIM', exact: true }).click();
    await expect(page).toHaveURL(/pim\/viewEmployeeList/);

    const employeeIdSearch = page.getByText('Employee Id', { exact: true }).locator('xpath=following::input[1]');
    await employeeIdSearch.fill(randomEmployeeId);
    await page.getByRole('button', { name: 'Search', exact: true }).click();

    const employeeRow = empList.getByRole('row').filter({ hasText: randomEmployeeId });
    await expect(employeeRow).toHaveCount(1);
    await employeeRow.locator('button').filter({ has: page.locator('i.bi-trash') }).click();
    await page.getByRole('button', { name: 'Yes, Delete' }).click();
    await expect(page.getByText('Successfully Deleted')).toBeVisible();
    await expect(employeeRow).toHaveCount(0);

});