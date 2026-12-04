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
await page.getByRole('button', {name: 'Individuals List'}).click();
await page.getByRole('menuitem', {name: 'New Individual'}).click();
await page.getByRole('textbox', { name: 'Last Name *' }).fill("lastname")
await page.getByRole('button', { name: 'Save', exact: true }).click()
await expect(
    page.getByLabel('Highlights panel header')
        .getByText('subramani')
).toHaveText('subramani');
})

//Notes for Tester - To check the Spinner issues/Scripts gets flaky
//await page.locator('lightning-spinner').highlight();
//console.log(await page.locator('lightning-spinner').count());
//await page.locator('lightning-spinner').waitFor({ state: 'hidden', timeout: 30000  }); //inspect the spinner since its loading longer
//await expect(page.getByRole('link', { name: 'Individuals' })).toBeVisible({ timeout: 60000 });
/*Later, when you learn:
custom waits
explicit waits
retry mechanisms
framework utilities
you'll revisit this and build a reusable Salesforce wait helper. */



