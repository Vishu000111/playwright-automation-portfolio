import {test,expect} from '@playwright/test';

test.describe('sauceDemo - login test', ()=>{
    test.beforeEach(async({page})=>{
         await page.goto('https://www.saucedemo.com/');
    });
    test('Login with valid credentails',async({page})=>{
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.getByText('Products',{exact:true})).toBeVisible();
    });
    test('login with locked out user',async({page})=>{
        await page.getByPlaceholder('Username').fill('locked_out_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
        await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Sorry, this user has been locked out.');
    });
    test('login with incorrect credentials',async({page})=>{
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByLabel('Password').fill('secrete');
        await page.getByRole('button',{name:'Login'}).click();
        await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
    })
})