import {test as base} from '@playwright/test';
import LoginPage from '../pages/LoginPage';

export const test = base.extend({
    loginPage: async({page},use) =>{
        await page.goto('https://www.saucedemo.com/');
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
})