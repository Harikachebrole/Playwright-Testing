import {test} from "@playwright/test"
import { general } from "../lib/General"
test('Add New Employee',async({page})=>
{
    const a=new general(page)
    await a.open_application();
    await a.login();
    await a.AddEmployee();
    await a.logout();
})