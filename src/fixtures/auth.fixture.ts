
import {test as pagesTest} from '../fixtures/page.fixture';
import {validUser} from '../data/credentials';

export const test = pagesTest.extend<{loggedIn : void}>({
    loggedIn: [async({loginPage,dashboardPage},use)=>{
        await loginPage.gotoLogin();
        await loginPage.login(validUser.username,validUser.password);
        await dashboardPage.getDashBoardHeaderText();
        await use();
    },{auto : false}]
})
export const expect = test.expect;