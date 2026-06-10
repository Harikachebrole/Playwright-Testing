import {test} from "@playwright/test"
import {allure} from "allure-playwright"
 test('Allure Report',async({page})=>
{
    await allure.step('Open Application',async()=>
        {
            page.goto('https://ctcorphyd.com/SureshIT/login.php')
            await page.waitForTimeout(3000)
            console.log("Application is opened")
        })
         await allure.step('Provide UserName',async()=>
        {
            await page.locator('//input[@name="txtUserName"]').fill("sureshIT")
            console.log("UserName Successfully......")
        })
         await allure.step('Provide Password',async()=>
        {
            await page.locator('//input[@name="txtPassword"]').fill("sureshit")
            console.log("Password Successfully......")
        })
         await allure.step('Login application',async()=>
        {
            await page.locator('//input[@type="Submit"]').click()
            console.log("Login Successfully......")
        })
        await allure.step('logout Application',async()=>
        {
            await page.getByText('Logout').click()
            console.log("Logged Out successfully....")
        })
})