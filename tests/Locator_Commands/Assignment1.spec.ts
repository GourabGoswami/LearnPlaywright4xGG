import { test, expect} from '@playwright/test';

test('Verify Book Appointment', async ({ page }) => {
    test.setTimeout(120000);

    await page.goto(
        'https://katalon-demo-cura.herokuapp.com/',
        {
            waitUntil: 'load',
            referer: 'https://google.com',
        },
    );
    await page.waitForTimeout(3000);

    const makeAppointmentButton = page.locator('#btn-make-appointment');
    await makeAppointmentButton.click();
    await page.waitForTimeout(3000);

    const usernameInput = page.locator('#txt-username');
    await usernameInput.clear();
    await page.waitForTimeout(3000);

    await usernameInput.fill('John Doe');
    await page.waitForTimeout(3000);

    const passwordInput = page.locator('#txt-password');
    await passwordInput.clear();
    await page.waitForTimeout(3000);
    await passwordInput.fill('ThisIsNotAPassword');
    await page.waitForTimeout(3000);

    const loginButton = page.locator('#btn-login');
    if (await loginButton.isEnabled()) {
        await loginButton.click();
    }
    await page.waitForTimeout(3000);

    const heading = page.locator('h2');
    await expect(heading).toHaveText('Make Appointment');
    await page.waitForTimeout(3000);

    let facilityDropdown = page.locator('#combo_facility');
    await facilityDropdown.selectOption('Hongkong CURA Healthcare Center');
    await page.waitForTimeout(3000);

    const radioButton = page.locator('#radio_program_medicaid');
    if (!(await radioButton.isChecked())) {
        await radioButton.click();
    }
    await page.waitForTimeout(3000);

    const appointmentDate = new Date();
    appointmentDate.setDate(appointmentDate.getDate() + 2);
    const formattedDate = `${String(appointmentDate.getDate()).padStart(2, '0')}/${String(appointmentDate.getMonth() + 1).padStart(2, '0')}/${appointmentDate.getFullYear()}`;

    const visitDate = page.locator('#txt_visit_date');
    await visitDate.fill(formattedDate);
    await expect(visitDate).toHaveValue(formattedDate);
    await page.waitForTimeout(3000);

    await visitDate.blur();
    await page.waitForTimeout(3000);

    const comment = page.locator('#txt_comment');
    await comment.fill('This is a test comment.');
    await page.waitForTimeout(3000);

    const bookAppointmentButton = page.locator('#btn-book-appointment');
    await bookAppointmentButton.click();
    await page.waitForTimeout(3000);

    if (page.url().endsWith('#appointment')) {
        await page.locator('form').evaluate((form: HTMLFormElement) => form.submit());
        await page.waitForLoadState('load');
        await page.waitForTimeout(3000);
    }

    await expect(page.locator('h2')).toHaveText('Appointment Confirmation');
    await page.waitForTimeout(3000);
});
