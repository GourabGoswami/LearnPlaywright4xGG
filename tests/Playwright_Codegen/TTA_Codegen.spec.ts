import { test, expect } from '@playwright/test';

declare const process: { env: Record<string, string | undefined> };

const runHeaded = process.env.PW_HEADED === 'false';
test.use({ launchOptions: { headless: !runHeaded } });

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('body').press('ControlOrMeta+c');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="login-password"]').click();
  await page.locator('body').press('ControlOrMeta+c');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('tta_secret');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="title"]')).toBeVisible();
  await expect(page.locator('[data-test="item-test-allthethings-tshirt-red-title-link"]')).toContainText('Test.allTheThings()');
  await page.getByText('$9.99').click();
});