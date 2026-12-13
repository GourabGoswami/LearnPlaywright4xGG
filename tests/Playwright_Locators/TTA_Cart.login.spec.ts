import { test, expect} from '@playwright/test';

test.use({
    screenshot: 'on',   // attach a PNG for every test, pass or fail
    video: 'on',        // record a .webm for every test
    trace: 'on',        // attach a trace.zip for every test
});

test("TTA Cart locked_out_user @epic", async ({ page }) => {
    await test.step("Navigate to the TTA Cart login page", async () => {
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    });

    await test.step("Enter the locked-out username", async () => {
        const username = page.getByRole('textbox', { name: 'Username' });
        await username.fill("locked_out_user");
    });

    await test.step("Enter the password", async () => {
        const password = page.getByPlaceholder('Password');
        await password.fill("tta_secret");
    });

    await test.step("Click the Login button", async () => {
        const login = page.getByRole('button', { name: 'Login' });
        await login.click();
    });

    await test.step("Verify that the locked-out user error is displayed", async () => {
        const errorMessage = "Epic sadface: Sorry, this user has been locked out.";
        const errorElement = page.getByText(errorMessage);
        await expect(errorElement).toBeVisible();
        await expect(errorElement).toHaveText(errorMessage);

        const errorAlert = page.getByRole('alert');
        await expect(errorAlert).toBeVisible();
        await expect(errorAlert).toHaveText(errorMessage);
    });


});