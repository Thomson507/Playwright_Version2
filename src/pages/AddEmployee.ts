import {Page,Locator} from '@playwright/test';
import {BasePage} from './BasePage';

export class AddEmployee extends BasePage{
    readonly addButton : Locator;
    readonly firstName : Locator;
    readonly lastName : Locator
    readonly SaveButton : Locator;

    constructor(page : Page){
        super(page);
        this.addButton = page.getByRole('button',{name :' Add '});
        this.firstName = page.getByRole('textbox',{name : 'First Name'});
        this.lastName = page.getByRole('textbox',{name : 'Last Name'});
        this.SaveButton = page.getByRole('button',{name : ' Save '});
    }
    async AddEmployeeDetails(firstname : string,lastname : string) : Promise<void> {
        await this.page.waitForLoadState('networkidle');
        await this.waitForElement(this.addButton);
        await this.click(this.addButton);
        await this.waitForElement(this.firstName);
        await this.fill(this.firstName,firstname);
        await this.waitForElement(this.lastName);
        await this.fill(this.lastName,lastname);
        await this.waitForElement(this.SaveButton);
        await this.click(this.SaveButton);
        await this.page.waitForLoadState('networkidle');
    }
}