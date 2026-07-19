import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {DashbordPage} from '../pages/DashboardPage';
import {Pimpage} from '../pages/PimPage';
import {AddEmployee} from '../pages/AddEmployee';
 type Pages ={
    loginPage : LoginPage;
    dashboardPage : DashbordPage;
    pimPage : Pimpage;
    addEmployee : AddEmployee;
 };

 export const test = base.extend<Pages>({
    loginPage : async ({page},use)=>{
        await use(new LoginPage(page));
    },
    dashboardPage : async ({page},use)=>{
        await use(new DashbordPage(page));
    },
    pimPage : async ({page},use)=>{
        await use(new Pimpage(page));
    },
    addEmployee : async ({page},use)=>{
        await use(new AddEmployee(page));
    }
 });

 export const expect = test.expect;