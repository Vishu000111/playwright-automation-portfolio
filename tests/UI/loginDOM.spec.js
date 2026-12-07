import {test,expect} from '@playwright/test';
import LoginPage from '../../pages/LoginPage'; 

test.describe('Calling dom login', ()=> {
    let loginPage;

    test.beforeEach(async({page}) => {
        loginPage = new LoginPage(page);
        await page.goto('https://www.saucedemo.com/');
    });

    test('Valid credentails', async({page})=> {
        await loginPage.login('standard_user','secret_sauce');
        await expect(page).toHaveURL(/inventory.html/);
    });
    
    test('Invalid credentails', async({page})=> {
        await loginPage.login('standard_user','wrong');
        await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
    });
});