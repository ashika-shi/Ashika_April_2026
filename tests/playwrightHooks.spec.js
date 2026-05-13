import {test, expect} from '@playwright/test';
let browser;
let page;

test.beforeAll(async () => {
    browser = await chromium.launch({
        headless: false});
    page = await browser.newPage();
});