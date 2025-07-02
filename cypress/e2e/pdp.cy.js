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
import PDP from '../../cypress/pages/PDP';
import DashboardPage from '../../cypress/pages/DashboardPage';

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

    it('TC_PDP_003 - Verify Quantity Update in Cart', () => {
        PDP.addToCartFunctionality();
        PDP.goToShoppingCartPage();
        PDP.enterQuantity(5); // max 5 allowed for this product
        PDP.updateShoppingCartButton();
        PDP.getTotalPrice();
    });

    it("TC_PDP_004 - Verify that product reviews are visible", () => {
        PDP.addToCartFunctionality();
        PDP.getProductReviews();
    });

    it('TC_PDP_005 - Verify that price tags are displayed correctly', () => {
        pdp.productPriceVisible();
    });

    it('TC_PDP_006 - Verify the availability status of the product', () => {
        pdp.productAvailability();
    });

    it('TC_PDP_007 - Compare Product', () => {
        PDP.addToCompareList("Build your own cheap computer");
        PDP.addToCompareList("Elite Desktop PC");
        PDP.verifyProductsInCompareList("Build your own cheap computer", "Elite Desktop PC");
    });

    it("TC_PDP_008 - Email a Friend", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.addToCartFunctionality();
        PDP.emailFriend();
    });

    it('TC_PDP_013 - Invalid PDP', () => {
        DashboardPage.clickBooks();
        PDP.clickOnFirstProduct();
        PDP.enterQuantity(-1);
        PDP.bookAddToCartButton();
        PDP.productAddedToCartMessage();
    });

    it('TC_PDP_014 - Add Product to Cart with Empty Quantity field.', () => {
        PDP.specificItemAddToCart("Build your own cheap computer");
        PDP.emptyQuantity();
        PDP.computerAddToCartButton();
        PDP.productAddedToCartMessage();
    });

    it('TC_PDP_015 - Verify the Product added quantity matches the Cart quantity', () => {
        DashboardPage.clickBooks();
        PDP.clickOnFirstProduct();
        PDP.enterQuantity(2);
        PDP.bookAddToCartButton();
        PDP.goToShoppingCartPage();
        PDP.verifyEnteredQuantity(2);
    });

    it('TC_PDP_016 - Verify that product rating stars are visible.', () => {
        PDP.addToCartFunctionality();
        PDP.verifyProductStartRatingVisible();
    });

    it('TC_PDP_021 - missing only recipient emial on product named  Virtual gift card ', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.addToCartFunctionalityNoRecipientEmail();
        PDP.productAddedToCartMessage();
    });

    it('TC_PDP_022 - missing recipient name  on product named  Virtual gift card ',()=>{
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        PDP.addToCartFunctionalityNoRecipientName();
        PDP.productAddedToCartMessage();
    })
});