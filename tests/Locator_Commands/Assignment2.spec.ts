import { test, expect} from '@playwright/test';

test('Verify Book Appointment', async ({ page }) => {
    const email = 'student@thetestingacademy.com';
    const password = 'password';

    await page.goto(
        'https://app.thetestingacademy.com/playwright/multiple_element_filter',
        {
            waitUntil: 'load',
            referer: 'https://google.com',
        },

    );

    const emailInput = page.locator('#email');
    await emailInput.fill(email);
    const passwordInput = page.locator('#password');
    await passwordInput.fill(password);
    const loginButton = page.locator('#login');
    await loginButton.click();
});