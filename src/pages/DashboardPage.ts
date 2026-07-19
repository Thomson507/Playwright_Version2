import {Page,Locator} from '@playwright/test';
import {BasePage} from './BasePage';

export class DashbordPage extends BasePage{
    readonly DashBoardheader : Locator;
    constructor(page :Page){
        super(page);
        this.DashBoardheader = page.getByRole('heading',{name : 'Dashboard'});
    }
    async getDashBoardHeaderText() : Promise<string>{
        await this.getText(this.DashBoardheader);
        return await this.getText(this.DashBoardheader);
    }
}