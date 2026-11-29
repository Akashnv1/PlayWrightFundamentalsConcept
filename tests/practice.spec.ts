import {test,Page,chromium,Browser} from "@playwright/test"

test('hover and click test',async({page})=>{

    await page.goto('https://www.automationexercise.com/#google_vignette');
    await page.getByRole('img',{name:'ecommerce website products',exact:true}).nth(2).hover();
    let product =await page.locator('.product-image-wrapper').nth(2);
    await product.locator('img').hover();
    await product.locator('.add-to-cart').first().click();
    await page.pause();

});
