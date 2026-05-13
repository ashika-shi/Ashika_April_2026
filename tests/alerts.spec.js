import { test, expect } from '@playwright/test';

test('alert with ok button',async({page})=>{

 //simple alert
 //  await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am an alert box!');
        await page.click("//button[text()='Show alert']"); 
        await dialog.accept();
  
        
    });
    
   //confirmation alert
   
});
test('Alert with ok and cancel button',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(2000)
    page.on ('dialog',async dialog=>{
        expect (dialog.type()).toBe('confirm');
        expect (dialog.message()).toBe('Press a button!');
        await dialog.dismiss();
    });
    await page.click("//button[@id='confirmBtn']");
    await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed Cancel!');
    await page.waitForTimeout(5000);
});

//prompt alert 
       test('Alert with prompt',async({page})=>{
        await page.goto('https://testautomationpractice.blogspot.com/');
        await page.waitForTimeout(5000)
        page.on('dialog',async dialog=>{
            expect(dialog.type()).toBe('prompt');
            expect(dialog.message()).toBe('Please enter your name:');
           expect(dialog.defaultValue()).toBe('Harry Potter');
            await dialog.accept('Harry Potter');
         });
        await page.click("//button[@id='promptBtn']");
        //await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed Cancel!'); //assertion to verify the result of the prompt alert
        await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello Harry Potter! How are you today?');
        await page.screenshot({path:'screenshot/testpage.png',fullPage:true});
         });
         
      