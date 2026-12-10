///<reference types="node"/>
import {test,expect} from "@playwright/test"

import path from 'path'

test.only('file upload with <input type=file',async ({page}) => {

await page.goto('https://www.leafground.com/file.xhtml')

//Method 1: Direct upload method (DOM should have (//input[@type="file"]) )

//Find the locator
       /* ('//input[@type="file"])[2]') */

//with ref

let fileupload=page.locator('(//input[@type="file"])[2]')
await fileupload.setInputFiles([path.join(__dirname,'../../Data/ChatGPT.jpg'), path.join(__dirname,'../../Data/Claude.jpg')])

//exact match
await expect (page.locator("//div[text()='ChatGPT.jpg']")).toHaveText('ChatGPT.jpg')
await expect (page.locator("//div[text()='Claude.jpg']")).toHaveText('Claude.jpg')

//partial match
await expect (page.locator("//div[text()='ChatGPT.jpg']")).toHaveText('ChatGPT.jpg')
await expect (page.locator("//div[text()='Claude.jpg']")).toHaveText('Claude.jpg')
   
})


/*  Method 2  (DOM doesn't have (//input[@type="file"]) )
///<reference types="node"/>
import {test,expect} from "@playwright/test"
import path from 'path'
test('Multiple File upload with <input type=file',async ({page}) => {

//Step 1: Launch the URL    
await page.goto('https://www.leafground.com/file.xhtml')

//Method 2:  (DOM doesn't have (//input[@type="file"]) )
//Step 2: Identify the locator & create reference

let AdvancedUpload = page.locator("(//span[text()='Choose'])[2]")  //reference created


//Step 3: Register the Event Listener & do not resolve the promise

let fileupload= page.waitForEvent('filechooser')

//Step 4: Create the trigger action: using click()

await AdvancedUpload.click()

//Step 5: Resolve the Promise (event listener) & store the filechooser in a variable

    let CompleteUpload   =  await fileupload 

//Step 6: upload with absolute path
await CompleteUpload.setFiles([path.join(__dirname,'../../Data/ChatGPT.jpg'), path.join(__dirname,'../../Data/Claude.jpg') ])
await expect (page.locator("//div[text()='ChatGPT.jpg']")).toHaveText('ChatGPT.jpg')
await expect (page.locator("//div[text()='Claude.jpg']")).toHaveText('Claude.jpg')

}) 
*/

