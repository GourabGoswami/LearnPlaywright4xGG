import { test } from '@playwright/test';

test('Basic verify how to handle multiple elements ', async ({ page }) => {
    await test.step('Navigate to the multiple element page', async () => {
        await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
    });

    let rightPanelLinks: string[] = [];
    await test.step('Read and print the right panel link text', async () => {
        rightPanelLinks = await page.locator('a.list-group-item').allInnerTexts();
        console.log(rightPanelLinks.length);

        for (const link of rightPanelLinks) {
            console.log(link);
        }
    });

    await test.step('Click the Forgotten Password link', async () => {
        for (const linkText of rightPanelLinks) {
            if (linkText === 'Forgotten Password') {
                await page.getByText(linkText).first().click();
            }
        }
    });

    await test.step('Read and print the right panel link URLs', async () => {
        const rightPanelLinksAll = await page.locator('a.list-group-item').all();
        for (const link of rightPanelLinksAll) {
            console.log(await link.getAttribute('href'));
        }
    });
});