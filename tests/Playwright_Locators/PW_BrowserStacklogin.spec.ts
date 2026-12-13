import { test, expect} from '@playwright/test';

test.use({
    screenshot: 'on',   // attach a PNG for every test, pass or fail
    video: 'on',        // record a .webm for every test
    trace: 'on',        // attach a trace.zip for every test
});

test('BrowserStack.spec.ts', async ({ page }) => {
  await test.step("Navigate to the BrowserStack sign-in page", async () => {
    await page.goto("https://bstackdemo.com/signin");
  });

  await test.step("Open the username list", async () => {
    let usernameDropdown = page.locator('div').filter({ hasText: /^Select Username$/ }).nth(1);
    await usernameDropdown.click();
  });

  await test.step("Select the demo username", async () => {
    let username = page.getByText('demouser', { exact: true });
    await username.click();
  });

  await test.step("Open the password list", async () => {
    let passwordDropdown = page.locator('div').filter({ hasText: /^Select Password$/ }).nth(1);
    await passwordDropdown.click();
  });

  await test.step("Select the demo password", async () => {
    let password = page.getByText('testingisfun99', { exact: true });
    await password.click();
  });

  await test.step("Log in", async () => {
    let loginButton = page.getByRole('button', { name: 'Log In' });
    await loginButton.click();
  });

  await test.step("Add the first product to the cart", async () => {
    let addToCart = page.getByText('Add to cart', { exact: true }).first();
    await addToCart.click();
  });

  await test.step("Scroll to and click Checkout", async () => {
    let checkout = page.getByText('Checkout', { exact: true });
    await checkout.scrollIntoViewIfNeeded();
    await checkout.click();
  });

  await test.step("Enter the first name", async () => {
    let firstName = page.getByText('First Name');
    await firstName.fill("Ravi ");
  });

  await test.step("Enter the last name", async () => {
    let lastName = page.getByText('Last Name');
    await lastName.fill("Shukla");
  });

  await test.step("Enter the address", async () => {
    let address = page.getByLabel('Address', { exact: true });
    await address.fill("Noida");
  });

  await test.step("Enter the state or province", async () => {
    let state = page.getByText('State/Province');
    await state.fill("UP");
  });

  await test.step("Enter the postal code", async () => {
    let postalCode = page.getByText('Postal Code');
    await postalCode.fill("201301");
  });

  await test.step("Submit the checkout form", async () => {
    let submitButton = page.getByRole('button', { name: 'Submit' });
    await submitButton.click();
  });

  await test.step("Verify the order confirmation", async () => {
    let success = page.getByText('Your Order has been successfully placed.', { exact: true });
    await expect(success).toBeVisible();
    await expect(success).toHaveText('Your Order has been successfully placed.');
  });
});
