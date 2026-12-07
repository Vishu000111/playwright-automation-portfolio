import {test,expect} from '@playwright/test';

test.describe('auto suggestion dropdown values', ()=> {
    
    test.beforeEach('Execute before every test case', async({page})=>{
        await page.goto('https://demoqa.com/auto-complete');
    })

    test('test multiple colors', async({page})=>{
        const suggestion = await page.locator('#autoCompleteMultipleContainer');
        await suggestion.first().click();
        await page.locator('#autoCompleteMultipleInput').fill('Re');
        await expect(suggestion.getByText('Red')).toBeVisible();
        await page.getByRole('option', {name:'Red'}).click();
        await page.locator('#autoCompleteMultipleInput').fill('Blue');
        await page.getByRole('option',{name:'Blue'}).click();
        await page.getByLabel('Remove Red').click();
        await page.waitForTimeout(2000);
        await expect(suggestion.getByText('Blue')).toBeVisible();
    });

    test('single color suggestion', async({page})=> {
        const suggestion2 = page.locator('#autoCompleteSingleContainer');
        await suggestion2.last().click();
        await page.locator('#autoCompleteSingleInput').fill('Bl');
        await page.getByRole('option',{name:'Blue'}).click();
        await expect(suggestion2.getByText('Blue')).toBeVisible();
        await page.locator('#autoCompleteSingleInput').fill('Green');
        await page.getByRole('option',{name:'Green'}).click();
        await expect(suggestion2.getByText('Blue')).not.toBeVisible();

    });

    test.only('keyboard intraction',async({page})=>{
        const suggest = page.locator('#autoCompleteMultipleContainer');
        await suggest.first().click();
        await page.locator('#autoCompleteMultipleInput').fill('Re');
        await page.locator('#autoCompleteMultipleInput').press('ArrowDown');
        await page.waitForTimeout(2000);
        await page.locator('#autoCompleteMultipleInput').press('Enter');
    })
})