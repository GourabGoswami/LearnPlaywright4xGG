import { test, expect } from '@playwright/test';

test('Cura Validation', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  let Make_Appointment = page.getByRole('link', { name: 'Make Appointment' });
  await Make_Appointment.click();
  let username = page.getByLabel('Username');
    await username.fill('John Doe');
    let password = page.getByPlaceholder('Password');
    await password.fill('ThisIsNotAPassword');
    let login = page.getByRole('button', { name: 'Login' });
    await login.click();
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
});