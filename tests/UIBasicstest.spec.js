const {test, expect} = require('@playwright/test')  //requrire this playwright to recorgnize below test cases

test('First Playwright test', async({browser}) =>{  

    const context = await browser.newContext(); //browser instance is created only
    const page = await context.newPage();  //oopen new page

    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const cardTitle = page.locator(".card-body a");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');  //go to the website
    console.log(await page.title());

    await userName.fill('rahulshetty');
    await page.locator('#password').fill('Learning@830$3mK2');
    await signIn.click();
    //wait untill this location shown up page //webdriver wait
    console.log(await page.locator("[style*='block']").textContent())
    await expect(page.locator("[style*='block']")).toContainText('Incorrect')
    //type - fill ()

    await userName.fill("")
    await userName.fill('rahulshettyacademy')
    await signIn.click();
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).waitFor());
    console.log(await cardTitle.allTextContents())

})

// test.only('second page approach test', async({page}) =>{
//     await page.goto("https://google.com")
//     console.log(await page.title());
//     await expect('title').toContain('Google')
// }) 

test.only('Assignment another website', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/");

    await page.getByPlaceholder('email@example.com').fill('alex1@gmail.com');
    await page.locator('#userPassword').fill('Alex@123');
    await page.locator('.btn.btn-block.login-btn').click();

   await page.waitForLoadState('networkidle');
   //await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);
})