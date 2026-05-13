import { test, expect } from '@playwright/test';

test('Date pickers',async({page})=>{
    const year = "2021";
    const month = "May";    
        const date = "13";
       
        await page.goto('https://testautomationpractice.blogspot.com/');
        await page.click('input#datepicker');
        
        while (false)  {
            const currentYear=await page.locator('.ui-datepicker-year').textContent();
            const currentMonth=await page.locator('.ui-datepicker-month').textContent();
            if (currentYear === year && currentMonth === month) {
                break;
            }
        
            await page.locator("//a[@title='Prev']").click();   
            
        }
        await page.locator(`//a[text()='${date}']`).click();
            await page.waitForTimeout(3000);

        console.log('Selected date: ' + month + ' ' + date + ', ' + year);
});
/*
  // locating just for reference
    await page.goto('https://testautomationpractice.blogspot.com/');

    
    await page.locator('input#datepicker').fill('07/05/2026');

    await page.waitForTimeout(3000);
});




    await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator('input#datepicker').click();
await page.waitForTimeout(3000);
   
    await page.locator('//a[text()="13"]').click();

await page.waitForTimeout(3000);
});
*/