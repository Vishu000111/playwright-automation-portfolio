const {test, expect} = require('@playwright/test');

test('Handle Dynamically Add to cart', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const productName = 'ZARA COAT 3';
    const product = page.locator('.card-body');
    const email = 'alex1@gmail.com';

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill('Alex@123');
    await page.getByRole('button',{name:'Login'}).click();

    await page.locator('.card-body b').first().waitFor();
    // const title = await page.locator('.card-body b').allTextContents();
    // console.log(title);

    await page.locator(".card").filter({hasText:'iphone 13 pro'})
    .getByRole('button',{name:' Add To Cart'}).click();
    await page.getByRole('listitem').getByRole('button',{name:'Cart'}).click();

    await page.locator("div li").first().waitFor();
    await expect(page.getByText('iphone 13 pro')).toBeVisible();
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind');
    await page.getByRole('button',{name:' India'}).last().click();
    await page.getByText('Place Order ').click();

    await expect(page.getByText(' Thankyou for the order. ')).toBeVisible();



//     const count = await product.count();
//     for(let i=0; i < count; ++i){
//         const text = await product.nth(i).locator('b').textContent();
     
//         if(text?.trim() === productName){
//             await product.nth(i).locator('text= Add To Cart').click();
//             break;
//         }
//     }
//     await page.locator('[routerlink*=cart]').click();
//     await page.locator('div li').first().waitFor();
//     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//     expect(bool).toBeTruthy();

//     await page.locator('text=Checkout').click();
//     await page.getByPlaceholder('Select Country').pressSequentially("ind",{delay:100});
//     const dropdown = page.locator('.ta-results');
//     await dropdown.waitFor();
//     const optionsCount = await dropdown.locator("button").count();
//     for(let i=0; i < optionsCount; ++i){
//         const text = await dropdown.locator('button').nth(i).textContent();
//         if(text === ' India'){
//             await dropdown.locator('button').nth(i).click();
//             break;
//         }
//     }
//     await expect(page.locator(".user__name.mt-5 [type = 'text']").first()).toHaveText(email);
//     await page.locator('.action__submit').click();
//     await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
//     const rawText = await page.locator('.em-spacer-1 label').last().textContent();
//     const orderId = rawText.match(/[a-f0-9]{24}/)[0];
//     console.log('Clean Order Id: ',orderId);

    
//     await page.locator("button[routerlink$='/dashboard/myorders']").click();
//     await page.waitForLoadState('networkidle');

//     const orderRow = page.locator('tbody tr',{hasText: orderId}); 
//     await expect(orderRow).toHaveCount(1);
//     await orderRow.locator("button.btn.btn-primary").click();
//     await expect(page).toHaveURL(/order-details/);
//     // const orderCount = await orderRow.count();

//     // for (let i=0; i < orderCount; i++){
//     //     const row = orderRow.nth(i);
//     //     const orderText = await row.locator('th').textContent();

//     //     if(orderText === orderId){
//     //         await row.locator('button.btn.btn-primary').click();
//     //         break;
//     //     }
//     // }
// await page.pause();

})

