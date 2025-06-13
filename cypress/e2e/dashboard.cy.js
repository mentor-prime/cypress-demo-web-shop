import dashboardPage from '../pages/DashboardPage';
import loginPage from   "../pages/LoginPage";
 
describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });
 
    it('TC_DASHBOARD_012 - Verify if the website logo is clearly visible on the dashboard', () => {
        cy.get('.header-logo > a > img').should('be.visible');
    });
});