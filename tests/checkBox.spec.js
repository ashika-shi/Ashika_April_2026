import { test, expect } from '@playwright/test';

test('select checkbox based on name', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const product = 'Laptop'; // change to any row name

  await page.locator(`//table[@id='productTable']//tr[td[text()='${product}']]//input[@type='checkbox']`).check();
});