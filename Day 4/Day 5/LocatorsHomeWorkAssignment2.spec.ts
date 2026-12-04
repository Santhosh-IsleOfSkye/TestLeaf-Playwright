import test from "@playwright/test";
test ('LocatorsHomeWorkAssignment2.spec',async ({page}) => {

    await page.goto('https://leaftaps.com/opentaps/control/main')
    await page.getByRole('textbox', { name: 'Username' }).fill('democsr2')
    await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')
    await page.getByRole('button', { name: 'Login' }).click()
    await page.getByRole('link', { name: 'CRM/SFA' }).click()
    await page.getByRole('link', { name: 'Leads', exact: true }).click()
    await page.getByRole('link', { name: 'Create Lead' }).click()
   await page.getByRole('textbox', { name: 'Company Name:' }).fill('TestLeaf')
   await page.getByRole('textbox', { name: 'First name:' }).fill('Santhosh')
   await page.getByRole('textbox', { name: 'Last name:' }).fill('Subramani')
    await page.locator('#createLeadForm_companyName').fill('TestLeaf')
     await page.locator('#createLeadForm_firstName').fill('Santhosh')
    await page.locator('#createLeadForm_lastName').fill('Subramani')
    //Tester notes: do not wait for schedulednavigations to finish
    await page.locator('input[name="submitButton"]').click({ noWaitAfter: true }) //do not wait for schedulednavigations to finish
    await page.waitForURL('**viewLead**');
    await page.locator('//a[text()="Edit"]').click()
    await page.locator('#updateLeadForm_companyName').fill('TestLeafInstitute')
    await page.getByRole('button', { name: 'Update' }).click()
})


