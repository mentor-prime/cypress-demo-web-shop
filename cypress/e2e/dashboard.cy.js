import dashboardPage from '../pages/DashboardPage';
import loginPage from   "../pages/LoginPage";
 
describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });
 
    it('TC_DASHBOARD_015 - Verify website logo and Title is visible and Clickable.', () => {
        dashboardPage.verifyLogoVisible();
        dashboardPage.verifyTitleIsVisible();
 
    });
});