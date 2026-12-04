import {expect, test} from "@playwright/test";

test ("AssertionsHomeWorkAssignment5.spec", async ({page}) => {
await page.goto("https://www.leafground.com/") 
await page.getByRole('link').filter({ hasText: 'Element' }).click();
await page.getByRole('link', { name: 'Text Box' }).click()
await expect(page.getByRole('heading', { name: 'Verify if text box is disabled' })).toBeVisible();
await expect(page.getByPlaceholder("Disabled")).toBeDisabled();
await expect(page.getByRole('heading', { name: 'Type your name', exact: true })).toBeVisible();
await expect(page.getByRole('textbox', { name: 'Babu Manickam' })).toBeEditable();
await page.getByRole('textbox', { name: 'Babu Manickam' }).fill("Babu Manickam");
await expect(page.getByRole('heading', { name: 'Append Country to this City.' })).toBeVisible();
await expect.soft(page.locator('(//input[@role=\'textbox\'])[2]')).toBeDisabled();
await page.getByRole('textbox', { name: 'Babu Manickam' }).fill(""); //Optional not mandatory
await page.getByRole('textbox', { name: 'Babu Manickam' }).fill("Playwright Learning");
});