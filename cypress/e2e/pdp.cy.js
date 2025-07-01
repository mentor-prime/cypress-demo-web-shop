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

describe("test", () => {
    beforeEach('', () => {
        loginPage.accessApplication();
    });

    it('TC_PDP_001 - Verify that product details are displayed correctly', () => {
        pdp.productDetailsVisible();
    });

    it('TC_PDP_002 - Verify that product can be added to the cart', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        pdp.addToCartFunctionality();
    });

    it('TC_PDP_005 - Verify that price tags are displayed correctly', () => {
        pdp.productPriceVisible();
    });

    it('TC_PDP_006 - Verify the availability status of the product', () => {
        pdp.productAvailability();
    });
});