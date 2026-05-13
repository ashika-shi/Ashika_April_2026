import {test, expect} from '@playwright/test';
test('double click on pointMe button', async ({page })=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const pointMe = page.locator("//button[text()='Point Me']");
await pointMe.hover();

/*const file1= page.locator('#field1'); 
const file2= page.locator('#field2');
await page.fill('#field2', text);
});
*/

await page.locator('#field1').click({ button: 'left', clickCount: 2 });
await page.locator("//button[text()='Copy Text']").click({ button: 'left', clickCount: 2 });
await page.locator('#field2').click({ button: 'right', clickCount: 1});
//const file2= page.locator('#field2');
//await page.fill('#field2', text);
});