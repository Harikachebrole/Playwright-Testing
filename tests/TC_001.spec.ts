import {test} from "@playwright/test"
import { general } from "../lib/General"
test('TC_001',async({page})=>
{
    const o=new general(page)
    await o.open_application();
    await o.login();
    await o.logout();
})