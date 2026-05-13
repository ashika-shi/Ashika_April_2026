import { test, expect } from '@playwright/test';

test('locating multiple urls',async({page})=>{





&#x20; await page.goto('https://demoblaze.com/');

&#x20; 

&#x20;   const links=await page.$$("a");

&#x20;   for(const allLink of a)

&#x20;       

&#x20;   {

&#x20;       const linktext=await allLink.textContent();

&#x20;       

&#x20;       console.log(linktext);

&#x20;   }

&#x20;   }

);



for (const links..., links in 'a' tag are saved in links

for(const url of links)  that links are stored in 







import { test, expect } from '@playwright/test'; 

test('locating multiple elements',async({page})=>{ 

await page.goto('https://demoblaze.com/'); 

await page.waitForSelector("//a"); 

//const links=await page.locator("//div\[@id='tbodyid']//h4/a").all(); 

const products=await page.$$("//a");

&#x20;for(const link of products){

&#x20;const href=await link.getAttribute('href'); 

if (href) { 

console.log(new URL(href, page.url()).href);

&#x20;}

&#x20;} 

});

