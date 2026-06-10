import { global } from "./Global";
export class general extends global
{
    async open_application()
    {
        await this.page.goto(this.url)
        console.log("Application Opened..")
    }
   async login()
   {
      await this.page.locator(this.textbox_LoginName).fill(this.username)
      await this.page.fill(this.textbox_Password,this.password)
      await this.page.locator(this.click_Login).click()
      await this.page.waitForTimeout(3000)
      console.log("Login Completed")
   }
   async AddEmployee()
   {
    await this.page.locator(this.PIM).hover()
    await this.page.locator(this.click_AddEmployee).click();
    await this.page.waitForTimeout(3000)
    const frameidentify=await this.page.frameLocator(this.frame)
    await this.page.waitForTimeout(3000)
    await frameidentify.locator(this.text_LastName).fill("Playwright")
    await frameidentify.locator(this.text_FirstName).fill("Practice")
    await frameidentify.locator(this.text_FileSelect).setInputFiles(this.upload_image)
    await frameidentify.locator(this.save).click()
    await this.page.waitForTimeout(3000)
    console.log("***Add an Employee***")
   }
   async deleteEmployee()
   {
    await this.page.locator(this.PIM).hover()
    await this.page.click(this.Emplist);
    await this.page.waitForTimeout(3000)
    const frameidentify=await this.page.frameLocator(this.frame)
    await frameidentify.locator(this.LastName_DD).selectOption("2")
    await frameidentify.locator(this.LastName_search).fill("playwright")
    await frameidentify.locator(this.search).click()
    await frameidentify.locator(this.checkbox).check();
    console.log("Checkbox is done")
    await frameidentify.locator(this.delete).click()
    console.log("***delete an Employee***")
   }
   async EditEmployee()
   {
    await this.page.locator(this.PIM).hover()
    await this.page.click(this.Emplist);
    await this.page.waitForTimeout(3000)
    const frameidentify=await this.page.frameLocator(this.frame)
    await frameidentify.locator(this.LastName_DD).selectOption("2")
    await frameidentify.locator(this.LastName_search).fill("playwright")
    await frameidentify.locator(this.search).click()
    await this.page.waitForTimeout(3000)
    console.log("Search completed..")
    await frameidentify.locator(this.Edit_EmployeeName).click()
    await this.page.waitForTimeout(3000)
    console.log("Employee found and clicked")
    await this.page.waitForTimeout(3000)
    await frameidentify.locator(this.Edit_button).click()
    console.log("Edit clicked")
    await frameidentify.locator(this.Radiobutton).click()
    console.log("Gender selected")
    await frameidentify.locator(this.MiddelName).fill("Middle")
    console.log("Middle name changed")
    await this.page.waitForTimeout(3000)
    await frameidentify.locator(this.DOB_full).clear();
    await frameidentify.locator(this.DOB_full).fill("1993-04-29")
    /*await frameidentify.locator(this.calendar_DOB).click()
    for(let i=1;i<=33;i++)
    {
    await frameidentify.locator(this.DOB_Year).click()
   }
   await this.page.waitForTimeout(3000)
   for(let i=1;i<=2;i++)
    {
    await frameidentify.locator(this.DOB_Month).click()
   }
   await this.page.waitForTimeout(3000)
    await frameidentify.locator(this.DOB).click()
    console.log("Selected DOB")*/
    await this.page.waitForTimeout(3000)
    await frameidentify.locator(this.Save_Edited).click()
    console.log("Saved the Edited Employee")
}
   async logout()
   {
    await this.page.locator(this.click_Logout).click()
    console.log("Logout Completed")
   }
}