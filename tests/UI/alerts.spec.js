import {test,expect} from '@playwright/test';

test.describe('Alters popup testing',()=> {
    
    test.beforeEach('Run before every test case', async({page})=>{
        await page.goto('https://demoqa.com/alerts');
    });
    
    test('Handle Simple alert',async({page})=>{
        //Listen for the alert before clicking
        const dialogPromise = page.waitForEvent('dialog');
        await page.locator('#timerAlertButton').click();

        const dialog = await dialogPromise;

        //verify alert type and message
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('This alert appeared after 5 seconds');

        //click ok
        await dialog.accept();

    });

    test('confirm box accept',async({page})=>{
        const dialogPromise = page.waitForEvent('dialog');
        const clickPromise = page.locator('#confirmButton').click();

        const dialog = await dialogPromise;

        expect(dialog.message()).toBe('Do you confirm action?');

        await dialog.accept();

        await clickPromise;

        await expect(page.locator('#confirmResult')).toHaveText('You selected Ok');
    });

    test.only('confirm box Dismiss', async({page})=>{
        //Listen for the alert before clicking
        const dialogPromise = page.waitForEvent('dialog');
        const clickPromise = page.locator('#confirmButton').click();
        //dialoge apperars
        const dialog = await dialogPromise;
        //check dialog message
        expect(dialog.message()).toBe('Do you confirm action?');
        //dismiss the dialog
        await dialog.dismiss();
        //close the dialoge 
        await clickPromise;
        //check the expecting message
        await expect(page.locator('#confirmResult')).toHaveText('You selected Cancel');

    });

    test('promt box accept',async({page})=>{
        const dialogPromise = page.waitForEvent('dialog');
        const clickdiaolge = page.locator('#promtButton').click();

        const dialog = await dialogPromise;

        expect(dialog.message()).toBe('Please enter your name');

        await dialog.accept('Vishal');


        await clickdiaolge;

        await expect(page.locator('#promptResult')).toHaveText('You entered Vishal');

    })

        
})