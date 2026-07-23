import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {DashboardPage} from '../pages/DashboardPage';
import {PimPage} from '../pages/PimPage';
import {AddEmployee} from '../pages/AddEmployee';
 type Pages ={
    loginPage : LoginPage;
    dashboardPage : DashboardPage;
    pimPage : PimPage;
    addEmployee : AddEmployee;
 };

 export const test = base.extend<Pages>({
    loginPage : async ({page},use)=>{
        await use(new LoginPage(page));
    },
    dashboardPage : async ({page},use)=>{
        await use(new DashboardPage(page));
    },
    pimPage : async ({page},use)=>{
        await use(new PimPage(page));
    },
    addEmployee : async ({page},use)=>{
        await use(new AddEmployee(page));
    }
 });

 export const expect = test.expect;