import {test,expect} from '@playwright/test';

test.describe('Frames Testing',()=> {
    test.beforeEach(async({page})=>{
        await page.goto('https://demoqa.com/frames');
    });
    test('verify text inside frame 1',async({page})=>{

        const frame = page.frameLocator('#frame1');
        const heading = frame.locator('#sampleHeading');

        await expect(heading).toHaveText('This is a sample page');
    });
    test('Verify text inside the iframe 2',async({page})=>{
        const frame = page.frameLocator('#frame2');
        const heading = frame.locator('#sampleHeading');

        await expect(heading).toHaveText('This is a sample page');
    });
    
})

test.only('Nested frames',async({page})=>{
    await page.goto('https://demoqa.com/nestedframes');

    const parentFrame = page.frameLocator('#frame1');
    const getparenttext = await parentFrame.locator('body').innerText();  
    console.log('parent frame text:',getparenttext);

    const childFrame = parentFrame.frameLocator('iframe');
    await expect(childFrame.locator('p')).toContainText('Child Iframe');

})