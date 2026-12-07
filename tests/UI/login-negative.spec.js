import {test,expect, chromium} from '@playwright/test';

test.describe('Negative test cases of login', () => {

    test.beforeEach( async({page}) => {
        await page.goto('https://www.saucedemo.com/');
    })

    test('invalid credential', async({page}) => {
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret');
        await page.getByRole('button', {name:'Login'}).click();

        await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
    });

    test('username and password Empty', async({page}) =>{
        await page.getByPlaceholder('Username').fill('');
        await page.getByPlaceholder('Password').fill('');
        await page.getByRole('button', {name:'Login'}).click();

        await expect(page.getByText('Epic sadface: Username is required')).toBeVisible();
    });

    test('user is locked out', async({page}) => {
        await page.getByPlaceholder('Username').fill('locked_out_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', {name:'Login'}).click();

        await expect(page.locator("[data-test = 'error-button']")).toBeVisible('Epic sadface: Sorry, this user has been locked out.');
    })
})