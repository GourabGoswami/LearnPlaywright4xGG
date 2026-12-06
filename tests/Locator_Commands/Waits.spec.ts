// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.



import { test, expect, Locator} from '@playwright/test';

test('Verify the error message in the wingify ', async ({page})=>{
    
    await page.goto("https://app.wingify.com/#/login");

    // CSS Selector -> id -> #value
    let userInput:Locator = page.locator("#login-username");
    await userInput.fill("abc@gmail.com");

    let passwordInput:Locator = page.locator("#login-password");
    await passwordInput.fill("123");

    let signInInput:Locator = page.locator("#js-login-btn");
    await signInInput.click();

    await page.waitForTimeout(3000);


    let error_element = page.locator("#js-notification-box-msg");
    let error_msg_text = await error_element.innerText();
    console.log(error_msg_text);

    // await page.waitForTimeout(3000);

    // // Assertion - Verify
     expect(error_element).toContainText("Your email, password, IP address or location did not match");

});


test('test', async ({ page }) => {
  await page.goto('https://wingify.com/free-trial/');
  await page.getByRole('textbox', { name: 'Business Email*' }).click();
  await page.getByRole('textbox', { name: 'Business Email*' }).click();
  await page.getByRole('textbox', { name: 'Business Email*' }).fill('asd');
  await page.getByRole('textbox', { name: 'Business Email*' }).press('Enter');
  await expect(page.getByText('The email address you entered')).toBeVisible();
  await expect(page.locator('#free-trial-step1')).toContainText('The email address you entered is incorrect.');
});