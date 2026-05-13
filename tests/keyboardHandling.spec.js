import {test, expect} from '@playwright/test';
test('double click on pointMe button', async ({page })=>{
await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator("input#name").click();
await page.keyboard.type('Ashika');
await page.locator("input#email").click();
await page.keyboard.type('ashikags@gmail.com');
await page.keyboard.press('Control+A');
await page.keyboard.press('Control+C'); 
await page.locator("input.wikipedia-search-input").click();
await page.keyboard.press('Control+V');

});


















