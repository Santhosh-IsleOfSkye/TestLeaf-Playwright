/*Breakout Question Paper:
Launch the URL: https://www.leafground.com/alert.xhtml
Click on Prompt Dialog.
Switch to the JavaScript prompt alert.
Enter a value using accept("Playwright"). */



import {test} from "@playwright/test";
test('learn alerts with page.once',async ({page}) => { //learn alerts with page.once->handles only first occuring alert and stops listening
await page.goto('https://www.leafground.com/alert.xhtml')
page.once('dialog',async(alert)=>{

    let alertType=alert.type()     //optional for printing
    console.log(alertType);        //optional for printing

    let alertMessage=alert.message()  //optional for printing
    console.log(alertMessage);        //optional for printing

    await alert.accept("Playwright") 
    });

await page.locator('(//li[@role=\'menuitem\']//i)[5]').click()
await page.locator('(//li[@role=\'menuitem\']//a)[5]').click()
await page.locator('(//span[text()="Show"])[5]').click() 
//playwright will automatically switch to the alert and we can handle it using page.once

});