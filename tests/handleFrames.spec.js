import {test,expect} from '@playwright/test';

test('frames',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');
  /*  
    //total frames
    const allframes=await page.frames();
    console.log('total frames are: ',allframes.length);

    //approach 1 using name of url
    const frame1=page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1.html'});
        await frame1.fill('[type="text"]','Subash');
        await page.waitForTimeout(2000);

        //approach 2 using frame locator
        await (page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']")).fill('Hello');
        await page.waitForTimeout(2000);

        //approach 3 using index

        const frameByIndex = allframes[1]; // index starts from 0

    const frame3= page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
    await frame3.locator('input[type="text"]').fill('Frame 3');
    await page.waitForTimeout(2000);
    


    await page.goto('https://ui.vision/demo/webtest/frames/')

    const totalframe=await page.frames()
    console.log('allframes:',totalframe.length)
*/
    // Frame 1
    const page1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' })
    await page1.locator('//input[@name="mytext1"]').fill('ashika')
    await page.waitForTimeout(3000);

    // Frame 2
    const page2 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_2.html' })
    await page2.locator('//input[@name="mytext2"]').fill('gs')
    await page.waitForTimeout(3000);

    // Frame 3
    const page3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' })
    await page3.locator('//input[@name="mytext3"]').fill('ashika gs')
    await page.waitForTimeout(2000);

    // First set of child frames (page 1 of form)

    // Radio
    await (page3.innerFrame())[0].locator('//div[@id="i9"]').click()
    await page.waitForTimeout(1500);

    // Checkbox
    await (page3.innerFrame())[0].locator('//div[@id="i21"]').check()

    // Dropdown 
    await (page3.innerFrame())[0].locator('//div[@role="listbox"]').click()
    await page.waitForTimeout(1000);

    await (page3.innerFrame())[0].locator('[role="option"]:has-text("Yes")').click()
    await page.waitForTimeout(2000);

    // Next button
    await (page3.innerFrame())[0].locator('//span[text()="Next" and @class="NPEfkd RveJvd snByac"]').click()
    await page.waitForTimeout(2000);
   
    const newChildFrames = page3.childFrames()
  
// Short text
await newChildFrames[0].locator('//input[@class="whsOnd zHQkBf"]').fill('hi , how are u ?')
await page.waitForTimeout(2000);

// Long answer  
await newChildFrames[0].locator('//textarea[@class="KHxj8b tL9Q4c"]').fill('today topic is frame and inner frame completed')
await page.waitForTimeout(2000);

// Submit
await newChildFrames[0].locator('//span[text()="Submit"]').click()
await page.waitForTimeout(2000);

});
