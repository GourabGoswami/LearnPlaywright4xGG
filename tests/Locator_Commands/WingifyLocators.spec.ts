import { test, expect, Locator} from '@playwright/test';

test('Test error message ', async ({ page }) => {
  await page.goto('https://wingify.com/free-trial/');
  let userInput:Locator = page.locator("#free-trial-step1-email");
  await userInput.click();
  await userInput.fill('asd');
  await userInput.press('Enter');
  let checkbox1:Locator = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
  await checkbox1.click();
  let checkbox2:Locator = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
  await checkbox2.click();
  let CreateAccountButton:Locator = page.locator('[data-qa="page-su-submit"]');
  await CreateAccountButton.first().click();
  await page.waitForTimeout(3000);
  let error_element = page.locator("//div[text()='The email address you entered is incorrect.']");
  await expect(error_element).toBeVisible();
  await expect(error_element).toHaveText('The email address you entered is incorrect.');
  await expect(error_element).toContainText('The email address you entered is incorrect.');
  let error_content = await error_element.textContent();
  await expect(error_content).toBe('The email address you entered is incorrect.');
});
