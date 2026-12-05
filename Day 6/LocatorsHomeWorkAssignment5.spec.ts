 import test from "@playwright/test";
test ('learn css selectors',async ({page}) => {

    await page.goto('https://leaftaps.com/opentaps/control/main')
    await page.getByRole('textbox', { name: 'Username' }).fill('Demosalesmanager')
    await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')
    await page.getByRole('button', { name: 'Login' }).click()
     await page.getByRole('link', { name: 'CRM/SFA' }).click()
     await page.getByRole('link', { name: 'Leads', exact: true }).click()
     await page.getByRole('link', { name: 'Create Lead' }).click()
     await page.locator('#createLeadForm_companyName').fill('TestLeaf')
     await page.locator('#createLeadForm_firstName').fill('John')
    await page.locator('#createLeadForm_lastName').fill('Doe')
    await page.locator('#createLeadForm_personalTitle').fill('Mr.')
    await page.locator('#createLeadForm_generalProfTitle').fill('Software Engineer')
    await page.locator('#createLeadForm_annualRevenue').fill('100000')
    await page.locator('#createLeadForm_departmentName').fill('This is a test lead.')
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('123-456-7890')
      await page.locator('input[name="submitButton"]').click()

}) 

    