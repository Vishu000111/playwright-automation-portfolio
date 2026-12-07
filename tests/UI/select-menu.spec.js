import {test,expect} from '@playwright/test';

test('select dropdown menu chosse colour', async({page})=>{
    
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#oldSelectMenu').selectOption({label:'Purple'});
    await expect(page.locator('#oldSelectMenu')).toHaveValue('4');
    await page.waitForTimeout(2000);
    await page.locator('#oldSelectMenu').selectOption({label:'Indigo'});
    await expect(page.locator('#oldSelectMenu')).toHaveValue('8');
})

test('custom single select dropdown',async({page})=>{

    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#withOptGroup').click();
    await page.getByText('Group 1, option 2').click();
    await expect(page.locator('#withOptGroup')).toContainText('Group 1, option 2');

    await page.locator('#withOptGroup').click();
    await page.getByText('Group 2, option 1').click();
    await expect(page.locator('#withOptGroup')).not.toContainText('Group 1, option 2');

})

test.only('native multiselect dropdown',async({page})=>{
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#react-select-4-input').click();
    await page.getByText('Green',{exact:true}).click;
    await page.waitForTimeout(2000);
    await page.locator('#react-select-4-input').click();
    await page.getByText('Red',{exact:true}).click;
    await expect(page.locator('#selectMenuContainer')).toContainText('Green');
    


})