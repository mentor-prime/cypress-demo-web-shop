import dashboardPage from '../pages/DashboardPage';
import users from "../fixtures/test_data/users.json";
import loginPage from   "../pages/LoginPage";
 
describe('Demo Web Shop Login Tests', () => {

    beforeEach(() => {
        loginPage.visit();
        loginPage.enterEmail(users.username);
        loginPage.enterPassword(users.password);
        loginPage.clickLogin();
    });

    it('TC_DASHBOARD_001 - Verify that user information is correctly showed', () => {

        
        dashboardPage.getEmailHeader(users.username).should('be.visible');
    });

    it('TC_DASHBOARD_002 - Verify that logout link is working properly', () => {

        dashboardPage.getLogoutLink().should('be.visible');
        dashboardPage.getLogoutLink().click();
    });

    it("TC_DASHBOARD_003 - Check the shopping cart displays the correct number of items.",()=>{

        dashboardPage.getShoppingCartCount().should('contain', '(1)');
    });

    it("TC_DASHBOARD_004 - verify the count displayed on wishlist",()=>{

        dashboardPage.getWishlistCount().should('contain', '(2)');
    });

});