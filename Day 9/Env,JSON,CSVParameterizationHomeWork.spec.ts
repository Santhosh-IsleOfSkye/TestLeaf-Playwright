import {test, expect} from "@playwright/test"
import data from '../../Data/Day-9 Homework JSONParametrization.json'; //JSON
import { parse } from "csv-parse/sync"; //CSV
import fs from "fs"; //CSV
import path from "path"; //CSV

//Env Parameterization of login credentials using different environments
import dotenv from "dotenv"
let filename=process.env.envFile || "uat" || "prod" || "qa" 
dotenv.config({path:`utils/${filename}.env`})
let url=process.env.LF_Url as string
let username=process.env.LF_Username as string
let password=process.env.LF_Password as string

//CSV Parameterization
let value: any[] = parse(
  fs.readFileSync("Data/Day-9 Homework CSVParametrization.csv", "utf-8"),
  { columns: true, skip_empty_lines: true },
);

//JSON Parameterization + CSV inclusion (i)
for (let [i, ReadingFiles] of data.entries()) {
test (`read data from JSON file ${ReadingFiles.TCID}`, async({page}) => {

//Launch the test by assigning Env declared credentials. Then Run the tests by setting different Env in CLI
await page.goto(url) //env
await page.waitForLoadState('domcontentloaded')
await page.getByRole('textbox', { name: 'Username' }).fill(username) //env
await page.getByRole('textbox', { name: 'Password' }).fill(password) //env
await page.getByRole('button', { name: 'Login' }).click()


await page.getByRole('link', { name: 'CRM/SFA' }).click()
await page.getByRole('link', {name: 'Leads', exact:true}).click()
await page.getByRole('link', { name: 'Create Lead' }).click()
await page.locator('#createLeadForm_companyName').fill(value[i]["Company Name"]) //CSV
await page.locator('#createLeadForm_firstName').fill(value[i]["First name"]) //CSV
await page.locator('#createLeadForm_lastName').fill(value[i]["Last name"]) //CSV
await page.locator('#createLeadForm_dataSourceId').selectOption({label: ReadingFiles.Source}) //JSON
await page.locator('#createLeadForm_marketingCampaignId').selectOption({ value: ReadingFiles["Marketing Campaign"] }) //JSON

//1. To print all the values of dropdown
let ddownlocatorref=page.locator('#createLeadForm_marketingCampaignId option')
let ddCount=await ddownlocatorref.count()
console.log(ddCount -1)//8

//1(a). Use for loop for iteration & print options only
for(let i=0;i<ddCount;i++){
console.log(await ddownlocatorref.nth(i).innerText());
await page.waitForTimeout(2000)
}

await page.locator('#createLeadForm_industryEnumId').selectOption({ index: ReadingFiles.Industry }) //JSON
await page.locator('#createLeadForm_currencyUomId').selectOption({ value: ReadingFiles["Preferred Currency"] }) //JSON
await page.locator('#createLeadForm_generalCountryGeoId').selectOption({ value: ReadingFiles.Country }) //JSON
await page.locator('#createLeadForm_generalStateProvinceGeoId').selectOption({ value: ReadingFiles["State/Province"]}) //JSON

//2. To print all the values of dropdown
let ddownlocatorref2=page.locator('#createLeadForm_generalStateProvinceGeoId option')
let ddCount2=await ddownlocatorref2.count()
console.log(ddCount2 -1)//35

//2(a). Use for loop for iteration & print options only
for(let i=0;i<ddCount2;i++){
console.log(await ddownlocatorref2.nth(i).innerText());
//await page.waitForTimeout(2000)
}

//Tester notes: do not wait for schedulednavigations to finish
await page.locator('input[name="submitButton"]').click({ noWaitAfter: true }) //do not wait for schedulednavigations to finish
await page.waitForURL('**viewLead**')

})

}