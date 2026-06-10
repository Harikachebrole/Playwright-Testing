import {test} from "@playwright/test"
import { general } from "../lib/General"
test('Delete Employee',async({page})=>
{
    const deltefun=new general(page)
    await deltefun.open_application();
    await deltefun.login();
    await deltefun.deleteEmployee();
    await deltefun.logout();
})