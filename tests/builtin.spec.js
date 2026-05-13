import { test, expect } from '@playwright/test';
test('locators',async({page})=>{


  await page.goto('https://www.nykaa.com/?root=logo');

  //await page.getByPlaceholder('Search yahoo.com').fill();
  //await page.getByRole('link', { name: 'Sign in' }).click();
 await page.getByText('categories').click();
 await page.getByPlaceholder('Search on Nykaa').fill('shampoo');
});