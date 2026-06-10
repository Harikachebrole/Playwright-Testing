import {test} from "@playwright/test"
import { general } from "../lib/General"
test('Edit Employee Details',async({page})=>
{
    const Edit_Emp_Details=new general(page)
    await Edit_Emp_Details.open_application()
    await Edit_Emp_Details.login()
    await Edit_Emp_Details.EditEmployee()
    await Edit_Emp_Details.logout()
})