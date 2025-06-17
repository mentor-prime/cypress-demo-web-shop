import dashboardPage from '../pages/DashboardPage';
import loginPage from   "../pages/LoginPage";
 
describe('Demo Web Shop Login Tests', () => {
    beforeEach(() => {
        loginPage.visit();
    });
 
    it('TC_DASHBOARD_015 - Verify website logo and Title is visible and Clickable.', () => {
        dashboardPage.verifyLogoVisible();
        dashboardPage.verifyTitleIsVisible();
        dashboardPage.logoTitleClickAble();
 
    });

    it("TC_DASHBOARD_018 - verify that footer link is working properly",()=>{
        dashboardPage.getFooterLink();
        dashboardPage.footerLinkText();

    });

    it("TC_DASHBOARD_016 - Verify manufacturers are visible and clickable",()=>{
        dashboardPage.visibleManufacturers();
        dashboardPage.clickManufacturers();
    });

    it("TC_DASHBOARD_017 - Verify Popular Tags are visible and clickable",()=>{
        dashboardPage.visiblePopularTags();
        dashboardPage.clickVisibleTags();
        cy.get('h1').should('contain','apparel');
    });
});