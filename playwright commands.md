**TERMINAL**



npx playwright test

npx playwright test homePage.spec.js

npx playwright test homePage.spec.js --project chromium

npx playwright test homePage.spec.js --project chromium --headed

npx playwright test homePage.spec.js --project chromium --headed --debug



npx playwright show-report



\---runs all tests on all browser in headless mode

\---runs specific test file

\---runs in specific browser3



**SYNTAX**



// const {test, expect} = require('@playwright/test');



import { test, expect } from '@playwright/test';



test('home page', async ({ page }) => {

&#x20; await page.goto('https://www.demoblaze.com/');



&#x20; const pageTitle = await page.title();

&#x20; console.log('page title is :', pageTitle);



&#x20; await expect(page).toHaveTitle('STORE');



&#x20; const pageURL = page.url();

&#x20; console.log('page URL is :', pageURL);



&#x20; await expect(page).toHaveURL('https://www.demoblaze.com/');



&#x20; await page.close();});



**LOCATORS**



By id: tagname#attribute value of id...



By class: tagname.attribute value of class...



Attribute value: //@tagname\[attribute name='attribute value']



**X path**

1. Absolute path- /
2. Relative path- //: //tagname\[@attributename="attribute value"]
3. Dynamic path:

&#x20;       i)  Text poisition: //tagname\[text()="visible text"]



&#x20;       ii) Contains: //tagname\[contains(text(),"partial visible text")]

&#x20;                            (OR)

&#x20;                    //tagname\[contains(@attributeName,"partial attribute value")]



&#x20;      iii) Starts with: //tagname\[starts-with(text(),"starting visible text")]

&#x20;                            (OR)

&#x20;                       //tagname\[starts-with(@attributeName,"starting attribute value")]



//input\[@aria-autocomplete="list"]/parent::div

//input\[@aria-autocomplete="list"]/child::label/following-sibling::input





**InBuild Locators**

page.getByRole()

&#x20;                await expect(page.getByRole('heading', { name: 'Sign up' })).toBeVisible();

&#x20;                await page.getByRole('checkbox', { name: 'Subscribe' }).check();

&#x20;                await page.getByRole('button', { name: /submit/i }).click();

&#x20;page.getByLabel()

&#x20;                await page.getByLabel('Password').fill('secret');

&#x20;page.getByPlaceholder()

&#x20;                await page.getByPlaceholder('name@example.com').fill('playwright@microsoft.com');

page.getByText()

&#x20;                await expect(page.getByText('Welcome, John')).toBeVisible();

&#x20;page.getByAltText()

&#x20;                await page.getByAltText('playwright logo').click();

page.getByTitle()

&#x20;                await expect(page.getByTitle('Issues count')).toHaveText('25 issues');

page.getByTestId()

&#x20;                await page.getByTestId('directions').click();

