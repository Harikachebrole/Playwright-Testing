# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TestSuite.spec.ts >> Test Suite >> Add New Employee
- Location: tests\TestSuite.spec.ts:12:9

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://ctcorphyd.com/SureshIT/login.php
Call log:
  - navigating to "https://ctcorphyd.com/SureshIT/login.php", waiting until "load"

```

# Test source

```ts
  1  | import { global } from "./Global";
  2  | export class general extends global
  3  | {
  4  |     async open_application()
  5  |     {
> 6  |         await this.page.goto(this.url)
     |                         ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://ctcorphyd.com/SureshIT/login.php
  7  |         console.log("Application Opened..")
  8  |     }
  9  |    async login()
  10 |    {
  11 |       await this.page.locator(this.textbox_LoginName).fill(this.username)
  12 |       await this.page.fill(this.textbox_Password,this.password)
  13 |       await this.page.locator(this.click_Login).click()
  14 |       await this.page.waitForTimeout(3000)
  15 |       console.log("Login Completed")
  16 |    }
  17 |    async AddEmployee()
  18 |    {
  19 |     await this.page.locator(this.PIM).hover()
  20 |     await this.page.locator(this.click_AddEmployee).click();
  21 |     await this.page.waitForTimeout(3000)
  22 |     const frameidentify=await this.page.frameLocator(this.frame)
  23 |     await this.page.waitForTimeout(3000)
  24 |     await frameidentify.locator(this.text_LastName).fill("Playwright")
  25 |     await frameidentify.locator(this.text_FirstName).fill("Practice")
  26 |     await frameidentify.locator(this.text_FileSelect).setInputFiles(this.upload_image)
  27 |     await frameidentify.locator(this.save).click()
  28 |     await this.page.waitForTimeout(3000)
  29 |     console.log("***Add an Employee***")
  30 |    }
  31 |    async deleteEmployee()
  32 |    {
  33 |     await this.page.locator(this.PIM).hover()
  34 |     await this.page.click(this.Emplist);
  35 |     await this.page.waitForTimeout(3000)
  36 |     const frameidentify=await this.page.frameLocator(this.frame)
  37 |     await frameidentify.locator(this.LastName_DD).selectOption("2")
  38 |     await frameidentify.locator(this.LastName_search).fill("playwright")
  39 |     await frameidentify.locator(this.search).click()
  40 |     await frameidentify.locator(this.checkbox).check();
  41 |     console.log("Checkbox is done")
  42 |     await frameidentify.locator(this.delete).click()
  43 |     console.log("***delete an Employee***")
  44 |    }
  45 |    async EditEmployee()
  46 |    {
  47 |     await this.page.locator(this.PIM).hover()
  48 |     await this.page.click(this.Emplist);
  49 |     await this.page.waitForTimeout(3000)
  50 |     const frameidentify=await this.page.frameLocator(this.frame)
  51 |     await frameidentify.locator(this.LastName_DD).selectOption("2")
  52 |     await frameidentify.locator(this.LastName_search).fill("playwright")
  53 |     await frameidentify.locator(this.search).click()
  54 |     await this.page.waitForTimeout(3000)
  55 |     console.log("Search completed..")
  56 |     await frameidentify.locator(this.Edit_EmployeeName).click()
  57 |     await this.page.waitForTimeout(3000)
  58 |     console.log("Employee found and clicked")
  59 |     await this.page.waitForTimeout(3000)
  60 |     await frameidentify.locator(this.Edit_button).click()
  61 |     console.log("Edit clicked")
  62 |     await frameidentify.locator(this.Radiobutton).click()
  63 |     console.log("Gender selected")
  64 |     await frameidentify.locator(this.MiddelName).fill("Middle")
  65 |     console.log("Middle name changed")
  66 |     await this.page.waitForTimeout(3000)
  67 |     await frameidentify.locator(this.DOB_full).clear();
  68 |     await frameidentify.locator(this.DOB_full).fill("1993-04-29")
  69 |     /*await frameidentify.locator(this.calendar_DOB).click()
  70 |     for(let i=1;i<=33;i++)
  71 |     {
  72 |     await frameidentify.locator(this.DOB_Year).click()
  73 |    }
  74 |    await this.page.waitForTimeout(3000)
  75 |    for(let i=1;i<=2;i++)
  76 |     {
  77 |     await frameidentify.locator(this.DOB_Month).click()
  78 |    }
  79 |    await this.page.waitForTimeout(3000)
  80 |     await frameidentify.locator(this.DOB).click()
  81 |     console.log("Selected DOB")*/
  82 |     await this.page.waitForTimeout(3000)
  83 |     await frameidentify.locator(this.Save_Edited).click()
  84 |     console.log("Saved the Edited Employee")
  85 | }
  86 |    async logout()
  87 |    {
  88 |     await this.page.locator(this.click_Logout).click()
  89 |     console.log("Logout Completed")
  90 |    }
  91 | }
```