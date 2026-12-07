import {test, expect} from "@playwright/test"
test ("Multiwindow Handling Homework", async({page,context}) => {

//Step 1: Lauch the Application URL    
await page.goto("https://leaftaps.com/opentaps/control/main")
await page.waitForLoadState('domcontentloaded')

//Step 2: Identify the locator & create reference
await page.getByRole('textbox', { name: 'Username' }).fill('demosalesmanager')
await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')
await page.getByRole('button', { name: 'Login' }).click()
await page.getByRole('link', { name: 'CRM/SFA' }).click()
await page.getByRole('link', {name: 'Leads', exact:true}).click()
await page.getByRole('link', {name: 'Merge Leads'}).click()
let FromLeadWidget = page.getByRole('link', { name: 'Lookup' }).nth(0) //Creating Reference: await page.getByRole('link', { name: 'Lookup' }).nth(0).click()
let ToLeadWidget = page.getByRole('link', { name: 'Lookup' }).nth(1)  //Creating Reference: await page.getByRole('link', { name: 'Lookup' }).nth(1).click()


//Step 3: Register an Event Listner (with) Promise & Assign to array
let [newPage1]=await Promise.all([context.waitForEvent('page'),FromLeadWidget.click()])
await newPage1.waitForTimeout(10000)
await newPage1.locator("(//div[@class='x-grid3-cell-inner x-grid3-col-partyId']//a)[1]").click()

let [newPage2]=await Promise.all([context.waitForEvent('page'),ToLeadWidget.click()])
await newPage2.waitForTimeout(10000)
await newPage2.locator("(//div[@class='x-grid3-cell-inner x-grid3-col-partyId']//a)[2]").click()

//Step 3(a): Alert pop-ups
page.once('dialog',async(alert)=>{
let alertType=alert.type()  
console.log(alertType);        
let alertMessage=alert.message()  
console.log(alertMessage);        
await alert.accept() 
});

await page.getByRole('link',{name: 'Merge', exact:true}).click({noWaitAfter: true})

//Step 3(b): Assert the title of the page
await page.waitForTimeout(20000);
console.log(await page.title())
await expect(page).toHaveTitle("View Lead | opentaps CRM")
})
