import { test, expect } from '@playwright/test';

test('screenshot',async({page})=>{
    page.goto('https://testautomationpractice.blogspot.com/');
    await page.screenshot({path:'screenshot/testpage.png',fullPage:true});
    //if fullpage page is not mentioned or false then only the visible part(Desktop view)of the page will be captured in the screenshot
//if needed for any particular element then we can use the locator and take the screenshot of that element only

});