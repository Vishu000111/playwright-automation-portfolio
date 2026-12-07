const {test, expect} = require('@playwright/test')

test('Checking more vlaidation', async({page}) =>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('https://www.google.com/?zx=1771836739422&no_sw_cr=1');
    // await page.goBack();
    // await page.goForward();

    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

    page.on('dialog', dialog => dialog.accept());
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();

    const framePage = page.frameLocator('#courses-iframe');
    await framePage.locator("li a[href$='lifetime-access']:visible").click();
    // await expect(framePage.locator('.inner-box').getByText('All Access Subscription')).toBeTruthy();

    const  textCheck = await framePage.locator('.text h2').textContent();
    console.log(textCheck.split(" ")[1]);
})