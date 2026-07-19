import {Page,Locator} from '@playwright/test';
import {BasePage} from './BasePage';

export class Pimpage extends BasePage{
    readonly Pimmenu : Locator;
    readonly employeeName : Locator;
    readonly employeeNameDropdown : Locator;
    readonly employeeId : Locator;
    readonly employeeStatus : Locator;
    readonly employeeStatusDropdown : Locator;
    /*readonly include : Locator;
    readonly includeDropdown : Locator;
    readonly supervisorName : Locator;
    readonly subUnit : Locator;
    readonly subUnitDropdown : Locator;
    readonly jobTitle : Locator;
    readonly jobTitleDropdown : Locator;*/
    readonly searchButton : Locator;
    //readonly resetButton : Locator;
  

    constructor(page : Page){
        super(page);
        this.Pimmenu = page.getByRole('link',{name :'PIM'});
        this.employeeName = page.getByPlaceholder('Type for hints...').first();
        this.employeeNameDropdown = page.locator('//div[@class="oxd-autocomplete-dropdown --positon-bottom"]/div');
        this.employeeId = page.locator('//div[@class="oxd-grid-item oxd-grid-item--gutters"]/div/div/input');
        this.employeeStatus = page.locator('//div[@class="oxd-select-wrapper"]/div/div/i').nth(0);
        this.employeeStatusDropdown = page.locator('//div[@class="oxd-select-dropdown --positon-bottom"]/div[@class="oxd-select-option"]');
        this.searchButton = page.getByRole('button', { name: ' Search ' });
        
    }
    async clickPimMenu() : Promise<void> {
        await this.waitForElement(this.Pimmenu);
        await this.click(this.Pimmenu);
    }
    async employeesearchPartial(empname : string,employee :string,employeeId :string,employeeStatus :string) : Promise<void> {
        await this.waitForElement(this.employeeName);
        await this.employeeName.pressSequentially(empname);
        //await this.waitForElement(this.employeeNameDropdown);
        const dropdownOptions =  this.employeeNameDropdown;
        const dropdownCount = await dropdownOptions.count();
        for(let i=0;i<dropdownCount;i++){
            if(await dropdownOptions.nth(i).innerText() === employee){
                await dropdownOptions.nth(i).click();
                break;
            }
        }
        await this.waitForElement(this.employeeId);
        await this.fill(this.employeeId,employeeId);
        await this.waitForElement(this.employeeStatus);
        await this.click(this.employeeStatus);
        const statusDropdownOptions = this.employeeStatusDropdown;
        const statusDropdownCount = await statusDropdownOptions.count();
        for(let i=0;i<statusDropdownCount;i++){
            if(await statusDropdownOptions.nth(i).innerText() === employeeStatus){
                await statusDropdownOptions.nth(i).click();
                break;
            }
        }
        await this.waitForElement(this.searchButton);
        await this.searchButton.click();

    }
    
}