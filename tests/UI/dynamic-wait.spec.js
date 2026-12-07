import {test,expect} from '@playwright/test';

test.describe('dynamics wait testing',()=>{
    test.beforeEach(async({page})=>{
        await page.goto('https://the-internet.herokuapp.com/dynamic_controls?');
    });

    test('Remove and add element',async({page})=>{
        const checkbox = page.locator('#checkbox');
        //verify checkbox is visible
        await expect(checkbox).toBeVisible();
        //Access the remove button
        const Removebutton =  page.getByRole('button',{name:'Remove'});
        //click the remove button
        await Removebutton.click();
        //verify the checkbos is disappear
        await expect(checkbox).toBeHidden();
        //verify the message
        await expect(page.locator('#message')).toContainText("It's gone!");
        //click on add button
        await page.getByRole('button',{name:'Add'}).click();
        //verify the checkbox is appeared
        await expect(checkbox).toBeVisible();
        //verify the message
        await expect(page.locator('#message')).toContainText("It's back!");
    });
    test('Enable and disable input',async({page})=>{
        const input = page.locator('#input-example input');
        await expect(input).toBeDisabled();
        await page.getByRole('button',{name:'Enable'}).click();
        await expect(input).toBeEnabled();
        await input.fill('Playwright Automation');
        await expect(input).toHaveValue('Playwright Automation');
        await page.getByRole('button',{name:'Disable'}).click();
        await expect(input).toBeDisabled();
    })
})

test('dynamic loading testing',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    await page.getByRole('button',{name:'Start'}).click();
    await expect(page.locator('#finish h4')).toHaveText('Hello World!');
})