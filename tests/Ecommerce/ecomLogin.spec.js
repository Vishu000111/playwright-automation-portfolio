import {expect} from '@playwright/test';
import { test } from '../../fixtures/test-fixture';

test.describe('Login Ecommerce using POM and fixture',()=> {

    test('Login with Valid Credentials',async({page,loginPage})=>{
        await loginPage.login('standard_user','secret_sauce');
        await expect(page).toHaveURL(/inventory.html/);
    });
    test('Login with Invalid Credentials',async({page,loginPage})=>{
        await loginPage.login('standard_user','wrong');
        await expect(page).not.toHaveURL(/inventory.html/);
    })

})