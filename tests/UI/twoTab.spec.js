import {test,expect} from '@playwright/test';

test('open two different tabs in same context', async({context}) =>{

    const page = await context.newPage();
    const page2 = await context.newPage();

    await page.goto('https://www.saucedemo.com/');
    await page2.goto('https://demoqa.com/select-menu');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page2).toHaveURL('https://demoqa.com/select-menu');

    await page2.close();


});