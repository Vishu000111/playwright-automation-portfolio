import {test,expect, chromium} from '@playwright/test';

test('Open new tab in this', async()=> {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://the-internet.herokuapp.com/windows?utm_source=chatgpt.com');
    await expect(page.locator('h3')).toHaveText('Opening a new window');

    const newPagePromise = context.waitForEvent('page');
    await page.getByRole('link',{name:'Elemental Selenium'}).click();

    const newPage = await newPagePromise;
    await expect(newPage.getByRole('heading',{name:'Short, tested tips for web and mobile test automation'})).toBeVisible();
})