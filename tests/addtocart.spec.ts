import { test, expect } from '@playwright/test';

test('Add an item to the cart....', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');
  await page.locator('span[role=button]').click();
  await page.waitForTimeout(3000);
  await page.getByPlaceholder("Search for Products, Brands and More").first().fill('mobiles')
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000);
  
  const newPagePromise = page.context().waitForEvent('page');

  await page.getByAltText("Samsung Galaxy F70e 5G (Limelight Green, 128 GB)").first().click();
 
  const newPage = await newPagePromise;
    
  await newPage.waitForTimeout(3000);
  await newPage.locator('g[clip-path="url(#AddToCart_a)"]').click();
  await newPage.waitForTimeout(4000);

});