import { test, expect } from '@playwright/test';

test('locators', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
/*
    //multiple ways to select option from the dropdown
    await page.locator("select#country ").selectOption("United States");
    await page.waitForTimeout(3000);
    await page.locator("select#country ").selectOption("Canada"); 
    await page.waitForTimeout(3000);
    await page.locator("select#country ").selectOption("United Kingdom");
    await page.waitForTimeout(3000);
    await page.locator("select#country ").selectOption("Germany");
    await page.waitForTimeout(3000);
    await page.locator("select#country ").selectOption("France");
    await page.waitForTimeout(3000);

    //Assertions

    //1) check no.of options in the dropdown- approach 1
    const options= page.locator("select#country option");
    await expect(options).toHaveCount(10);
    console.log(options);
    await page.waitForTimeout(3000);

    // Print the count
       const options= page.locator("select#country option");
    const count = await options.count();
    console.log(options,count);
    await expect(options).toHaveCount(10);
    await page.waitForTimeout(3000);

    //2) check no.of options in the dropdown- approach 2
    const optionsCount = await page.$$("select#country option");
    console.log('number of options in the dropdown are: ', optionsCount.length);
    await expect(optionsCount.length).toBe(10);
*/

    //3)check if a specific option is available in the dropdown
    //CHECK THIS
    const textContent=await page.locator("select#country option");
    await expect(textContent).toContain("India");
    await page.waitForTimeout(3000);
    await expect(textContent).toContain("Brazil");
    await page.waitForTimeout(3000);
    
/*
    //4)check presence of value in the dropdown options - using looping
    const options= await page.$$("select#country option");
    let status=false;
    for(const option of options)
    {
        //const optiontext=await option.textContent();
        let value=await option.textContent();
        if (value.includes('Germany'))
        {
            status=true;
            break;      
        }
    }
    await expect(status).toBeTruthy();
    await page.waitForTimeout(3000);
  */
}); 

