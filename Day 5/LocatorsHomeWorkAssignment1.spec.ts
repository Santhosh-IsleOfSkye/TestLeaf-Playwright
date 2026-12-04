import {test, expect} from "@playwright/test";

test.use({

storageState:'Data/sflogin.json'

})
test ("LocatorsHomeWorkAssignment1.spec", async ({page}) => {
await page.goto("https://orgfarm-a51ecda107-dev-ed.develop.my.salesforce.com") //storage state for Microsoft Edge
await page.waitForTimeout(2000) //storage state for Microsoft Edge
await page.getByRole('button', { name: 'App Launcher' }).click()
await page.getByRole('button', { name: 'View All Applications' }).click()
await page.getByText('SalesManage your sales').waitFor({ state: 'visible' }) //Wait until sales becomes visible
await page.getByText('SalesManage your sales').click()
await page.getByRole('link', { name: 'Leads' }).click()
await page.getByRole('button', { name: 'New' }).click()
await page.getByRole('combobox', { name: 'Salutation' }).click()
await page.locator('span').filter({ hasText: 'Mr.' }).nth(1).click()
await page.getByRole('textbox', { name: 'Last Name' }).fill("Subramani")
await page.getByRole('textbox', { name: 'Company' }).fill("Tata Consultancy Services")
await page.getByRole('combobox', { name: 'Lead Status' }).click()
await page.getByRole('button', { name: 'Save', exact: true }).click()
await expect(page.locator('lightning-formatted-name')).toHaveText("Mr.  Subramani")
})



