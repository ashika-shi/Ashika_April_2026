import { test, expect } from '@playwright/test';
test('locators',async({page})=>{


  await page.goto('https://testautomationpractice.blogspot.com/');
 
  /*//radioButtons
  
  await page.locator("//input[@value='female']").click();
  await expect(await page.locator("//input[@value='female']")).toBeChecked();
   await expect(await page.locator("//input[@value='female']").isChecked()).toBeTruthy();
   await expect(await page.locator("//input[@value='male']").isChecked()).toBeFalsy();
  

   await page.waitForTimeout(5000);
  
});
*/ 


//single checkBox
/*
await page.locator("//input[@id='monday'and @type='checkbox']").check();
await page.check("//input[@id='monday'and @type='checkbox']"); 

    expect(await page.locator("//input[@id='monday'and @type='checkbox']")).toBeChecked();
   expect(await page.locator("//input[@id='monday'and @type='checkbox']").isChecked()).toBeTruthy();
    expect(await page.locator("//input[@id='wednesday'and @type='checkbox']").isChecked()).toBeFalsy();
  

   await page.waitForTimeout(5000);
});

*/

   //multiple checkBox
const checkBoxLocators=[
    "//input[@id='sunday'and @type='checkbox']",
    "//input[@id='monday'and @type='checkbox']",
    "//input[@id='wednesday'and @type='checkbox']",

];
for(const checkBoxLocator of checkBoxLocators){
    await page.locator(checkBoxLocator).check();
}
    await page.waitForTimeout(5000);
    for(const checkBoxLocator of checkBoxLocators){
        if(await page.locator(checkBoxLocator).isChecked())
            await page.locator(checkBoxLocator).uncheck();
          
        
        }
    });


    
