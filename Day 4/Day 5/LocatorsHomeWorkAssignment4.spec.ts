import {test, expect} from "@playwright/test";

test.use({

storageState:'Data/sflogin.json'

})
test ("LocatorsHomeWorkAssignment1.spec", async ({page}) => {
await page.goto("https://orgfarm-a51ecda107-dev-ed.develop.my.salesforce.com") //storage state for Microsoft Edge
await page.waitForTimeout(2000) //storage state for Microsoft Edge
await page.getByRole('button', { name: 'App Launcher' }).click()
await page.getByRole('button', { name: 'View All Applications' }).click()
await page.waitForTimeout(10000);
await page.getByRole('link', { name: 'Individuals' }).click()
await page.getByRole('searchbox', { name: 'Search this list...' }).click();
await page.getByRole('searchbox', { name: 'Search this list...' }).fill('lastname');
await page.getByRole('searchbox', { name: 'Search this list...' }).press('Enter');
await page.waitForTimeout(2000);
await page.getByRole('button', { name: 'Show actions' }).first().click();
await page.getByRole('menuitem', { name: 'Edit' }).click();
await page.waitForTimeout(2000);
await page.getByRole('combobox', { name: 'Salutation Mr.' }).click();
await page.getByRole('option', { name: 'Mr.' }).click();
await page.getByRole('textbox', { name: 'First Name' }).fill('Kumar');
await page.getByRole('button', { name: 'Save', exact: true }).click();
await expect(
    page.getByRole('link', {
        name: 'Kumar lastname'
    })
).toBeVisible();
})



