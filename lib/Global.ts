import { Page } from "@playwright/test";
export class global{
    constructor(public page:Page)
    {
        this.page=page
    }
   // ********Test Data*************
    public url='https://ctcorphyd.com/SureshIT/login.php'
    public username="SureshIT"
    public password="sureshit"
    // ********Locators / Objects*************
    public textbox_LoginName="//input[@name='txtUserName']" 
    public textbox_Password="//input[@name='txtPassword']" 
    public click_Login='//input[@type="Submit"]'
    public click_Logout="//*[@id='option-menu']/li[3]/a"
    public click_AddEmployee='text="Add Employee"'
    public PIM='//*[@id="pim"]/a/span'
    public text_LastName='//input[@name="txtEmpLastName"]'
    public text_FirstName='//input[@name="txtEmpFirstName"]'
    public text_FileSelect='//input[@name="photofile"]'
    public frame='//iframe[@id="rightMenu"]' 
    public upload_image="C:/Users/bhrag/OneDrive/Pictures/image_0.jpg"
    public save='//input[@class="savebutton"]'
    public delete='//input[@value="Delete"]'
    public LastName_DD='//select[@id="loc_code"]'
    public LastName_search='//input[@name="loc_name"]'
    public search='//input[@value="Search"]'
    public checkbox='//input[@value="7773"]'
    public Emplist='text=Employee List'
    public MiddelName='//input[@name="txtEmpMiddleName"]'
    public Radiobutton='//input[@class="formRadio"][@value="2"][@id="gender2"]';
    public Edit_button='//input[@class="editbutton"][@name="EditMain"][@id="btnEditPers"][@value="Edit"]';                       
    public Edit_EmployeeName='//*[@id="standardView"]/table/tbody/tr[2]/td[3]/a'
    public DOB_Year='//a[@title="Previous year"]'
    public DOB='//a[@class="selector"][text()="29"]'
    public close_DOB='//span[@class="close-icon calclose"]'
    public calendar_DOB='//input[@class="calendarBtn"][@name="btnDOB"]'
    public DOB_Month='//a[@title="Previous month"]'
    public Save_Edited='//input[@class="savebutton"][@name="EditMain"][@id="btnEditPers"]'
    public logout_edit='//a[@target="rightMenu"][text()="Logout"]'
    public DOB_full='//input[@id="DOB"][@class="formDateInput"]'
}