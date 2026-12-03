import { test, expect} from '@playwright/test';
declare const process: { env: Record<string, string | undefined> };

const runHeaded = process.env.PW_HEADED === 'true';
test('Verify the page loaded', async({page})=>{

       await page.goto(
            "https://app.thetestingacademy.com/playwright/multiple_element_filter",
            {
               timeout: 4500,
               waitUntil:'load',
               referer : 'https://google.com'
            }
        )




});