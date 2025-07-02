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

    it('TC_PDP_003 - Verify Quantity Update in Cart', () => {
        pdp.addToCartFunctionality();
        pdp.goToShoppingCartPage();
        pdp.enterQuantity(5); // max 5 allowed for this product
        pdp.updateShoppingCartButton();
        pdp.getTotalPrice();
    });

    it("TC_PDP_004 - Verify that product reviews are visible", () => {
        pdp.addToCartFunctionality();
        pdp.getProductReviews();
    });

    it('TC_PDP_005 - Verify that price tags are displayed correctly', () => {
        pdp.productPriceVisible();
    });

    it('TC_PDP_006 - Verify the availability status of the product', () => {
        pdp.productAvailability();
    });

    it('TC_PDP_007 - Compare Product', () => {
        pdp.addToCompareList("Build your own cheap computer");
        pdp.addToCompareList("Elite Desktop PC");
        pdp.verifyProductsInCompareList("Build your own cheap computer", "Elite Desktop PC");
    });

    it("TC_PDP_008 - Email a Friend", () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        pdp.addToCartFunctionality();
        pdp.emailFriend();
    });

    it('TC_PDP_013 - Invalid PDP', () => {
        dashboardPage.clickBooks();
        pdp.clickOnFirstProduct();
        pdp.enterQuantity(-1);
        pdp.bookAddToCartButton();
        pdp.productAddedToCartMessage();
    });

    it('TC_PDP_014 - Add Product to Cart with Empty Quantity field.', () => {
        pdp.specificItemAddToCart("Build your own cheap computer");
        pdp.emptyQuantity();
        pdp.computerAddToCartButton();
        pdp.productAddedToCartMessage();
    });

    it('TC_PDP_015 - Verify the Product added quantity matches the Cart quantity', () => {
        dashboardPage.clickBooks();
        pdp.clickOnFirstProduct();
        pdp.enterQuantity(2);
        pdp.bookAddToCartButton();
        pdp.goToShoppingCartPage();
        pdp.verifyEnteredQuantity(2);
    });

    it('TC_PDP_016 - Verify that product rating stars are visible.', () => {
        pdp.addToCartFunctionality();
        pdp.verifyProductStartRatingVisible();
    });

    it('TC_PDP_021 - missing only recipient emial on product named  Virtual gift card ', () => {
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        pdp.addToCartFunctionalityNoRecipientEmail();
        pdp.productAddedToCartMessage();
    });

    it('TC_PDP_022 - missing recipient name  on product named  Virtual gift card ',()=>{
        loginPage.accessLoginPage();
        loginPage.enterCredentials();
        loginPage.verifyUserLoggedIn();
        loginPage.clickOnLoginButton();
        pdp.addToCartFunctionalityNoRecipientName();
        pdp.productAddedToCartMessage();
    });
});