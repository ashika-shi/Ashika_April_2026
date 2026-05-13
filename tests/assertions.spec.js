import { test, expect } from '@playwright/test';
test('locators',async({page})=>{

await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics');
await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics');
await expect(page).toHaveTitle('nopCommerce demo store. Register');
const logoElement = page.locator ('div.header-logo');
await expect(logoElement).toBeVisible();

const NavElectronics=page.locator('//a[text()="Electronics"]');
await expect(NavElectronics).toBeEnabled();

const checkBox = page.locator('input#gender-male');
await checkBox.click();
await expect(checkBox).toBeChecked();

const newsLetterCheckBox = page.locator('input#NewsLetterSubscriptions_0__IsActive');
await newsLetterCheckBox.check();
await expect(newsLetterCheckBox).toBeChecked();

});


