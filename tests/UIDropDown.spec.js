const {test,expect} = require('@playwright/test');
const { promises } = require('node:dns');

test('Static drop down test', async({browser}) =>{
    const context = await browser.newContext();
    const page = await context.newPage();

    const dropdown = await page.locator('select.form-control');
    const documentLink = await page.locator("[href*='documents-request']");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');
    //await page.locator('#signInBtn').click();
    
    await dropdown.selectOption('Teacher');
    // await page.pause();

    await page.locator('.checkmark').last().click();
    await page.locator('#okayBtn').click();
    //assertion
    await expect(page.locator('.checkmark').last()).toBeChecked();
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked(); //actual action is performed outside so that's why this is assertion is also outsdie
    await page.locator('#terms').uncheck();
    expect(await page.locator('#terms').isChecked()).toBeFalsy(); //action is perfomed inside is checked so await is under

    await expect(documentLink).toHaveAttribute('class','blinkingText');

})

test('Child Window', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all(
    [context.waitForEvent('page'), //listen for any new page pending,rejected,fulfilled
    documentLink.click(),  //new page opened
    ]) 
    const text = await newPage.locator('.red').textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    // console.log(domain);
    await page.locator('#username').fill(domain);
    await page.pause();
    console.log(await page.locator('#username').inputValue());
})