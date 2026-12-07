import {test,expect, chromium} from '@playwright/test';

test('Launch Chromium', async()=> {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button',{name : 'Login'}).click();

    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.locator("[data-test = 'title']")).toBeVisible('Products');

})