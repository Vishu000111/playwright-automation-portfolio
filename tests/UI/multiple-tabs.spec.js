import {test,expect, chromium} from '@playwright/test';

test('Opening multiple-tabs',async() => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://the-internet.herokuapp.com/windows?utm_source=chatgpt.com');
    await expect(page.getByText('Opening a new window')).toBeVisible();

    //wait untill a new browser tab opens
    const newPagePromise = context.waitForEvent('page');
    await page.getByText('Click Here').click(); //click the link in the original tab

    //playwright captures the newely opened tab and stores its page object in newPage
    const newPage = await newPagePromise;


    await expect(newPage.locator('h3')).toHaveText('New Window');

    
})