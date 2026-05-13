import { test, expect } from '@playwright/test';

test('count rows in current page', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const rows = await page.locator('#productTable tbody tr').count();
  console.log('Rows in current page:', rows);
await page.locator("//tr[td='Smartwatch']//input").check();
  
});