const {test,expect} = require('@playwright/test');

test('test get by role', async({browser}) =>{
    //if the dropdown,radio,checkboxes then user getbyrole attribute
    //getByRole -> Click in any button but provide button,{name : '_'"}
    const context = await browser.newContext();
    const page = await context.newPage();

    page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Female');

    await page.getByPlaceholder('Password').fill('abc@123');
    await page.getByRole("button",{name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole('link',{name:'Shop'}).click();

    await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button',{name:'Add'}).click();

})