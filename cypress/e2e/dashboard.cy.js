import loginPage from '../../cypress/pages/LoginPage';
import addToCart from '../../cypress/pages/AddToCart';
import checkout from '../../cypress/pages/Checkout';
import dashboardPage from '../../cypress/pages/DashboardPage';
import myAccount from '../../cypress/pages/MyAccount';
import passwordRecovery from '../../cypress/pages/PasswordRecovery';
import pdp from '../../cypress/pages/PDP';
import plp from '../../cypress/pages/PLP';
import registerPage from '../../cypress/pages/RegisterPage';
import searchPage from '../../cypress/pages/SearchPage';
import shipping from '../../cypress/pages/Shipping';
import shoppingCart from '../../cypress/pages/ShoppingCart';
import wishlist from '../../cypress/pages/Wishlist';
import DashboardPage from '../../cypress/pages/DashboardPage';
describe("test", () => {
    beforeEach('', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();

    })
    it("TC_DASHBOARD_001 - Verify that user information is correctly showed", () => {
        dashboardPage.clickEmailIcon();
        dashboardPage.userinfovisibilityverification();
    })
    it('TC_DASHBOARD_006 - Check the functionality of subscribing to the newsletter.', () => {
        dashboardPage.verifyNewsletterSubscription();
        dashboardPage.newsletterverification();
    })
    it('TC_DASHBOARD_007 - Verify user is able to view to view recent products they navugated to', () => {
        dashboardPage.visitingProducts();
        dashboardPage.recentlyviewedrpoductsverfification();
    })
    it('TC_DASHBOARD_016-Verify manufacturers are visible and clickable', () => {
        dashboardPage.verifymanufacturerdetails()
    })
    it('TC_DASHBOARD_017 - Verify Popular Tags are visible and clickable', () => {
        DashboardPage.verifypopulartags()
    })
    it('TC_DASHBOARD_018 - Verify footer links are visible and clickable', () => {
        DashboardPage.verifyInformationfooterlink()
        DashboardPage.verifyCustomerServicefooterlink()
        // DashboardPage.verifyfollowusFooterLink()
        DashboardPage.verifymyAccountFooterLink()
    })
});