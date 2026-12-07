import {test,expect} from '@playwright/test';

test.describe('Custom/Native dropdown select',()=> {

    test.beforeEach('run before every test cases', async({page})=> {
        await page.goto('https://demoqa.com/select-menu');
    });
    
    test('old style select menu', async({page})=>{
        await page.locator('#oldSelectMenu').selectOption({label:'Purple'});
        await page.waitForTimeout(2000);
        await page.locator('#oldSelectMenu').selectOption({value:'7'});
        await expect(page.locator('#oldSelectMenu')).toHaveValue('7');
        await expect(page.locator('#oldSelectMenu option')).toContainText(['Red',
        'Blue','Green','Yellow','Purple','Black','White','Voilet','Indigo','Magenta']);
    });

    test('Custom dropdown menu',async({page})=>{
        await page.locator('#react-select-3-input').click();
        await page.getByText('Dr.',{exact:true}).click();   
        await expect(page.locator('#selectMenuContainer')).toContainText('Dr.');
        await page.locator('#react-select-3-input').click();
        await page.getByText('Mr.',{exact:true}).click();
        await expect(page.locator('#selectMenuContainer')).toContainText('Mr.');

    });
    test.only('select multiple option in custom select',async({page})=>{
        await page.locator('#react-select-4-input').click();
        await page.getByText('Green',{exact:true}).click();
        await page.locator('#react-select-4-input').click();
        await page.getByText('Blue',{exact:true}).click();
        await expect(page.locator('react-select-4-live-region')).toContainText('Green');
        await expect(page.locator('react-select-4-live-region')).toContainText('Blue');
    })

})