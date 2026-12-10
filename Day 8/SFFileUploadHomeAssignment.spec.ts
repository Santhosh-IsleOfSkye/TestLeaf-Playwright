///<reference types="node"/>
import { test, expect } from "@playwright/test";
import { log } from "console";
import path from 'path'
test('Sales force login', async ({ page }) => {
    await page.goto("https://login.salesforce.com/")
    await page.getByPlaceholder('Enter your email address...').fill('santhosh.capricorn@gmail.com')
    await page.getByRole('button', { name: 'Continue' }).click()
    await page.getByLabel('Password for santhosh.capricorn@gmail.com').fill('London@2017')
    await page.getByText('Log In', { exact: true }).click()
    await page.waitForTimeout(20000)
    await page.getByRole('button', { name: 'App Launcher' }).click()
    await page.getByRole('button', { name: 'View All Applications' }).click()
    await page.getByRole('combobox', { name: 'Search apps or items...' }).fill("Accounts")
    await page.getByRole('link', { name: 'Accounts' }).waitFor({ state: 'visible', timeout: 30000 })
    await page.getByRole('link', { name: 'Accounts' }).click()
    await page.getByRole('button', { name: 'New' }).click()
    await page.getByRole('textbox', { name: 'Account Name' }).fill('Fileupload')

    await page.getByRole('combobox', { name: 'Rating' }).click();
    await page.locator("//span[text()='Warm']").click()


    await page.getByRole('combobox', { name: 'Type' }).click();
    await page.locator("//span[text()='Prospect']").click()

    await page.getByRole('combobox', { name: 'Industry' }).click();
    await page.locator("//span[text()='Banking']").click()


    await page.getByRole('combobox', { name: 'Ownership' }).click();
    await page.locator("//span[text()='Public']").click()


    await page.getByRole('button', { name: 'Save', exact: true }).click()
    await expect(page.locator("//span[text()='SANTHOSH SUBRAMANI']")).toHaveText("SANTHOSH SUBRAMANI")

    //Method 2: Event listener method (DOM doesn't have input type= file)
    //Single file upload:

    //register the event listener and create promise

    let fileupload = page.waitForEvent('filechooser')

    //click action
    await page.getByText('Upload Files', { exact: true }).first().click()

    //resolve the promise and store the file chooser ref in a variable

    let upload = await fileupload

    //Option 2: upload with absolute path
    await upload.setFiles(path.join(__dirname, '../../Data/ChatGPT.jpg')) //Note: ../ is nothing but "cd.." used in CLI to come back to the root directory
    await page.getByRole('button', { name: 'Done' }).click()

    //exact match
    await expect(page.getByTitle('ChatGPT')).toHaveText('ChatGPT')

    //partial match
    await expect(page.getByTitle('ChatGPT')).toContainText('GPT')

})




