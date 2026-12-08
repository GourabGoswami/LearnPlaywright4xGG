import { test, expect} from '@playwright/test';

declare const process: {
    env: Record<string, string | undefined>;
};

test('Verify Book Appointment', async ({ page }) => {
    const email = process.env.PLAYWRIGHT_TEST_EMAIL;
    const password = process.env.PLAYWRIGHT_TEST_PASSWORD;

    if (!email || !password) {
        throw new Error('Set PLAYWRIGHT_TEST_EMAIL and PLAYWRIGHT_TEST_PASSWORD before running this test.');
    }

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