import {test} from "@playwright/test"
import { general } from "../lib/General"
test.describe('Test Suite',()=>
{
    test('TC_001',async({page})=>
    {
        const o=new general(page)
        await o.open_application();
        await o.login();
        await o.logout();
    })
    test('Add New Employee',async({page})=>
    {
        const o=new general(page)
        await o.open_application();
        await o.login();
        await o.AddEmployee();
        await o.logout();
    })
})