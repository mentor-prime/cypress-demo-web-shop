import dashboardPage from '../pages/DashboardPage';
import users from "../fixtures/test_data/users.json"
import loginPage from   "../pages/LoginPage";
 
describe('Demo Web Shop Login Tests', () => {

    beforeEach(() => {
        loginPage.visit();
    });

    it('TC_DASHBOARD_001 - Verify that user information is correctly showed', () => {

        loginPage.enterEmail(users.username);
        loginPage.enterPassword(users.password);
        loginPage.clickLogin();

        dashboardPage.getEmailHeader(users.username).should('be.visible');
    });
});