import {test,expect} from '@playwright/test';

test.describe('Date Picker testing', ()=> {

    test.beforeEach('Run before every test cases',async({page})=>{
        await page.goto('https://demoqa.com/date-picker');
    });
    test('month and year selection',async({page})=>{
        const dateinput = page.locator('#datePickerMonthYearInput');
        await dateinput.click();
        await page.locator('.react-datepicker__year-select').selectOption('2028');
        await page.locator('.react-datepicker__month-select').selectOption('December');
        await page.locator('.react-datepicker__month').getByText('25').click();
        await page.waitForTimeout(2000);
        await expect(dateinput).toHaveValue('12/25/2028');
    });
    test('arrow move',async({page})=>{
        const dateinput = page.locator('#dateAndTimePickerInput');
        await dateinput.click();
        await page.getByRole('button',{name:'Next Month'}).click();
        await expect(page.locator('.react-datepicker__month-container')).not.toContainText('December 2026');
        await page.getByRole('button',{name:'Previous Month'}).click();
        await expect(page.locator('.react-datepicker__month-container')).toContainText('December 2026');

    });

    test('change time and date',async({page})=>{
        const dateinput = page.locator('#dateAndTimePickerInput');
        await dateinput.click();
        await page.locator('.react-datepicker__month').getByText('15').click();
        await page.getByRole('option',{name:'22:30', exact:true}).click();
        await expect(dateinput).toHaveValue('December 15, 2026 10:30 PM');
    });
})