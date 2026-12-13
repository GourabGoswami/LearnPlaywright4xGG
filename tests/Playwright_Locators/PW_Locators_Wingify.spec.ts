import {test, expect} from '@playwright/test';

test("Verify the error message in the wingify login ", async({ page})=>{


    await page.goto("https://app.wingify.com/#/login");
    let Username =  page.getByRole('textbox' , {name: 'Email Address'});
    await Username.fill("abc@gmail.com");
    let password = page.getByPlaceholder("Enter password");
    await password.fill("password123");
    //await page.pause();
    let signin = page.getByRole('button', { name: 'Sign in', exact: true })
    await signin.click();
    let error_element = page.getByText('Your email, password, IP');
    await expect(error_element).toBeVisible();
    await expect(error_element).toHaveText("Your email, password, IP address or location did not match");

});//yrisrp70323@manglgih.com