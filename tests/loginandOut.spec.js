// const {test, expect} = require('@playwright/test');

import { test, expect } from '@playwright/test';
test('locators',async({page})=>{


  await page.goto('https://demoblaze.com/');

  await page.locator('a#login2').click();

    await page.fill('input#loginusername','pavonol');

    await page.fill("input[id='loginpassword']",'test@123');

     await page.click("//button[text()='Log in']");
      await page.click("//a[text()='Log out']");
    
    
});

