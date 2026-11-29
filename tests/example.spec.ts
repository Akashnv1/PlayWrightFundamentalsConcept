  import { test, expect } from '@playwright/test';

test('practice automation', async ({ browser }) => {
  let context=await browser.newContext();
 let page= await context.newPage();

 // await page.goto('https://playwright.dev/');
 await page.goto('https://practice-automation.com/window-operations/');
  let[childWindow]=await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('button',{name:'New Tab'}).click()



  ]);

  childWindow.waitForLoadState();
  let allPages=context.pages();
  console.log('total pages',allPages);






 await page.pause();


  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});

// test('get started link', async ({ page }) => {
//   await page.goto('https://www.automationexercise.com/login#google_vignette');

//   // Click the get started link.
//   await page.getByRole('textbox', { name: 'Name' }).nth(0).fill('akash');
//    await page.getByRole('textbox', { name: 'Email Address' }).nth(1).fill('akash@example.com');

//    await page.pause();

//   // Expects page to have a heading with the name of Installation.
//   //await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

test('get specific plan', async({page})=>
{
  page.on('dialog',async(popup)=>{
    if(popup.type()==='alert')
    {
      console.log(popup.message());
    await popup.accept();
    }
  })

  page.on('dialog',async(popup)=>{
    if(popup.type()==='prompt')
    {
      console.log(popup.message());
      await popup.accept('hi this is akash');
    }
  })

  page.on('dialog',async(popup)=>
  {
    if(popup.type()==='confirm')

{
  console.log(popup.message());
  await popup.accept();
}    })
await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
await page.getByRole('button',{name:'Alert'}).click();
await page.waitForTimeout(3000);
});


test('handle frame test',async({page})=>
{
await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
let frameLocator= page.frameLocator('#courses-iframe');
await frameLocator.getByRole('link',{name:' REGISTER'}).click();


let discountCouponsText= frameLocator.getByRole('link',{name:'Discount Coupons'});
await expect(discountCouponsText).toBeVisible();
console.log(await discountCouponsText.innerText());

// page.getByRole('link', {name : 'Discount Coupons'}); loccator for link

}
)

